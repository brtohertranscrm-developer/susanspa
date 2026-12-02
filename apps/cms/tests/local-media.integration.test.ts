import assert from 'node:assert/strict'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import test from 'node:test'
import type { PostgresAdapter } from '@payloadcms/db-postgres'
import sharp from 'sharp'

const databaseUrl = process.env.CMS_TEST_DATABASE_URL

test('local media can be uploaded, read, replaced and deleted', { skip: !databaseUrl }, async () => {
  const database = new URL(databaseUrl!)
  assert.ok(['127.0.0.1', 'localhost'].includes(database.hostname))
  assert.match(database.pathname, /^\/susan_cms_test(?:_|$)/)
  const directory = await mkdtemp(path.join(tmpdir(), 'susan-media-test-'))
  process.env.DATABASE_URL = databaseUrl
  process.env.PAYLOAD_SECRET = 'isolated-local-media-test-secret'
  process.env.CMS_PUBLIC_URL = 'http://localhost:3001'
  process.env.CMS_MEDIA_STORAGE = 'local'
  process.env.CMS_MEDIA_DIR = directory
  Object.assign(process.env, { NODE_ENV: 'test' })
  const { getPayload, handleEndpoints } = await import('payload')
  const { default: config } = await import('../src/payload.config')
  const testConfig = await config
  testConfig.jobs.autoRun = []
  const createAdapter = testConfig.db.init
  testConfig.db.init = args => {
    const adapter = createAdapter(args) as PostgresAdapter
    adapter.pool = new adapter.pg!.Pool(adapter.poolOptions)
    return adapter
  }
  const payload = await getPayload({ config })
  const image = await sharp({ create: { width: 4, height: 4, channels: 3, background: '#ff0000' } }).png().toBuffer()
  const replacement = await sharp({ create: { width: 4, height: 4, channels: 3, background: '#0000ff' } }).png().toBuffer()
  const file = (bytes: Buffer) => ({ data: bytes, name: 'test.png', mimetype: 'image/png', size: bytes.length })
  let mediaId: number | undefined
  try {
    const created = await payload.create({ collection: 'media', data: { alt: 'Test image' }, file: file(image), overrideAccess: true })
    mediaId = created.id
    assert.ok(created.filename)
    assert.deepEqual(await readFile(path.join(directory, created.filename)), image)
    assert.match(created.url!, /^http:\/\/localhost:3001\/api\/media\/file\//)
    const response = await handleEndpoints({ config, request: new Request(created.url!) })
    assert.equal(response.status, 200)
    assert.deepEqual(Buffer.from(await response.arrayBuffer()), image)
    const updated = await payload.update({ collection: 'media', id: mediaId, data: { alt: 'Updated image' }, file: file(replacement), overrideAccess: true })
    assert.ok(updated.filename)
    assert.deepEqual(await readFile(path.join(directory, updated.filename)), replacement)
    await payload.delete({ collection: 'media', id: mediaId, overrideAccess: true })
    mediaId = undefined
    await assert.rejects(readFile(path.join(directory, updated.filename)), { code: 'ENOENT' })
  } finally {
    if (mediaId !== undefined) await payload.delete({ collection: 'media', id: mediaId, overrideAccess: true })
    await payload.destroy()
    await rm(directory, { recursive: true, force: true })
  }
})
