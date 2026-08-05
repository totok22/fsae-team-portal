interface HeroFlowOptions {
  maxY?: number
  mobileMaxY?: number
  baseScale?: number
  introScale?: number
}

export function useHeroFlow(options: HeroFlowOptions = {}) {
  const {
    maxY = 9,
    mobileMaxY = 6,
    baseScale = 1.03,
    introScale = 0.04
  } = options

  const heroContainerRef = ref<HTMLElement | null>(null)
  const heroProgress = ref(0)
  const heroIntroScale = ref(baseScale + introScale)
  let parallaxRaf: number | null = null

  const getParallaxMax = (): number => {
    if (!import.meta.client) return maxY
    return window.innerWidth <= 768 ? mobileMaxY : maxY
  }

  const updateParallax = (): void => {
    if (!heroContainerRef.value) return

    const height = heroContainerRef.value.offsetHeight
    if (height <= 0) return

    const pageTop = heroContainerRef.value.offsetTop
    heroProgress.value = Math.max(0, Math.min(1, (window.scrollY - pageTop) / height))
  }

  const onParallaxScroll = (): void => {
    if (parallaxRaf) return
    parallaxRaf = requestAnimationFrame(() => {
      updateParallax()
      parallaxRaf = null
    })
  }

  const heroImageStyle = computed(() => {
    const y = -heroProgress.value * getParallaxMax()
    return {
      transform: `translate3d(0, ${y}%, 0) scale(${heroIntroScale.value})`
    }
  })

  onMounted(() => {
    updateParallax()
    requestAnimationFrame(() => {
      heroIntroScale.value = baseScale
    })
    window.addEventListener('scroll', onParallaxScroll, { passive: true })
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', onParallaxScroll)
    if (parallaxRaf) cancelAnimationFrame(parallaxRaf)
  })

  return {
    heroContainerRef,
    heroImageStyle,
    updateParallax
  }
}
