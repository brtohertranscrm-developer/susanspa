import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import test from 'node:test'

const mediaModule = new URL('../src/collections/Media.ts', import.meta.url).href

function readStorage(storage: string, directory: string) {
  return spawnSync(process.execPath, [
    '--import', 'tsx', '--input-type=module', '-e',
    'const {Media}=await import(process.argv[1]); console.log(JSON.stringify(Media.upload))', mediaModule,
  ], {
    encoding: 'utf8',
    env: { ...process.env, CMS_MEDIA_STORAGE: storage, CMS_MEDIA_DIR: directory },
  })
}

test('local media requires a persistent absolute directory', () => {
  for (const directory of ['', 'relative/path']) {
    const result = readStorage('local', directory)
    assert.notEqual(result.status, 0)
    assert.match(result.stderr, /CMS_MEDIA_DIR must be an absolute path/)
  }
  const result = readStorage('local', '/tmp/susan-media-test')
  assert.equal(result.status, 0, result.stderr)
  const upload = JSON.parse(result.stdout)
  assert.equal(upload.staticDir, '/tmp/susan-media-test')
  assert.equal(upload.disableLocalStorage, false)
})

test('existing ImageKit mode does not enable local storage', () => {
  const result = readStorage('imagekit', '')
  assert.equal(result.status, 0, result.stderr)
  assert.equal(JSON.parse(result.stdout).disableLocalStorage, true)
  assert.notEqual(readStorage('unknown', '').status, 0)
})
