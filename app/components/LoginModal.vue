<template>
  <div class="modal-overlay" :class="{ active: isLoginModalOpen }" @click.self="closeModal">
    <div class="modal-card" @click.stop>
      <button class="modal-close" :aria-label="$t('btnCancel')" @click="closeModal">
        <Icon name="ri:close-line" style="width: 20px; height: 20px;" />
      </button>

      <div class="modal-head">
        <span class="modal-mark">
          <Icon name="ri:radar-fill" style="width: 16px; height: 16px;" />
        </span>
        <h3 class="modal-title">{{ $t('telemetrySystem') }}</h3>
      </div>

      <p class="modal-hint">{{ isEn ? 'Public read-only credentials' : '公共只读凭据' }}</p>

      <div class="cred-table">
        <div class="cred-row">
          <span class="cred-label">{{ $t('labelUser') }}</span>
          <span class="cred-value">public-viewer</span>
        </div>
        <div class="cred-row">
          <span class="cred-label">{{ $t('labelPass') }}</span>
          <span class="cred-value">VIEWER</span>
        </div>
      </div>

      <div class="modal-actions">
        <button class="modal-btn primary" @click="proceedToGrafana">{{ $t('btnGrafana') }}</button>
        <button class="modal-btn ghost" @click="closeModal">{{ $t('btnCancel') }}</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { EXTERNAL_LINKS } from '~/utils/site'

const { isLoginModalOpen, closeLoginModal } = useLoginModal()
const { locale } = useI18n()
const isEn = computed(() => locale.value === 'en')

const closeModal = () => {
  closeLoginModal()
}

const proceedToGrafana = () => {
  window.open(EXTERNAL_LINKS.telemetryMonitor, '_blank')
  closeModal()
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.72);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  display: none;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.modal-overlay.active {
  display: flex;
  opacity: 1;
}

.modal-card {
  position: relative;
  background: var(--modal-bg);
  border: 1px solid var(--glass-border);
  border-radius: 18px;
  padding: 26px 22px 18px;
  width: 90%;
  max-width: 380px;
  box-shadow: 0 25px 60px -20px rgba(0, 0, 0, 0.55);
  transform: scale(0.94) translateY(8px);
  transition: transform 0.32s cubic-bezier(0.18, 0.89, 0.32, 1.28);
}

.modal-overlay.active .modal-card {
  transform: scale(1) translateY(0);
}

.modal-close {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 30px;
  height: 30px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: transparent;
  color: var(--text-dim);
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.25s ease;
}

.modal-close:hover {
  background: var(--card-bg);
  color: var(--text-color);
}

.modal-head {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 4px 4px 6px;
}

.modal-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: var(--card-bg);
  border: 1px solid var(--glass-border);
  color: var(--primary-color);
}

.modal-title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  color: var(--text-dim);
}

.modal-hint {
  margin: 0 4px 14px;
  font-size: 12px;
  color: var(--text-dim);
  opacity: 0.75;
  letter-spacing: 0.2px;
}

.cred-table {
  background: var(--card-bg);
  border: 1px solid var(--glass-border);
  border-radius: 12px;
  padding: 6px 14px;
  margin-bottom: 18px;
}

.cred-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 11px 0;
  border-bottom: 1px solid var(--glass-border);
}

.cred-row:last-child {
  border-bottom: none;
}

.cred-label {
  font-size: 13px;
  color: var(--text-dim);
  letter-spacing: 0.5px;
}

.cred-value {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 14px;
  font-weight: 700;
  color: var(--primary-color);
  letter-spacing: 0.5px;
  background: rgba(var(--primary-rgb), 0.12);
  padding: 4px 10px;
  border-radius: 6px;
}

.modal-actions {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
}

.modal-btn {
  padding: 10px 18px;
  border: none;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.25s ease;
}

.modal-btn.primary {
  background: var(--primary-color);
  color: #ffffff;
}

.modal-btn.primary:hover {
  box-shadow: 0 0 18px var(--primary-glow);
  transform: translateY(-1px);
}

.modal-btn.ghost {
  background: transparent;
  border: 1px solid var(--glass-border);
  color: var(--text-dim);
}

.modal-btn.ghost:hover {
  background: var(--card-bg);
  color: var(--text-color);
}
</style>