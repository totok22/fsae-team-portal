<template>
  <div class="about-page">
    <VisualPageHero
      :image="IMAGE_URLS.TEAM_PHOTO"
      :title="t('aboutHeroTitle')"
      :alt="$t('teamPhoto')"
      image-position="center 56%"
    >
      <div class="hero-stats-row">
        <span class="hero-stat">{{ $t('homeStatValue1') }}<small>{{ $t('homeStatLabel1') }}</small></span>
        <span class="hero-stat-sep">·</span>
        <span class="hero-stat">{{ $t('homeStatValue2') }}<small>{{ $t('homeStatLabel2') }}</small></span>
        <span class="hero-stat-sep">·</span>
        <span class="hero-stat">{{ $t('homeStatValue3') }}<small>{{ $t('homeStatLabel3') }}</small></span>
        <span class="hero-stat-sep">·</span>
        <span class="hero-stat">{{ $t('homeStatValue4') }}<small>{{ $t('homeStatLabel4') }}</small></span>
      </div>
      <template #after>
        <button class="accelerate-btn" type="button" aria-label="继续向下" @click="accelerateCover">
          <span class="accelerate-mark"></span>
        </button>
      </template>
    </VisualPageHero>

    <div ref="contentOverlayRef" class="content-overlay">
      <section class="about-history section-container">
      <div class="history-flex">
        <div class="history-text-col animate-on-scroll">
          <div class="glass-card text-card">
            <p class="highlight-text">{{ $t('aboutHistoryDesc') }}</p>
            <div class="divider"></div>
            <p class="structure-text">{{ $t('aboutTeamStructure') }}</p>
            <div class="divider"></div>
            <p class="mission-text">{{ $t('aboutMissionDesc') }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="about-honors section-container">
      <div class="section-header animate-on-scroll">
        <h2>{{ $t('honorsTitle') }}</h2>
        <div class="section-line"></div>
      </div>

      <div class="timeline">
        <div class="timeline-line"></div>

        <div v-for="(honor, index) in honors" :key="index" class="timeline-item animate-on-scroll">
          <div class="timeline-dot">
            <div class="dot-inner"></div>
          </div>
          <div class="timeline-content glass-card hover-lift">
            <p class="honor-text">{{ $t(honor) }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="about-contact section-container animate-on-scroll">
      <div class="wechat-card glass-card hover-lift">
        <h3 class="qr-title">{{ $t('aboutJoinUs') }}</h3>
        <div class="qr-wrapper">
          <NuxtImg
            :src="IMAGE_URLS.WECHAT_QRCODE"
            alt="WeChat Official Account"
            class="wechat-qrcode"
            format="webp,jpg"
            quality="85"
            loading="lazy"
            sizes="sm:100vw md:60vw lg:600px"
          />
        </div>
        <p class="qr-text">{{ $t('aboutFollowUs') }}</p>
      </div>
    </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { IMAGE_URLS } from '~/utils/data'

const { t } = useI18n()
const route = useRoute()
const runtimeConfig = useRuntimeConfig()
const siteUrl = String(runtimeConfig.public.siteUrl || '').replace(/\/+$/, '')
const pageUrl = computed(() => `${siteUrl}${route.path}`)
const localePath = useLocalePath()
const homeUrl = computed(() => `${siteUrl}${localePath('/')}`)
const websiteId = `${siteUrl}#website`

const { initScrollAnimations } = useScrollAnimation()
const contentOverlayRef = ref<HTMLElement | null>(null)

const honors = [
  'honor2010',
  'honor2011',
  'honor2013',
  'honor2014',
  'honor2025'
]

const accelerateCover = (): void => {
  contentOverlayRef.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

onMounted(() => {
  initScrollAnimations()
})

useHead({
  title: () => t('aboutSeoTitle'),
  link: [],
  script: [
    {
      type: 'application/ld+json',
      textContent: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: t('navHome'),
            item: homeUrl.value
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: t('aboutSeoTitle'),
            item: pageUrl.value
          }
        ]
      })
    },
    {
      type: 'application/ld+json',
      textContent: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        '@id': `${pageUrl.value}#webpage`,
        url: pageUrl.value,
        name: t('aboutSeoTitle'),
        description: t('aboutSeoDescription'),
        isPartOf: {
          '@id': websiteId
        },
        primaryImageOfPage: IMAGE_URLS.TEAM_PHOTO
      })
    }
  ]
})

useSeoMeta({
  title: () => t('aboutSeoTitle'),
  description: () => t('aboutSeoDescription'),
  ogTitle: () => t('aboutSeoTitle'),
  ogDescription: () => t('aboutSeoDescription'),
  ogImage: IMAGE_URLS.TEAM_PHOTO,
  ogUrl: () => pageUrl.value,
  twitterTitle: () => t('aboutSeoTitle'),
  twitterDescription: () => t('aboutSeoDescription'),
  twitterImage: IMAGE_URLS.TEAM_PHOTO
})
</script>

<style scoped>
.about-page {
  padding-top: 0;
  /* Allow scrolling to handle sticky */
}

.content-overlay {
  position: relative;
  z-index: 1;
  background: var(--bg-color);
  border-radius: 0;
  padding-top: 28px;
  transform: translateZ(0);
}

.section-container {
  padding: 40px 20px;
  max-width: 1200px;
  margin: 0 auto;
}

/* Glassmorphism utilities */
.glass-card {
  background: var(--card-bg);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid var(--glass-border);
  border-radius: 18px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.05);
}

.hover-lift {
  transition: transform 0.4s cubic-bezier(0.2, 0, 0, 1), box-shadow 0.4s ease, border-color 0.4s ease;
}

.hover-lift:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(var(--primary-rgb), 0.08);
  border-color: rgba(var(--primary-rgb), 0.2);
}

/* 成就行（hero 过渡区） */
.hero-stats-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: clamp(10px, 2vh, 20px);
  font-size: 13px;
  color: rgba(255, 255, 255, 0.6);
  letter-spacing: 0.02em;
}

.hero-stat {
  display: inline-flex;
  align-items: baseline;
  gap: 3px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.78);
  font-family: 'Outfit', sans-serif;
}

.hero-stat small {
  font-weight: 400;
  color: rgba(255, 255, 255, 0.45);
  font-family: 'Inter', sans-serif;
}

.hero-stat-sep {
  opacity: 0.3;
  font-weight: 300;
}

.accelerate-btn {
  position: absolute;
  left: 50%;
  bottom: clamp(22px, 5vh, 42px);
  z-index: 3;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.16);
  cursor: pointer;
  transform: translateX(-50%);
  transition: background 0.25s ease, opacity 0.25s ease;
  animation: arrowFloat 1.6s ease-in-out infinite;
}

.accelerate-btn:hover {
  background: rgba(0, 0, 0, 0.28);
  opacity: 0.9;
}

.accelerate-mark {
  width: 12px;
  height: 12px;
  border-right: 2px solid rgba(255, 255, 255, 0.86);
  border-bottom: 2px solid rgba(255, 255, 255, 0.86);
  transform: translateY(-2px) rotate(45deg);
}

@keyframes arrowFloat {
  0%, 100% { transform: translateX(-50%) translateY(0); }
  50% { transform: translateX(-50%) translateY(5px); }
}

/* History Flex (Restored original vertical structure) */
.history-flex {
  display: flex;
  flex-direction: column;
  gap: 40px;
  align-items: center;
  width: 100%;
}

.history-text-col {
  width: 100%;
  max-width: 800px;
}

.text-card {
  padding: 50px;
  text-align: center;
}


.highlight-text {
  font-size: 18px;
  line-height: 1.8;
  color: var(--text-color);
  font-weight: 500;
  margin-bottom: 30px;
}

.divider {
  height: 1px;
  width: 60px;
  background: var(--glass-border);
  margin-bottom: 30px;
  margin-left: auto;
  margin-right: auto;
}

.structure-text {
  font-size: 16px;
  line-height: 1.7;
  color: var(--text-dim);
}

.mission-text {
  font-size: 16px;
  line-height: 1.7;
  color: var(--text-dim);
}


/* Honors Section */
.section-header {
  text-align: center;
  margin-bottom: 40px;
}

.section-header h2 {
  font-size: 36px;
  font-weight: 800;
  color: var(--text-color);
  margin-bottom: 16px;
}

.section-line {
  width: 60px;
  height: 4px;
  background: var(--primary-color);
  margin: 0 auto;
  border-radius: 2px;
}

.timeline {
  position: relative;
  max-width: 800px;
  margin: 0 auto;
  padding: 20px 0;
}

.timeline-line {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 24px;
  width: 2px;
  background: linear-gradient(180deg, transparent, var(--primary-color) 15%, var(--primary-color) 85%, transparent);
  opacity: 0.3;
}

.timeline-item {
  position: relative;
  padding-left: 70px;
  margin-bottom: 40px;
}

.timeline-item:last-child {
  margin-bottom: 0;
}

.timeline-dot {
  position: absolute;
  left: 17px;
  top: 50%;
  transform: translateY(-50%);
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--bg-color);
  border: 2px solid var(--primary-color);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 10px var(--primary-glow);
  z-index: 2;
}

.dot-inner {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--primary-color);
}

.timeline-content {
  padding: 24px 30px;
}

.honor-text {
  font-size: 18px;
  font-weight: 500;
  color: var(--text-color);
  margin: 0;
  line-height: 1.5;
}

/* Contact Section */
.wechat-card {
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
  padding: 30px;
  text-align: center;
  transition: transform 0.3s ease;
}

.qr-title {
  font-size: 20px;
  font-weight: 700;
  color: var(--text-color);
  margin: 0 0 18px;
}

.qr-wrapper {
  margin-bottom: 20px;
}

.wechat-qrcode {
  width: 100%;
  height: auto;
  border-radius: 12px;
  display: block;
  margin: 0 auto 8px;
  border: 1px solid rgba(0, 0, 0, 0.05);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
}

.qr-text {
  font-size: 16px;
  color: var(--text-dim);
  margin: 0;
}

@media (max-width: 768px) {
  .hero-stats-row {
    font-size: 11px;
    gap: 6px;
    flex-wrap: wrap;
  }

  .hero-stat-sep {
    display: none;
  }

  .hero-stat {
    margin-right: 8px;
  }

  .section-header h2 {
    font-size: 32px;
  }

  .text-card, .wechat-card {
    padding: 30px;
  }

  .timeline-line {
    left: 14px;
  }

  .timeline-dot {
    left: 7px;
  }

  .timeline-item {
    padding-left: 45px;
    margin-bottom: 32px;
  }

  .honor-text {
    font-size: 16px;
  }

  .accelerate-btn {
    width: 40px;
    height: 40px;
  }
}

@media (max-width: 480px) {
  .hero-stats-row {
    margin-top: 6px;
  }

  .hero-stat {
    font-size: 13px;
  }

  .hero-stat small {
    font-size: 10px;
  }

  .accelerate-btn {
    bottom: 18px;
    width: 38px;
    height: 38px;
  }

  .content-overlay {
    padding-top: 18px;
  }

  .section-container {
    padding: 30px 15px;
  }

  .text-card, .wechat-card {
    padding: 20px;
  }

  .highlight-text {
    font-size: 16px;
  }

  .structure-text,
  .mission-text {
    font-size: 14px;
  }

  .wechat-qrcode {
    border-radius: 10px;
  }
}

</style>
