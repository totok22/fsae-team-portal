<template>
  <div class="home-page">
    <section class="home-hero">
      <div class="hero-slider">
        <div class="hero-slides" :style="slideTrackStyle">
          <div
            v-for="(slide, index) in heroSlides"
            :key="index"
            class="hero-slide"
            :style="slideItemStyle"
          >
            <img
              :src="slide.image"
              :alt="slide.alt"
              class="hero-slide-image"
              :class="{ 'animate-zoom': currentIndex === index }"
              :loading="index === 0 ? 'eager' : 'lazy'"
              :fetchpriority="index === 0 ? 'high' : 'auto'"
              decoding="async"
              draggable="false"
            />
          </div>
        </div>
      </div>

      <div class="hero-content" :key="`title-${currentIndex}`">
        <div class="hero-text-wrapper">
          <div class="speed-line"></div>
          <h1 class="hero-title">
            <span
              v-for="(char, i) in animatedTitle"
              :key="i"
              class="char"
              :style="{ animationDelay: `${Number(i) * 0.03}s` }"
            >{{ char }}</span>
          </h1>
        </div>
      </div>

      <div class="hero-overlay"></div>

      <div class="hero-progress" :key="progressKey">
        <div class="progress-bar" :style="{ animationDuration: `${slideDuration}ms` }"></div>
      </div>

      <div class="slider-nav">
        <div class="slider-dots">
          <button
            v-for="(slide, index) in heroSlides"
            :key="index"
            :class="{ active: currentIndex === index }"
            @click="goToSlide(index)"
            class="dot"
          >
            <span class="dot-inner"></span>
          </button>
        </div>
      </div>
    </section>

    <section class="home-stats">
      <div class="stats-row animate-on-scroll">
        <div class="stat-item" v-for="i in 4" :key="i" :style="{ transitionDelay: `${(i - 1) * 80}ms` }">
          <span class="stat-value">{{ $t(`homeStatValue${i}`) }}</span>
          <span class="stat-label">{{ $t(`homeStatLabel${i}`) }}</span>
        </div>
      </div>
    </section>

    <section class="home-intro">
      <div class="intro-content animate-on-scroll">
        <span class="intro-line"></span>
        <p class="intro-slogan">{{ $t('homeIntroSlogan') }}</p>
        <p class="intro-body">{{ $t('homeIntroBody') }}</p>
      </div>
    </section>

    <!-- Intro → News subtle divider -->
    <div class="news-divider-line"></div>

    <section class="home-news">
      <div class="news-header animate-on-scroll">
        <h2>{{ $t('homeNewsTitle') }}</h2>
      </div>
      <div class="news-preview-grid animate-on-scroll">
        <article
          v-for="(article, index) in latestArticles"
          :key="article.path"
          class="news-preview-card"
          :style="{ transitionDelay: `${index * 60}ms` }"
        >
          <NuxtLink :to="article.path" class="news-preview-link">
            <div class="news-preview-image" v-if="article.image">
              <NuxtImg :src="article.image" :alt="article.title" format="webp" quality="75" loading="lazy" class="preview-img" />
            </div>
            <div class="news-preview-body">
              <time class="news-preview-date">{{ formatDate(article.date) }}</time>
              <h3 class="news-preview-title">{{ article.title }}</h3>
            </div>
          </NuxtLink>
        </article>
      </div>
      <NuxtLink :to="localePath('/news')" class="news-more-link">{{ $t('homeNewsMore') }}</NuxtLink>
    </section>

    <div class="section-break"></div>

    <div class="sponsors-showcase">
      <div class="sponsors-title animate-on-scroll">
        <h2>SILVER SHARK XV</h2>
      </div>
      <div class="sponsors-logo-wall">
        <SponsorMarquee />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { HERO_SLIDES, IMAGE_URLS } from '~/utils/data'
import type { Slide } from '~/types'

const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const runtimeConfig = useRuntimeConfig()
const siteUrl = (runtimeConfig.public.siteUrl as string).replace(/\/+$/, '')
const pageUrl = computed(() => `${siteUrl}${route.path}`)
const organizationId = `${siteUrl}#organization`
const websiteId = `${siteUrl}#website`
const heroSlides: Slide[] = HERO_SLIDES
const slideDuration = 5000

const { currentIndex, goToSlide } = useCarousel(heroSlides, slideDuration)
const { initScrollAnimations } = useScrollAnimation()
const progressKey = ref(0)

interface NewsArticle {
  title: string
  date?: string
  image?: string
  path: string
}
const latestArticles = ref<NewsArticle[]>([])

const formatDate = (date?: string) => {
  if (!date) return ''
  const d = new Date(date)
  if (isNaN(d.getTime())) return date
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`
}

watch(currentIndex, () => {
  progressKey.value++
})

onMounted(async () => {
  initScrollAnimations()
  try {
    const res = await $fetch('/api/news', { query: { page: 1, pageSize: 3 } })
    latestArticles.value = (res as any).data?.slice(0, 3) ?? []
  } catch { /* 静默失败，不影响首页渲染 */ }
})

const slideTrackStyle = computed(() => {
  const count = Math.max(heroSlides.length, 1)
  const step = 100 / count

  return {
    width: `${count * 100}%`,
    transform: `translateX(-${currentIndex.value * step}%)`,
    transition: 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)'
  }
})

const slideItemStyle = computed(() => {
  const count = Math.max(heroSlides.length, 1)
  return {
    width: `${100 / count}%`
  }
})

const animatedTitle = computed(() => {
  const title = t('heroTitle')
  return title.split('').map((char: string) => (char === ' ' ? '\u00A0' : char))
})

useHead({
  title: () => t('homeSeoTitle'),
  script: [
    {
      type: 'application/ld+json',
      textContent: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        '@id': `${pageUrl.value}#webpage`,
        url: pageUrl.value,
        name: t('homeSeoTitle'),
        description: t('homeSeoDescription'),
        isPartOf: {
          '@id': websiteId
        },
        about: {
          '@id': organizationId
        },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: t('navHome'),
              item: pageUrl.value
            }
          ]
        }
      })
    }
  ]
})

useSeoMeta({
  title: () => t('homeSeoTitle'),
  description: () => t('homeSeoDescription'),
  ogTitle: () => t('homeSeoTitle'),
  ogDescription: () => t('homeSeoDescription'),
  ogImage: IMAGE_URLS.HERO_0,
  ogUrl: () => pageUrl.value,
  twitterCard: 'summary_large_image',
  twitterTitle: () => t('homeSeoTitle'),
  twitterDescription: () => t('homeSeoDescription'),
  twitterImage: IMAGE_URLS.HERO_0
})
</script>

<style scoped>
.home-page {
  padding-top: 0;
}

.home-hero {
  position: relative;
  height: 100vh;
  width: 100%;
  margin: 0;
  padding: 0;
  overflow: hidden;
  background: none;
}

.hero-slider {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  margin: 0;
  padding: 0;
}

.hero-slides {
  display: flex;
  height: 100%;
  transition: transform 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}

.hero-slide {
  flex: 0 0 auto;
  height: 100%;
  position: relative;
  overflow: hidden;
}

.hero-slide-image {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  object-position: center;
  transform: scale(1);
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  image-rendering: auto;
}

.hero-slide-image.animate-zoom {
  animation: zoomIn 6s ease-out forwards;
}

@keyframes zoomIn {
  from { transform: scale(1.1); }
  to { transform: scale(1); }
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    180deg,
    rgba(0, 0, 0, 0.2) 0%,
    rgba(0, 0, 0, 0) 40%,
    rgba(0, 0, 0, 0) 60%,
    rgba(0, 0, 0, 0.6) 100%
  );
  z-index: 1;
}

.hero-content {
  position: absolute;
  bottom: 100px;
  left: 60px;
  z-index: 2;
  max-width: 600px;
}

.hero-text-wrapper {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.speed-line {
  width: 0;
  height: 2px;
  background: linear-gradient(90deg, var(--primary-color), transparent);
  margin-bottom: 12px;
  animation: speedLine 0.8s ease-out forwards;
}

@keyframes speedLine {
  0% { width: 0; opacity: 0; }
  100% { width: 80px; opacity: 1; }
}

.hero-title {
  color: white;
  margin: 0;
  font-size: 28px;
  font-weight: 700;
  letter-spacing: 0.15em;
  line-height: 1.4;
  text-shadow: 0 2px 20px rgba(0, 0, 0, 0.6);
  white-space: nowrap;
  font-family: 'Outfit', sans-serif;
}

html[lang^="en"] .hero-title {
  letter-spacing: 0.02em;
  word-spacing: 0.15em;
  font-weight: 600;
}

.hero-title .char {
  display: inline-block;
  opacity: 0;
  transform: translateX(-60px) skewX(-15deg);
  filter: blur(8px);
  animation: speedIn 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
}

@keyframes speedIn {
  0% {
    opacity: 0;
    transform: translateX(-60px) skewX(-15deg);
    filter: blur(8px);
  }
  60% {
    opacity: 0.8;
    filter: blur(2px);
  }
  100% {
    opacity: 1;
    transform: translateX(0) skewX(0);
    filter: blur(0);
  }
}

.hero-progress {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 2px;
  background: rgba(255, 255, 255, 0.1);
  z-index: 3;
}

.progress-bar {
  height: 100%;
  background: linear-gradient(90deg, var(--primary-color), #60a5fa);
  width: 0;
  animation: progress linear forwards;
}

@keyframes progress {
  to { width: 100%; }
}

.slider-nav {
  position: absolute;
  bottom: 40px;
  left: 60px;
  z-index: 3;
  margin: 0;
  padding: 0;
}

.slider-dots {
  display: flex;
  gap: 10px;
  margin: 0;
  padding: 0;
}

.dot {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: transparent;
  cursor: pointer;
  transition: all 0.3s ease;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  position: relative;
}

.dot-inner {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.4);
  transition: all 0.3s ease;
}

.dot.active .dot-inner {
  background: white;
  transform: scale(1.3);
  box-shadow: 0 0 12px rgba(255, 255, 255, 0.6);
}

.dot:hover .dot-inner {
  background: rgba(255, 255, 255, 0.8);
  transform: scale(1.1);
}

/* 成就条 — 蓝图纹理底 + 缓慢漂移动效 */
.home-stats {
  padding: 72px 20px 24px;
  background-color: #edf1f7;
  background-image:
    repeating-linear-gradient(
      45deg,
      transparent,
      transparent 20px,
      rgba(var(--primary-rgb), 0.07) 20px,
      rgba(var(--primary-rgb), 0.07) 21px
    ),
    repeating-linear-gradient(
      -45deg,
      transparent,
      transparent 20px,
      rgba(var(--primary-rgb), 0.07) 20px,
      rgba(var(--primary-rgb), 0.07) 21px
    );
  background-size: 40px 40px;
  animation: blueprint-drift 10s linear infinite;
}

@keyframes blueprint-drift {
  from { background-position: 0 0, 0 0; }
  to { background-position: 40px 40px, -40px 40px; }
}

@media (prefers-reduced-motion: reduce) {
  .home-stats,
  .home-intro,
  .sponsors-showcase {
    animation: none;
  }
}

.stats-row {
  display: flex;
  justify-content: center;
  align-items: baseline;
  gap: clamp(40px, 8vw, 96px);
  max-width: 900px;
  margin: 0 auto;
  flex-wrap: wrap;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.stat-value {
  font-family: 'Outfit', sans-serif;
  font-size: clamp(36px, 5.5vw, 56px);
  font-weight: 800;
  color: var(--text-color);
  line-height: 1.1;
  letter-spacing: -0.02em;
}

html[lang^="en"] .stat-value {
  font-weight: 700;
}

.stat-label {
  font-size: 13px;
  color: var(--text-dim);
  font-weight: 500;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

/* 车队简介 — 与 Stats 同属一个板块，共享蓝图纹理底 */
.home-intro {
  padding: 0 20px 64px;
  background-color: #edf1f7;
  background-image:
    repeating-linear-gradient(
      45deg,
      transparent,
      transparent 20px,
      rgba(var(--primary-rgb), 0.07) 20px,
      rgba(var(--primary-rgb), 0.07) 21px
    ),
    repeating-linear-gradient(
      -45deg,
      transparent,
      transparent 20px,
      rgba(var(--primary-rgb), 0.07) 20px,
      rgba(var(--primary-rgb), 0.07) 21px
    );
  background-size: 40px 40px;
  animation: blueprint-drift 10s linear infinite;
}

.intro-content {
  max-width: 680px;
  margin: 0 auto;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
}

.intro-line {
  width: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--primary-color), transparent);
  margin-bottom: 16px;
  transition: width 0.7s cubic-bezier(0.2, 0, 0, 1) 0.1s;
}

.intro-content.visible .intro-line {
  width: 64px;
}

.intro-slogan {
  font-family: 'Outfit', 'PingFang SC', 'Noto Sans SC', sans-serif;
  font-size: clamp(24px, 4vw, 36px);
  font-weight: 800;
  letter-spacing: 0.06em;
  color: var(--text-color);
  margin: 0 0 12px;
  line-height: 1.3;
}

html[lang^="en"] .intro-slogan {
  letter-spacing: 0.02em;
  font-weight: 700;
}

.intro-body {
  font-size: clamp(15px, 1.8vw, 17px);
  line-height: 1.9;
  color: var(--text-dim);
  margin: 0;
  letter-spacing: 0.02em;
  max-width: 560px;
}

/* 最新动态预览 */
.home-news {
  position: relative;
  padding: 56px 20px 56px;
  background: #f8fafc;
}

.news-header {
  display: flex;
  justify-content: flex-start;
  align-items: baseline;
  max-width: 1180px;
  margin: 0 auto 28px;
}

.news-header h2 {
  font-family: 'Outfit', sans-serif;
  font-size: 22px;
  font-weight: 700;
  color: var(--text-color);
  margin: 0;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.news-more-link {
  display: block;
  text-align: right;
  max-width: 1180px;
  margin: 20px auto 0;
  font-size: 14px;
  font-weight: 500;
  color: var(--primary-color);
  text-decoration: none;
  transition: opacity 0.2s ease;
}

.news-more-link:hover {
  opacity: 0.7;
}

.news-preview-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  max-width: 1180px;
  margin: 0 auto;
}

.news-preview-card {
  opacity: 0;
  transform: translateY(18px);
  transition: opacity 0.45s cubic-bezier(0.2, 0, 0, 1), transform 0.45s cubic-bezier(0.2, 0, 0, 1);
}

.news-preview-grid.visible .news-preview-card {
  opacity: 1;
  transform: translateY(0);
}

.news-preview-link {
  display: flex;
  flex-direction: column;
  text-decoration: none;
  color: inherit;
  background: #ffffff;
  border: 1px solid rgba(0, 0, 0, 0.06);
  border-radius: 12px;
  overflow: hidden;
  transition: transform 0.35s cubic-bezier(0.2, 0, 0, 1), box-shadow 0.35s ease, border-color 0.35s ease;
  height: 100%;
}

.news-preview-link:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.08), 0 2px 8px rgba(0, 0, 0, 0.04);
  border-color: rgba(var(--primary-rgb), 0.15);
}

.news-preview-image {
  aspect-ratio: 16/9;
  overflow: hidden;
  background: var(--card-bg);
}

.preview-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.news-preview-link:hover .preview-img {
  transform: scale(1.04);
}

.news-preview-body {
  padding: 18px 20px 20px;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.news-preview-date {
  font-size: 12px;
  color: var(--text-dim);
  font-variant-numeric: tabular-nums;
}

.news-preview-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-color);
  line-height: 1.5;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.sponsors-showcase {
  position: relative;
  text-align: center;
  padding: 24px 20px 72px;
  background-color: #edf1f7;
  background-image:
    repeating-linear-gradient(
      45deg,
      transparent,
      transparent 20px,
      rgba(var(--primary-rgb), 0.07) 20px,
      rgba(var(--primary-rgb), 0.07) 21px
    ),
    repeating-linear-gradient(
      -45deg,
      transparent,
      transparent 20px,
      rgba(var(--primary-rgb), 0.07) 20px,
      rgba(var(--primary-rgb), 0.07) 21px
    );
  background-size: 40px 40px;
  animation: blueprint-drift 10s linear infinite;
}

.sponsors-title {
  display: flex;
  justify-content: center;
  margin: 0 auto 26px;
}

.sponsors-title h2 {
  margin: 0;
  font-family: 'Sonic Extra Bold', sans-serif;
  font-size: clamp(30px, 4.8vw, 58px);
  font-weight: 800;
  line-height: 0.95;
  letter-spacing: 0;
  text-transform: uppercase;
  color: var(--text-color);
  text-shadow: 0 2px 16px rgba(var(--primary-rgb), 0.08);
}

.sponsors-image {
  max-width: 90%;
  width: 900px;
  border-radius: 8px;
  opacity: 1;
  display: block;
  margin: 0 auto;
}

.sponsors-logo-wall {
  max-width: 1120px;
  margin: 0 auto;
  background: #ffffff;
  border-radius: 16px;
  padding: 8px 24px 16px;
}

/* 区段分隔 */
.section-break {
  width: min(600px, calc(100% - 80px));
  height: 1px;
  margin: 0 auto;
  background: linear-gradient(90deg, transparent, rgba(0, 0, 0, 0.1), transparent);
}

.news-divider-line {
  width: min(600px, calc(100% - 80px));
  height: 1px;
  margin: 0 auto;
  background: linear-gradient(90deg, transparent, rgba(0, 0, 0, 0.1), transparent);
}

@media (max-width: 768px) {
  .home-stats {
    padding: 48px 20px 32px;
  }

  .stats-row {
    gap: 32px;
  }

  .stat-value {
    font-size: 32px;
  }

  .stat-label {
    font-size: 12px;
  }

  .intro-slogan {
    font-size: 22px;
    letter-spacing: 0.04em;
  }

  .intro-body {
    font-size: 15px;
    line-height: 1.8;
    padding: 0 8px;
  }

  .news-preview-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .news-header {
    margin-bottom: 20px;
  }

  .news-more-link {
    margin-top: 16px;
  }

  .hero-content {
    bottom: 80px;
    left: 24px;
    max-width: 320px;
  }

  .hero-title {
    font-size: 20px;
    letter-spacing: 0.1em;
  }

  .speed-line {
    height: 2px;
    animation: speedLineMobile 0.6s ease-out forwards;
  }

  @keyframes speedLineMobile {
    0% { width: 0; opacity: 0; }
    100% { width: 50px; opacity: 1; }
  }

  @keyframes speedIn {
    0% {
      opacity: 0;
      transform: translateX(-40px) skewX(-10deg);
      filter: blur(6px);
    }
    60% {
      opacity: 0.8;
      filter: blur(2px);
    }
    100% {
      opacity: 1;
      transform: translateX(0) skewX(0);
      filter: blur(0);
    }
  }

  .slider-nav {
    bottom: 24px;
    left: 24px;
  }

  .sponsors-showcase {
    padding: 48px 15px 52px;
  }

  .sponsors-image {
    width: 100%;
    max-width: 100%;
    border-radius: 6px;
  }
}

@media (max-width: 480px) {
  .hero-content {
    bottom: 70px;
    left: 20px;
    max-width: 260px;
  }

  .hero-title {
    font-size: 16px;
    letter-spacing: 0.08em;
  }

  .home-stats {
    padding: 40px 16px 24px;
  }

  .stats-row {
    gap: 24px;
  }

  .stat-value {
    font-size: 28px;
  }

  .home-intro {
    padding: 0 16px 40px;
  }

  .home-news {
    padding: 42px 16px 42px;
  }

  .sponsors-showcase {
    padding: 44px 15px 48px;
  }

  .sponsors-title {
    margin-bottom: 18px;
  }
}
</style>
