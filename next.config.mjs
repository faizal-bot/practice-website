/** @type {import('next').NextConfig} */
export default {
  poweredByHeader: false,
  // Hostinger's build server refuses the local connections Turbopack uses to reach its
  // child processes, so run PostCSS in worker threads instead.
  experimental: {
    turbopackPluginRuntimeStrategy: 'workerThreads',
  },
  // Addresses used on the main site that are a single page here.
  async redirects() {
    return [
      { source: '/calculators/breakeven-roas', destination: '/calculators#breakeven', permanent: false },
      { source: '/calculators/cm-calculator', destination: '/calculators#contribution-margin', permanent: false },
      { source: '/services/shopify-website', destination: '/services/shopify-store', permanent: false },
      { source: '/brand-launch', destination: '/', permanent: false },
    ]
  },
}
