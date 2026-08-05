<template>
  <div class="repos-overlay" :class="{ active: isReposModalOpen }" @click.self="closeModal">
    <div class="repos-card" @click.stop>
      <button class="repos-close" :aria-label="$t('btnCancel')" @click="closeModal">
        <Icon name="ri:close-line" style="width: 20px; height: 20px;" />
      </button>

      <div class="repos-header">
        <span class="repos-mark">
          <Icon name="simple-icons:github" style="width: 16px; height: 16px;" />
        </span>
        <h3 class="repos-title">{{ $t('openSource') }}</h3>
      </div>

      <ul class="repos-list">
        <li v-for="repo in OPEN_SOURCE_REPOS" :key="repo.name">
          <a :href="repo.url" target="_blank" rel="noopener noreferrer" class="repo-item">
            <span class="repo-icon">
              <Icon :name="repo.icon" style="width: 18px; height: 18px;" />
            </span>
            <span class="repo-body">
              <span class="repo-name">{{ isEn ? repo.shortNameEn : repo.shortName }}</span>
              <span class="repo-path">{{ repo.name }}</span>
            </span>
            <Icon name="ri:arrow-right-up-line" class="repo-arrow" style="width: 16px; height: 16px;" />
          </a>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { OPEN_SOURCE_REPOS } from '~/utils/site'

const { isReposModalOpen, closeReposModal } = useReposModal()
const { locale } = useI18n()
const isEn = computed(() => locale.value === 'en')

const closeModal = () => {
  closeReposModal()
}
</script>

<style scoped>
.repos-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.72);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  display: none;
  align-items: center;
  justify-content: center;
  z-index: 9998;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.repos-overlay.active {
  display: flex;
  opacity: 1;
}

.repos-card {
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

.repos-overlay.active .repos-card {
  transform: scale(1) translateY(0);
}

.repos-close {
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

.repos-close:hover {
  background: var(--card-bg);
  color: var(--text-color);
}

.repos-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 4px 4px 16px;
}

.repos-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: var(--card-bg);
  border: 1px solid var(--glass-border);
  color: var(--text-color);
}

.repos-title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  color: var(--text-dim);
}

.repos-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.repo-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 12px;
  border-radius: 12px;
  text-decoration: none;
  color: var(--text-color);
  border: 1px solid transparent;
  transition: all 0.25s ease;
}

.repo-item:hover {
  background: var(--card-bg);
  border-color: var(--glass-border);
}

.repo-item:hover .repo-arrow {
  color: var(--primary-color);
  transform: translate(2px, -2px);
}

.repo-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: var(--card-bg);
  border: 1px solid var(--glass-border);
  color: var(--primary-color);
  flex-shrink: 0;
}

.repo-body {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  flex: 1;
}

.repo-name {
  font-size: 14px;
  font-weight: 600;
  line-height: 1.3;
  color: var(--text-color);
}

.repo-path {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 11.5px;
  color: var(--text-dim);
  letter-spacing: 0.2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.repo-arrow {
  color: var(--text-dim);
  flex-shrink: 0;
  transition: all 0.25s ease;
}
</style>