<template>
  <footer>
    <div class="footer-content">
      <div class="footer-section footer-brand">
        <NuxtImg src="/assets/images/bitfsae.svg" alt="BITFSAE Logo" class="logo-small" loading="lazy" />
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
        <a href="mailto:wulibo@bitfsae.xin" class="contact-item">
          <Icon name="mdi:email" style="width: 16px; height: 16px;" />
          wulibo@bitfsae.xin
        </a>

        <div style="margin-top: 30px;">
          <h3>{{ $t('telemetrySystem') }}</h3>
          <button type="button" @click="showLoginInfo" class="telemetry-entry"
             style="margin-top: 0; background: transparent; padding: 0; border: none; font-size: 14px; display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 50%; background: var(--card-bg); border: 1px solid var(--glass-border); transition: all 0.3s ease; cursor: pointer;"
             :aria-label="$t('telemetrySystem')">
            <Icon name="ri:radar-fill" style="width: 18px; height: 18px;" />
          </button>
        </div>

        <div style="margin-top: 30px;">
          <h3>{{ $t('openSource') }}</h3>
          <a :href="EXTERNAL_LINKS.github" target="_blank" rel="noopener noreferrer" class="github-entry"
             style="display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 50%; background: var(--card-bg); border: 1px solid var(--glass-border); transition: all 0.3s ease; text-decoration: none; color: var(--text-dim);"
             :aria-label="$t('openSource')">
            <Icon name="simple-icons:github" style="width: 18px; height: 18px;" />
          </a>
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
               sizes="sm:80vw md:60vw lg:400px"
               style="opacity: 1; filter: none; width: 400px;" />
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
import { EXTERNAL_LINKS } from '~/utils/site'
const { openLoginModal } = useLoginModal()

const showLoginInfo = () => {
  openLoginModal()
}
</script>
