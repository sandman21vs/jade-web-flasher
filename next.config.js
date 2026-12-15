/** @type {import('next').NextConfig} */

// GitHub Pages serves the site under /jade-diy-web-installer. Self-hosted
// deployments (e.g. the Docker image) set BASE_PATH="" to serve it at the root.
const basePath = process.env.BASE_PATH ?? (process.env.NODE_ENV === 'production' ? '/jade-diy-web-installer' : '')

const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig
