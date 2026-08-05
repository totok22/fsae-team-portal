export const SITE_URL = 'https://www.bitfsae.com' as const
export const SITE_NAME = 'BITFSAE-北京理工大学纯电动方程式赛车' as const
export const SITE_DOMAIN = 'www.bitfsae.com' as const
export const SITE_WWW_DOMAIN = 'www.bitfsae.com' as const
export const SITE_EMAIL = 'info@bitfsae.com' as const

export const OPEN_SOURCE_REPOS = [
  {
    name: 'github.com/bitfsae',
    shortName: 'BITFSAE 组织仓库',
    shortNameEn: 'BITFSAE Organization',
    url: 'https://github.com/bitfsae',
    desc: 'BITFSAE 官方 GitHub 组织与开源项目',
    descEn: 'Official BITFSAE GitHub organization and open-source projects',
    icon: 'simple-icons:github'
  },
  {
    name: 'excel-migrator',
    shortName: 'ESF 迁移工具',
    shortNameEn: 'ESF Migration Tool',
    url: 'https://github.com/totok22/excel-migrator',
    desc: 'ESF（电气安全表）Excel 版本迁移工具',
    descEn: 'ESF (Electrical Safety Form) Excel migration tool',
    icon: 'ri:exchange-line'
  },
  {
    name: 'fsae-hv-indicator',
    shortName: 'HV 指示灯电路',
    shortNameEn: 'HV Indicator Circuit',
    url: 'https://github.com/totok22/fsae-hv-indicator',
    desc: '电池箱高压指示灯开源电路设计',
    descEn: 'Open-source circuit design for battery box HV indicator',
    icon: 'ri:battery-charge-line'
  },
  {
    name: 'BITFSAE-team-portal',
    shortName: '车队门户',
    shortNameEn: 'Team Portal',
    url: 'https://github.com/totok22/BITFSAE-team-portal',
    desc: '本网站源码',
    descEn: 'Source of this website',
    icon: 'ri:global-line'
  }
] as const

export const EXTERNAL_LINKS = {
  telemetryMonitor: `${SITE_URL}/monitor/`,
  tidocGuideVideo: 'https://www.bilibili.com/video/BV1XN3q69EPi/',
  github: 'https://github.com/totok22/BITFSAE-team-portal',
  friend: {
    fsc: 'http://www.formulastudent.com.cn/',
    saeChina: 'http://www.sae-china.org/',
    fsg: 'https://www.formulastudent.de/fsg/about',
    bitfsd: 'https://www.bitfsd.com/'
  },
  beian: 'http://www.beian.gov.cn/',
  icp: 'https://beian.miit.gov.cn/'
} as const

export const SITE_ASSETS = {
  brandLogo: '/assets/images/bitfsae.svg',
  favicon: '/assets/images/silver-shark.svg',
  faviconSky: '/assets/images/silver-shark-sky.svg',
  appleTouchIcon: '/assets/images/silver-shark-icon-180.png',
  organizationLogo: '/assets/images/silver-shark-seo.png',
  webManifest: '/site.webmanifest'
} as const
