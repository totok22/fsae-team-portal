<template>
  <header :class="{ scrolled: isScrolled, 'visual-top': hasVisualHeader && !isScrolled }">
    <div class="logo-container">
      <NuxtLink to="/" aria-label="BITFSAE 首页">
        <img :src="SITE_ASSETS.brandLogo" alt="BITFSAE Logo" class="logo-img" width="180" height="40">
      </NuxtLink>
    </div>

    <nav class="main-nav">
      <ul>
        <li>
          <NuxtLink :to="$localePath('/')" :class="{ active: isActivePath('/') }">
            {{ $t('navHome') }}
          </NuxtLink>
        </li>
        <li>
          <NuxtLink :to="$localePath('/news')" :class="{ active: isActivePath('/news', true) }">
            {{ $t('navNews') }}
          </NuxtLink>
        </li>
        <li>
          <NuxtLink :to="$localePath('/about')" :class="{ active: isActivePath('/about') }">
            {{ $t('navAbout') }}
          </NuxtLink>
        </li>
        <li>
          <NuxtLink :to="$localePath('/events')" :class="{ active: isActivePath('/events') }">
            {{ $t('navEvents') }}
          </NuxtLink>
        </li>
        <li>
          <NuxtLink :to="$localePath('/cars')" :class="{ active: isActivePath('/cars') }">
            {{ $t('navCars') }}
          </NuxtLink>
        </li>
      </ul>
    </nav>

    <div class="nav-controls">
      <button class="control-btn language-control" type="button" @click="toggleLanguage">
        {{ $t('langLabel') }}
      </button>
      <button class="mobile-menu-btn" @click="toggleMobileMenu">☰</button>
    </div>
  </header>
</template>

<script setup lang="ts">
import { SITE_ASSETS } from '~/utils/site'

const { locale, setLocale } = useI18n()
const { openMobileMenu } = useMobileMenu()
const route = useRoute()

const isScrolled = ref<boolean>(false)
let scrollRafId: number | null = null

const visualHeaderPaths = new Set(['/', '/about', '/news', '/events', '/cars'])

const normalizedPath = computed(() => {
  const path = route.path.replace(/\/+$/, '') || '/'
  return path.replace(/^\/en(?=\/|$)/, '') || '/'
})

const hasVisualHeader = computed(() => visualHeaderPaths.has(normalizedPath.value))

const isActivePath = (path: string, includeChildren = false): boolean => {
  if (includeChildren) {
    return normalizedPath.value === path || normalizedPath.value.startsWith(`${path}/`)
  }

  return normalizedPath.value === path
}

const toggleLanguage = (): void => {
  const newLang = locale.value === 'zh' ? 'en' : 'zh'
  setLocale(newLang)
}

const toggleMobileMenu = (): void => {
  openMobileMenu()
}

const handleScroll = (): void => {
  if (scrollRafId !== null) return
  scrollRafId = window.requestAnimationFrame(() => {
    isScrolled.value = window.scrollY > 30
    scrollRafId = null
  })
}

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
})

watch(() => route.path, () => {
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  if (scrollRafId !== null) {
    window.cancelAnimationFrame(scrollRafId)
  }
})

</script>

<style scoped>
.main-nav {
  margin: 0;
}

.main-nav a {
  font-size: 17px;
}
/* Re-add other styles from original file if they were global vs scoped, but assuming scoped are enough */
/* Note: Original file didn't have much scoped styles, relied on global.css */
</style>
