<template>
  <section class="image-text" :class="{ reverse }">
    <button class="image-text-media" type="button" :aria-label="`查看图片：${alt}`" @click="open = true">
      <img :src="src" :alt="alt" loading="lazy">
      <span v-if="caption" class="image-text-caption">{{ caption }}</span>
    </button>

    <div class="image-text-body">
      <h3 v-if="title">{{ title }}</h3>
      <slot />
    </div>

    <Teleport to="body">
      <Transition name="image-text-zoom">
        <button v-if="open" class="image-text-lightbox" type="button" :aria-label="`关闭图片：${alt}`" @click="open = false">
          <img :src="src" :alt="alt">
        </button>
      </Transition>
    </Teleport>
  </section>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  src: string
  alt: string
  title?: string
  caption?: string
  reverse?: boolean
}>(), {
  title: '',
  caption: '',
  reverse: false
})

const open = ref(false)
</script>

<style scoped>
.image-text {
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(0, 1fr);
  gap: 1.25rem;
  align-items: center;
  margin: 1.5rem 0;
}

.image-text.reverse {
  grid-template-columns: minmax(0, 1fr) minmax(0, 0.95fr);
}

.image-text.reverse .image-text-media {
  order: 2;
}

.image-text-media {
  display: block;
  width: 100%;
  padding: 0;
  overflow: hidden;
  text-align: left;
  cursor: zoom-in;
  background: #f8fafc;
  border: 1px solid #dbe3ee;
  border-radius: 8px;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
  transition: transform 0.22s cubic-bezier(0.2, 0, 0, 1), border-color 0.22s ease, box-shadow 0.22s ease;
}

.image-text-media:hover {
  border-color: #38bdf8;
  box-shadow: 0 10px 28px rgba(14, 116, 144, 0.14);
  transform: translateY(-2px);
}

.image-text-media img {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
}

.image-text-caption {
  display: block;
  padding: 0.55rem 0.75rem;
  color: #64748b;
  font-size: 0.8125rem;
  line-height: 1.4;
}

.image-text-body {
  min-width: 0;
}

.image-text-body :deep(h3),
.image-text-body h3 {
  margin: 0 0 0.5rem;
  color: #0f172a;
  font-size: 1.125rem;
  font-weight: 650;
  line-height: 1.35;
}

.image-text-body :deep(p) {
  margin: 0.5rem 0;
}

.image-text-body :deep(*:last-child) {
  margin-bottom: 0;
}

.image-text-lightbox {
  position: fixed;
  inset: 0;
  z-index: 250;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: clamp(1rem, 3vw, 2.5rem);
  cursor: zoom-out;
  background: rgba(2, 6, 23, 0.86);
  border: 0;
  backdrop-filter: blur(12px);
}

.image-text-lightbox img {
  display: block;
  width: auto;
  max-width: min(1100px, 94vw);
  max-height: 92vh;
  object-fit: contain;
  border-radius: 10px;
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.45);
}

.image-text-zoom-enter-active,
.image-text-zoom-leave-active {
  transition: opacity 0.24s ease;
}

.image-text-zoom-enter-active img,
.image-text-zoom-leave-active img {
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease;
}

.image-text-zoom-enter-from,
.image-text-zoom-leave-to {
  opacity: 0;
}

.image-text-zoom-enter-from img,
.image-text-zoom-leave-to img {
  opacity: 0;
  transform: scale(0.96);
}

@media (max-width: 760px) {
  .image-text,
  .image-text.reverse {
    grid-template-columns: 1fr;
    gap: 0.85rem;
  }

  .image-text.reverse .image-text-media {
    order: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .image-text-media,
  .image-text-zoom-enter-active,
  .image-text-zoom-leave-active,
  .image-text-zoom-enter-active img,
  .image-text-zoom-leave-active img {
    transition: none;
  }

  .image-text-media:hover {
    transform: none;
  }
}
</style>
