<template>
  <div ref="heroContainerRef" class="visual-hero-sticky">
    <section class="visual-hero">
      <NuxtImg
        :src="image"
        :alt="alt || title"
        class="visual-hero-bg"
        :style="[heroImageStyle, { objectPosition: imagePosition }]"
        format="webp,jpg"
        quality="88"
        loading="eager"
        sizes="sm:100vw md:100vw lg:100vw"
      />
      <div class="visual-hero-shade"></div>
      <div class="visual-hero-content">
        <span v-if="kicker" class="visual-hero-kicker">{{ kicker }}</span>
        <h1 class="visual-hero-title">{{ title }}</h1>
        <div v-if="$slots.default" class="visual-hero-extra">
          <slot />
        </div>
      </div>
      <slot name="after" />
    </section>
  </div>
</template>

<script setup lang="ts">
interface Props {
  image: string
  title: string
  alt?: string
  kicker?: string
  imagePosition?: string
}

withDefaults(defineProps<Props>(), {
  alt: '',
  kicker: '',
  imagePosition: 'center 58%'
})

const { heroContainerRef, heroImageStyle } = useHeroFlow({
  maxY: 13,
  mobileMaxY: 8,
  baseScale: 1.06,
  introScale: 0.02
})
</script>

<style scoped>
.visual-hero-sticky {
  position: sticky;
  top: 0;
  width: 100%;
  height: 62vh;
  min-height: 360px;
  z-index: 0;
  overflow: hidden;
}

.visual-hero {
  position: absolute;
  inset: 0;
}

.visual-hero-bg {
  position: absolute;
  top: -10%;
  left: 0;
  width: 100%;
  height: 120%;
  object-fit: cover;
  z-index: 0;
  transition: transform 0.08s linear;
  will-change: transform;
}

.visual-hero-shade {
  position: absolute;
  inset: 0;
  z-index: 1;
  background:
    linear-gradient(180deg, rgba(0, 0, 0, 0.28) 0%, rgba(0, 0, 0, 0.1) 34%, rgba(0, 0, 0, 0.5) 100%),
    linear-gradient(90deg, rgba(0, 0, 0, 0.42) 0%, rgba(0, 0, 0, 0.18) 42%, rgba(0, 0, 0, 0.05) 100%);
  pointer-events: none;
}

.visual-hero-content {
  position: absolute;
  left: clamp(24px, 5vw, 72px);
  right: clamp(24px, 5vw, 72px);
  bottom: clamp(30px, 7vh, 70px);
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: clamp(12px, 2vh, 20px);
  max-width: 1100px;
  opacity: 0;
  animation: heroRise 0.42s cubic-bezier(0.2, 0, 0, 1) 0.08s forwards;
}

.visual-hero-kicker {
  color: rgba(255, 255, 255, 0.74);
  font-family: 'Outfit', 'Inter', sans-serif;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.visual-hero-title {
  margin: 0;
  color: #ffffff;
  font-family: 'Outfit', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: clamp(30px, 5vw, 68px);
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: 0.08em;
  text-shadow: 0 2px 24px rgba(0, 0, 0, 0.5);
}

.visual-hero-extra {
  width: min(1100px, 100%);
}

@keyframes heroRise {
  0% {
    opacity: 0;
    transform: translateY(18px);
  }

  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  .visual-hero-sticky {
    height: 54vh;
    min-height: 330px;
  }

  .visual-hero-content {
    left: 20px;
    right: 20px;
    bottom: 28px;
    gap: 14px;
  }

  .visual-hero-title {
    font-size: clamp(26px, 7vw, 38px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .visual-hero-bg,
  .visual-hero-content {
    transition: none;
    animation: none;
    transform: none !important;
    opacity: 1;
  }
}
</style>
