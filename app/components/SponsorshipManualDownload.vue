<template>
  <div class="manual-download">
    <a
      :href="DOWNLOAD_URLS.SPONSORSHIP_MANUAL_2026_GATEWAY"
      class="manual-download-link"
      target="_blank"
      rel="noopener noreferrer"
      :aria-label="t('downloadSponsorshipManual')"
    >
      <Icon name="ri:file-pdf-2-line" style="width: 18px; height: 18px;" />
      <span>{{ t('downloadSponsorshipManual') }}</span>
      <Icon name="ri:download-2-line" style="width: 16px; height: 16px;" />
    </a>
  </div>
</template>

<script setup lang="ts">
import { DOWNLOAD_URLS } from '~/utils/data'

const { t } = useI18n()
</script>

<style scoped>
.manual-download {
  margin-top: 22px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.manual-download-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px 18px;
  border-radius: 999px;
  background: var(--card-bg);
  border: 1px solid var(--glass-border);
  color: var(--text-color);
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
  line-height: 1;
  transition: all 0.25s ease;
}

.manual-download-link:hover {
  border-color: var(--primary-color);
  color: var(--primary-color);
  background: rgba(var(--primary-rgb), 0.05);
  transform: translateY(-1px);
}

.manual-download-link:focus-visible {
  outline: 2px solid var(--primary-color);
  outline-offset: 2px;
}

@media (max-width: 768px) {
  .manual-download {
    margin-top: 18px;
  }

  .manual-download-link {
    font-size: 13px;
    padding: 10px 14px;
  }
}
</style>
