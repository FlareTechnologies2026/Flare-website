import type { NextConfig } from 'next'

const config: NextConfig = {
  trailingSlash: true,
  images: { unoptimized: true },
  async redirects() {
    return [
      { source: '/home', destination: '/', permanent: true },
      { source: '/home/', destination: '/', permanent: true },
      { source: '/results', destination: '/', permanent: true },
      { source: '/results/', destination: '/', permanent: true },
      { source: '/main-services/automated-systems', destination: '/custom-development', permanent: true },
      { source: '/main-services/automated-systems/', destination: '/custom-development', permanent: true },
      { source: '/video-production', destination: '/demand-generation-agency', permanent: true },
      { source: '/video-production/', destination: '/demand-generation-agency', permanent: true },
      { source: '/portfolio', destination: '/case-studies', permanent: true },
      { source: '/portfolio/', destination: '/case-studies', permanent: true },
      { source: '/main-services/lead-generation', destination: '/b2b-lead-generation-agency/', permanent: true },
      { source: '/main-services/lead-generation/', destination: '/b2b-lead-generation-agency/', permanent: true },
      { source: '/main-services/website-design', destination: '/custom-development/web-development/', permanent: true },
      { source: '/main-services/website-design/', destination: '/custom-development/web-development/', permanent: true },
      { source: '/main-services/appointment-setting', destination: '/appointment-setting/', permanent: true },
      { source: '/main-services/appointment-setting/', destination: '/appointment-setting/', permanent: true },
      { source: '/services/seo', destination: '/seo-aeo-geo/', permanent: true },
      { source: '/services/seo/', destination: '/seo-aeo-geo/', permanent: true },
      { source: '/contact-us', destination: '/contact/', permanent: true },
      { source: '/contact-us/', destination: '/contact/', permanent: true },
    ]
  },
}

export default config
