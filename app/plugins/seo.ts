import { SITE_ASSETS, SITE_NAME, SITE_URL } from '~/utils/site'

export default defineNuxtPlugin(() => {
  const runtimeConfig = useRuntimeConfig()
  const siteUrl = String(runtimeConfig.public.siteUrl || SITE_URL).replace(/\/+$/g, '')
  const organizationId = `${siteUrl}#organization`
  const websiteId = `${siteUrl}#website`

  useSeoMeta({
    author: 'BITFSAE - 北京理工大学方程式赛车队',
    keywords: 'BITFSAE, 北京理工大学, 北理工，BIT，方程式赛车, 大学生方程式, 电动方程式, 银鲨，Formula SAE, Silver Shark',
    ogType: 'website',
    ogSiteName: SITE_NAME,
    twitterCard: 'summary_large_image'
  })

  useHead({
    titleTemplate: title => title && title !== SITE_NAME ? `${title} | ${SITE_NAME}` : SITE_NAME,
    script: [
      {
        type: 'application/ld+json',
        textContent: JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Organization',
              '@id': organizationId,
              name: 'BITFSAE',
              alternateName: '北京理工大学方程式赛车队',
              url: siteUrl,
              logo: {
                '@type': 'ImageObject',
                url: `${siteUrl}${SITE_ASSETS.organizationLogo}`,
                width: 512,
                height: 512
              },
              image: `${siteUrl}${SITE_ASSETS.organizationLogo}`,
              description: '驭鲨向光，极者无疆。北京理工大学方程式赛车队(BITFSAE)致力于设计、制造高性能电动方程式赛车,参加中国大学生方程式汽车大赛。',
              sameAs: [
                'https://weibo.com/bitfsae',
                'https://space.bilibili.com/bitfsae'
              ],
              foundingDate: '2010',
              address: {
                '@type': 'PostalAddress',
                addressLocality: '北京',
                addressCountry: 'CN'
              }
            },
            {
              '@type': 'WebSite',
              '@id': websiteId,
              url: siteUrl,
              name: SITE_NAME,
              alternateName: '北京理工大学纯电动方程式赛车队',
              publisher: {
                '@id': organizationId
              },
              inLanguage: ['zh-CN', 'en-US']
            }
          ]
        })
      }
    ]
  })
})
