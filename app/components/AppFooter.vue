<template>
  <footer>
    <div class="footer-content">
      <div class="footer-section footer-brand">
        <NuxtImg :src="SITE_ASSETS.brandLogo" alt="BITFSAE Logo" class="logo-small" loading="lazy" />
        <p style="display: flex; align-items: center; gap: 8px;">
          <Icon name="ri:calendar-line" style="width: 16px; height: 16px;" />
          Est. 2009
        </p>
        <p style="display: flex; align-items: center; gap: 8px;">
          <Icon name="ri:map-pin-line" style="width: 16px; height: 16px;" />
          {{ $t('addressLine1') }}
        </p>
        <p>{{ $t('addressLine2') }}</p>
        <p class="footer-copyright">
          &copy; 2026 BITFSAE. All Rights Reserved.
        </p>
      </div>

      <div class="footer-section">
        <h3>{{ $t('footerContact') }}</h3>
        <a :href="`mailto:${SITE_EMAIL}`" class="contact-item">
          <Icon name="mdi:email" style="width: 16px; height: 16px;" />
          {{ SITE_EMAIL }}
        </a>

        <div class="footer-actions-row">
          <div class="footer-action-item">
            <h3>{{ $t('telemetrySystem') }}</h3>
            <button
              type="button"
              class="footer-icon-entry"
              :aria-label="$t('telemetrySystem')"
              :title="$t('telemetrySystem')"
              @click="showLoginInfo"
            >
              <Icon name="ri:radar-fill" style="width: 18px; height: 18px;" />
            </button>
          </div>

          <div class="footer-action-item">
            <h3>{{ $t('openSource') }}</h3>
            <button
              type="button"
              class="footer-icon-entry"
              :aria-label="$t('openSource')"
              :title="$t('openSource')"
              @click="showRepos"
            >
              <Icon name="simple-icons:github" style="width: 18px; height: 18px;" />
            </button>
          </div>

          <div class="footer-action-item">
            <h3>{{ $t('tidocToolName') }}</h3>
            <button
              type="button"
              class="footer-icon-entry"
              :aria-label="$t('downloadTidoc')"
              :title="$t('downloadTidoc')"
              @click="showTidocDownload"
            >
              <Icon name="ri:file-list-3-fill" style="width: 18px; height: 18px;" />
            </button>
          </div>
        </div>
      </div>

      <div class="footer-section">
        <h3>{{ $t('footerFollow') }}</h3>
        <div class="social-media-container">
          <NuxtImg :src="IMAGE_URLS.SOCIAL_MEDIA_QRCODE"
               alt="Social Media QR Codes" class="media-image"
               loading="lazy"
               format="webp,jpg"
               quality="85"
               sizes="sm:80vw md:60vw lg:520px"
               style="opacity: 1; filter: none;" />
        </div>

        <div style="margin-top: 30px;">
          <h4>{{ $t('friendLinks') }}</h4>
          <div style="display: flex; flex-wrap: wrap; gap: 15px; font-size: 13px;">
            <a :href="EXTERNAL_LINKS.friend.fsc" target="_blank" rel="noopener noreferrer" class="friend-link"
               style="display: flex; align-items: center; gap: 4px; text-decoration: none; color: var(--text-dim);">
              <Icon name="ri:external-link-line" style="width: 12px; height: 12px;" />
              {{ $t('friendLinkFsc') }}
            </a>
            <a :href="EXTERNAL_LINKS.friend.saeChina" target="_blank" rel="noopener noreferrer" class="friend-link"
               style="display: flex; align-items: center; gap: 4px; text-decoration: none; color: var(--text-dim);">
              <Icon name="ri:external-link-line" style="width: 12px; height: 12px;" />
              {{ $t('saeChina') }}
            </a>
            <a :href="EXTERNAL_LINKS.friend.fsg" target="_blank" rel="noopener noreferrer" class="friend-link"
               style="display: flex; align-items: center; gap: 4px; text-decoration: none; color: var(--text-dim);">
              <Icon name="ri:external-link-line" style="width: 12px; height: 12px;" />
              {{ $t('friendLinkFsg') }}
            </a>
            <a :href="EXTERNAL_LINKS.friend.bitfsd" target="_blank" rel="noopener noreferrer" class="friend-link"
               style="display: flex; align-items: center; gap: 4px; text-decoration: none; color: var(--text-dim);">
              <Icon name="ri:external-link-line" style="width: 12px; height: 12px;" />
              {{ $t('friendLinkBitfsd') }}
            </a>
          </div>
        </div>
      </div>
    </div>

    <div class="beian-strip">
      <a :href="EXTERNAL_LINKS.beian" target="_blank" rel="noopener noreferrer">
        <NuxtImg src="/assets/images/beian-icon.png" alt="公安备案图标" class="beian-icon" loading="lazy"
             style="width: 16px; height: 16px;" />
        <span>{{ $t('gongAn') }}</span>
      </a>
      <span class="divider">|</span>
      <a :href="EXTERNAL_LINKS.icp" target="_blank" rel="noopener noreferrer">{{ $t('icp') }}</a>
    </div>
  </footer>
</template>

<script setup>
import { IMAGE_URLS } from '~/utils/data'
import { EXTERNAL_LINKS, SITE_ASSETS, SITE_EMAIL } from '~/utils/site'
const { openLoginModal } = useLoginModal()
const { openReposModal } = useReposModal()
const { openTidocDownloadModal } = useTidocDownloadModal()

const showLoginInfo = () => {
  openLoginModal()
}

const showRepos = () => {
  openReposModal()
}

const showTidocDownload = () => {
  openTidocDownloadModal()
}
</script>
