<template>
  <div
    class="download-overlay"
    :class="{ active: isTidocDownloadModalOpen }"
    role="dialog"
    aria-modal="true"
    aria-labelledby="tidoc-download-title"
    @click.self="closeModal"
  >
    <div class="download-card" @click.stop>
      <button class="download-close" :aria-label="$t('btnCancel')" @click="closeModal">
        <Icon name="ri:close-line" style="width: 20px; height: 20px;" />
      </button>

      <div class="download-header">
        <span class="download-mark">
          <Icon name="ri:file-list-3-fill" style="width: 16px; height: 16px;" />
        </span>
        <h3 id="tidoc-download-title" class="download-title">{{ $t('tidocToolName') }}</h3>
      </div>

      <p class="download-hint">{{ $t('tidocDownloadHint') }}</p>

      <div class="download-target">
        <span class="platform-icon">
          <Icon :name="platformIcon" style="width: 20px; height: 20px;" />
        </span>
        <span class="platform-copy">
          <strong>{{ platformName }}</strong>
          <small>{{ platformHint }}</small>
        </span>
        <button
          type="button"
          class="download-symbol"
          :aria-label="$t('tidocDownloadAction')"
          :title="$t('tidocDownloadAction')"
          @click="confirmDownload"
        >
          <Icon name="ri:download-2-line" style="width: 19px; height: 19px;" />
        </button>
      </div>

      <div class="guide-links">
        <NuxtLink :to="localePath('/news/tidoc-guide')" class="guide-link" @click="closeModal">
          <span class="guide-icon">
            <Icon name="ri:file-text-line" style="width: 19px; height: 19px;" />
          </span>
          <span class="guide-copy">
            <strong>{{ $t('tidocGuideArticle') }}</strong>
            <small>{{ $t('tidocGuideArticleMeta') }}</small>
          </span>
          <Icon name="ri:arrow-right-line" class="guide-arrow" style="width: 16px; height: 16px;" />
        </NuxtLink>

        <a
          :href="EXTERNAL_LINKS.tidocGuideVideo"
          class="guide-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span class="guide-icon">
            <Icon name="simple-icons:bilibili" style="width: 19px; height: 19px;" />
          </span>
          <span class="guide-copy">
            <strong>{{ $t('tidocGuideVideo') }}</strong>
            <small>{{ $t('tidocGuideVideoMeta') }}</small>
          </span>
          <Icon name="ri:arrow-right-line" class="guide-arrow" style="width: 16px; height: 16px;" />
        </a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { DOWNLOAD_URLS } from '~/utils/data'
import { EXTERNAL_LINKS } from '~/utils/site'

type TidocPlatform = 'windows' | 'macos'

const { isTidocDownloadModalOpen, closeTidocDownloadModal } = useTidocDownloadModal()
const { t } = useI18n()
const localePath = useLocalePath()
const platform = ref<TidocPlatform>('windows')

const platformIcon = computed(() => platform.value === 'macos' ? 'ri:apple-fill' : 'ri:windows-fill')
const platformName = computed(() => platform.value === 'macos' ? 'macOS' : 'Windows')
const platformHint = computed(() => t(
  platform.value === 'macos' ? 'tidocPlatformHintMacos' : 'tidocPlatformHintWindows'
))

onMounted(() => {
  const device = `${navigator.platform} ${navigator.userAgent}`.toLowerCase()
  platform.value = device.includes('mac') ? 'macos' : 'windows'
})

const closeModal = () => {
  closeTidocDownloadModal()
}

const confirmDownload = () => {
  window.location.assign(DOWNLOAD_URLS.TIDOC_CORE_AUTO_GATEWAY)
  closeModal()
}
</script>

<style scoped>
.download-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: none;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.72);
  opacity: 0;
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  transition: opacity 0.3s ease;
}

.download-overlay.active {
  display: flex;
  opacity: 1;
}

.download-card {
  position: relative;
  width: 90%;
  max-width: 380px;
  padding: 26px 22px 18px;
  border: 1px solid var(--glass-border);
  border-radius: 18px;
  background: var(--modal-bg);
  box-shadow: 0 25px 60px -20px rgba(0, 0, 0, 0.55);
  transform: scale(0.94) translateY(8px);
  transition: transform 0.32s cubic-bezier(0.18, 0.89, 0.32, 1.28);
}

.download-overlay.active .download-card {
  transform: scale(1) translateY(0);
}

.download-close {
  position: absolute;
  top: 12px;
  right: 12px;
  display: inline-flex;
  width: 30px;
  height: 30px;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: var(--text-dim);
  cursor: pointer;
  transition: all 0.25s ease;
}

.download-close:hover {
  background: var(--card-bg);
  color: var(--text-color);
}

.download-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 4px 4px 6px;
}

.download-mark {
  display: inline-flex;
  width: 30px;
  height: 30px;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--glass-border);
  border-radius: 50%;
  background: var(--card-bg);
  color: var(--primary-color);
}

.download-title {
  margin: 0;
  color: var(--text-dim);
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}

.download-hint {
  margin: 0 4px 14px;
  color: var(--text-dim);
  font-size: 12px;
  letter-spacing: 0.2px;
  opacity: 0.75;
}

.download-target {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
  padding: 12px 14px;
  border: 1px solid var(--glass-border);
  border-radius: 12px;
  background: var(--card-bg);
}

.platform-icon {
  display: inline-flex;
  width: 36px;
  height: 36px;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--glass-border);
  border-radius: 10px;
  background: var(--modal-bg);
  color: var(--primary-color);
}

.platform-copy {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
  gap: 2px;
}

.platform-copy strong {
  color: var(--text-color);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.3;
}

.platform-copy small {
  color: var(--text-dim);
  font-size: 11.5px;
  letter-spacing: 0.2px;
}

.download-symbol {
  display: inline-flex;
  width: 36px;
  height: 36px;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  border: 1px solid rgba(37, 99, 235, 0.2);
  border-radius: 10px;
  background: rgba(37, 99, 235, 0.08);
  color: var(--primary-color);
  cursor: pointer;
  transition: all 0.25s ease;
}

.download-symbol:hover {
  border-color: var(--primary-color);
  background: var(--primary-color);
  color: #ffffff;
  box-shadow: 0 6px 16px rgba(37, 99, 235, 0.24);
  transform: translateY(-1px);
}

.download-symbol:focus-visible {
  outline: 2px solid var(--primary-color);
  outline-offset: 3px;
}

.guide-link {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border: 1px solid transparent;
  border-radius: 12px;
  color: var(--text-color);
  text-decoration: none;
  transition: all 0.25s ease;
}

.guide-links {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 18px;
}

.guide-link:hover {
  border-color: var(--glass-border);
  background: var(--card-bg);
}

.guide-icon {
  display: inline-flex;
  width: 36px;
  height: 36px;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--glass-border);
  border-radius: 10px;
  background: var(--card-bg);
  color: var(--primary-color);
}

.guide-copy {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
  gap: 2px;
}

.guide-copy strong {
  color: var(--text-color);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.3;
}

.guide-copy small {
  color: var(--text-dim);
  font-size: 11.5px;
  letter-spacing: 0.2px;
}

.guide-arrow {
  flex: 0 0 auto;
  color: var(--text-dim);
  transition: all 0.25s ease;
}

.guide-link:hover .guide-arrow {
  color: var(--primary-color);
  transform: translate(2px, -2px);
}

</style>
