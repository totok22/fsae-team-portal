<template>
  <div class="events-page">
    <VisualPageHero
      :image="IMAGE_URLS.HERO_0"
      :title="$t('sectionEvents')"
      :alt="$t('sectionEvents')"
      kicker="Formula Student China"
      image-position="center 58%"
    />

    <div class="content-overlay">
      <section id="events" class="section-container">
        <div class="events-content">
        <div class="events-overview">
          <div class="events-intro animate-on-scroll">
            <p>{{ $t('eventIntro1') }}</p>
            <p>{{ $t('eventIntro2') }}</p>
          </div>

          <div class="events-nature animate-on-scroll">
            <span class="panel-label">FSAE</span>
            <p>{{ $t('eventNatureDesc') }}</p>
          </div>
        </div>

        <div class="events-categories animate-on-scroll">
          <h3>{{ $t('eventsCategories') }}</h3>
          <div class="events-minimal">
            <div class="event-row">
              <div class="event-year">FSCC</div>
              <div class="event-detail">
                <h4>{{ $t('eventFSCCFuel') }}</h4>
                <p class="desc">{{ $t('eventFsccDesc') }}</p>
              </div>
            </div>
            <div class="event-row">
              <div class="event-year">FSEC</div>
              <div class="event-detail">
                <h4>{{ $t('eventFSECElectric') }}</h4>
                <p class="desc">{{ $t('eventFsecDesc') }}</p>
              </div>
            </div>
            <div class="event-row">
              <div class="event-year">FSAC</div>
              <div class="event-detail">
                <h4>{{ $t('eventFSACAutonomous') }}</h4>
                <p class="desc">{{ $t('eventFsacDesc') }}</p>
              </div>
            </div>
            <div class="event-row">
              <div class="event-year">BSC</div>
              <div class="event-detail">
                <h4>{{ $t('eventBSCBaja') }}</h4>
                <p class="desc">{{ $t('eventBscDesc') }}</p>
              </div>
            </div>
          </div>
        </div>

        <div class="events-vision animate-on-scroll">
          <p>{{ $t('eventVision1') }}</p>
          <p>{{ $t('eventVision2') }}</p>
        </div>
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
const { initScrollAnimations } = useScrollAnimation()

onMounted(() => {
  initScrollAnimations()
})

useHead({
  title: () => t('eventsSeoTitle'),
  script: [
    {
      type: 'application/ld+json',
      textContent: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        '@id': `${pageUrl.value}#webpage`,
        url: pageUrl.value,
        name: t('eventsSeoTitle'),
        description: t('eventsSeoDescription')
      })
    }
  ]
})

useSeoMeta({
  title: () => t('eventsSeoTitle'),
  description: () => t('eventsSeoDescription'),
  ogTitle: () => t('eventsSeoTitle'),
  ogDescription: () => t('eventsSeoDescription'),
  ogImage: IMAGE_URLS.HERO_1,
  ogUrl: () => pageUrl.value,
  twitterTitle: () => t('eventsSeoTitle'),
  twitterDescription: () => t('eventsSeoDescription'),
  twitterImage: IMAGE_URLS.HERO_1
})
</script>

<style scoped>
.events-page {
  padding-top: 0;
  min-height: 100vh;
  background: var(--bg-color);
}

.content-overlay {
  position: relative;
  z-index: 1;
  background: var(--bg-color);
  padding-top: 40px;
  transform: translateZ(0);
}

.section-container {
  padding: 40px 20px 76px;
  max-width: 1120px;
  margin: 0 auto;
}

.events-content {
  color: var(--text-color);
}

/* ── Overview ── */
.events-overview {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(280px, 0.8fr);
  gap: clamp(28px, 5vw, 72px);
  align-items: start;
  margin-bottom: 72px;
}

.events-intro p {
  margin: 0 0 18px;
  font-size: 16px;
  line-height: 1.85;
  color: var(--text-color);
}

.events-intro p:last-child {
  margin-bottom: 0;
}

/* ── Side accent panel ── */
.events-nature {
  position: relative;
  padding: 28px 0 0 28px;
  border-left: 3px solid var(--primary-color);
}

.panel-label {
  display: block;
  margin-bottom: 12px;
  color: var(--primary-color);
  font-family: 'Outfit', 'Inter', sans-serif;
  font-size: 36px;
  font-weight: 900;
  line-height: 1;
  letter-spacing: -0.02em;
}

.events-nature p {
  margin: 0;
  color: var(--text-dim);
  font-size: 15px;
  line-height: 1.75;
}

/* ── Categories ── */
.events-categories {
  margin-bottom: 64px;
}

.events-categories h3 {
  font-family: 'Outfit', 'Inter', sans-serif;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.01em;
  margin: 0 0 28px;
  color: var(--text-color);
}

.events-minimal {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.event-row {
  display: grid;
  grid-template-columns: 100px minmax(0, 1fr);
  gap: 32px;
  align-items: center;
  padding: 22px 24px;
  border-radius: 12px;
  transition: background 0.2s ease;
}

.event-row:hover {
  background: rgba(var(--primary-rgb), 0.04);
}

.event-year {
  font-size: 28px;
  font-weight: 900;
  color: var(--primary-color);
  font-family: 'Outfit', 'Inter', sans-serif;
  line-height: 1;
  letter-spacing: -0.02em;
}

.event-detail h4 {
  font-size: 18px;
  margin: 0 0 6px;
  color: var(--text-color);
  font-weight: 600;
}

.event-detail .desc {
  margin: 0;
  color: var(--text-dim);
  line-height: 1.7;
  font-size: 15px;
}

/* ── Vision ── */
.events-vision {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 36px;
  padding-top: 8px;
}

.events-vision p {
  margin: 0 0 18px;
  font-size: 16px;
  line-height: 1.85;
  color: var(--text-color);
}

.events-vision p:last-child {
  margin-bottom: 0;
}

@media (max-width: 768px) {
  .section-container { padding: 48px 18px 56px; }
  .events-overview,
  .events-vision {
    grid-template-columns: 1fr;
    gap: 28px;
  }
  .events-overview { margin-bottom: 52px; }
  .events-intro p,
  .events-vision p { font-size: 15px; line-height: 1.8; }
  .events-nature { padding: 22px 0 0 20px; border-left-width: 2px; }
  .panel-label { font-size: 28px; }
  .events-categories { margin-bottom: 48px; }
  .events-categories h3 { font-size: 18px; margin-bottom: 22px; }
  .events-minimal { gap: 4px; }
  .event-row {
    grid-template-columns: 1fr;
    gap: 8px;
    padding: 18px 20px;
  }
  .event-row:hover { background: rgba(var(--primary-rgb), 0.04); }
  .event-year { font-size: 24px; }
  .event-detail h4 { font-size: 16px; }
  .event-detail .desc { font-size: 14px; }
}

@media (max-width: 480px) {
  .section-container { padding: 38px 14px 46px; }
  .events-intro p,
  .events-vision p { font-size: 14px; }
  .events-categories h3 { font-size: 17px; }
  .event-row { padding: 16px; }
  .event-year { font-size: 22px; }
  .event-detail h4 { font-size: 15px; }
  .event-detail .desc { font-size: 13px; }
}
</style>
