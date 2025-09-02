import { withPayload } from '@payloadcms/next/withPayload'

import redirects from './redirects.js'

const NEXT_PUBLIC_SERVER_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : undefined || process.env.__NEXT_PRIVATE_ORIGIN 
  || 'http://85.31.225.41:3000' 
  || 'https://www.evaluarparavisibilizarlacorrupcion.org'
  ||'https://evaluarparavisibilizarlacorrupcion.org'

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      ...[NEXT_PUBLIC_SERVER_URL].map((item) => {
        const url = new URL(item)

        return {
          hostname: url.hostname,
          protocol: url.protocol.replace(':', ''),
        }
      }),
      {
        hostname: '85.31.225.41',
        protocol: 'http',
      },
      {
        hostname: 'www.evaluarparavisibilizarlacorrupcion.org',
        protocol: 'https',
      },
      {
        hostname: 'evaluarparavisibilizarlacorrupcion.org',
        protocol: 'https',
      },
    ],
  },

  allowedDevOrigins: [
    '*',
    'https://www.evaluarparavisibilizarlacorrupcion.org',
    'https://evaluarparavisibilizarlacorrupcion.org',
    'http://85.31.225.41:3000',
  ],

  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
  reactStrictMode: true,
  redirects,
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
