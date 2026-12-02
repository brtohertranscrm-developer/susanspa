import { withPayload } from '@payloadcms/next/withPayload'

const nextConfig = {
  reactStrictMode: true,
  assetPrefix: process.env.CMS_ASSET_PREFIX || undefined,
  images: {
    ...(process.env.CMS_ASSET_PREFIX ? { path: `${process.env.CMS_ASSET_PREFIX}/_next/image` } : {}),
    localPatterns: [{ pathname: '/api/media/file/**' }],
  },
  webpack: (config) => {
    config.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }
    return config
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
