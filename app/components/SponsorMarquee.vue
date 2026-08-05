<template>
  <div ref="containerRef" class="sponsor-tier-container animate-on-scroll">
    <div
      v-for="(tier, tierIndex) in sponsorTiers"
      :key="tier.key"
      class="sponsor-tier"
      :class="`tier-${tier.key}`"
      :style="getTierStyle(tierIndex)"
    >
      <div class="sponsor-grid">
        <component
          :is="sponsor.url ? 'a' : 'div'"
          v-for="(sponsor, sponsorIndex) in tier.sponsors"
          :key="sponsor.id"
          :href="sponsor.url || undefined"
          :target="sponsor.url ? '_blank' : undefined"
          :rel="sponsor.url ? 'noopener noreferrer' : undefined"
          class="sponsor-item"
          :class="sponsor.variant ? `sponsor-item--${sponsor.variant}` : undefined"
          :aria-label="sponsor.name"
          :style="getItemStyle(tierIndex, sponsorIndex)"
        >
          <img :src="sponsor.image" :alt="sponsor.name" loading="lazy" />
          <div class="custom-tooltip">
            <div class="tooltip-name">{{ sponsor.name }}</div>
            <div v-if="sponsor.url" class="tooltip-url">
              {{ sponsor.url.replace(/^https?:\/\//, '').replace(/\/$/, '') }}
            </div>
          </div>
        </component>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { SPONSOR_TIERS } from '~/utils/data'

const sponsorTiers = SPONSOR_TIERS

const TIER_DELAY = 80
const ITEM_DELAY = 25

const getTierStyle = (tierIndex: number) => ({ transitionDelay: `${tierIndex * TIER_DELAY}ms` })

const getItemStyle = (tierIndex: number, sponsorIndex: number) => {
  const delay = tierIndex * TIER_DELAY + sponsorIndex * ITEM_DELAY
  return { transitionDelay: `${delay}ms` }
}
</script>

<style scoped>
.sponsor-tier-container {
  width: 100%;
  position: relative;
  max-width: 1060px;
  margin: 0 auto;
  overflow-y: visible;
  padding: 12px 0 8px;
}

.sponsor-tier {
  --logo-height: 70px;
  --cell-height: 88px;
  --logo-max-width: 240px;
  position: relative;
  padding: 26px 0;
  border-top: 0;
}

.sponsor-tier:first-child {
  padding-top: 0;
}

.sponsor-tier + .sponsor-tier::before {
  content: '';
  position: absolute;
  top: 0;
  left: 24%;
  right: 24%;
  height: 1px;
  background: rgba(0, 0, 0, 0.08);
}

.sponsor-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px 32px;
  align-items: center;
  justify-items: center;
}

.sponsor-item {
  position: relative;
  min-height: var(--cell-height);
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  transition: opacity 0.2s ease, transform 0.2s ease;
  cursor: pointer;
  text-decoration: none;
  background: transparent;
  border: 0;
}

/* 入场动效：由不可见到可见的 staggered 过渡 */
.sponsor-tier-container.animate-on-scroll .sponsor-tier,
.sponsor-tier-container.animate-on-scroll .sponsor-item {
  opacity: 0;
  transform: translateY(18px);
  transition: opacity 0.45s cubic-bezier(0.2, 0, 0, 1), transform 0.45s cubic-bezier(0.2, 0, 0, 1);
}

.sponsor-tier-container.visible .sponsor-tier,
.sponsor-tier-container.visible .sponsor-item {
  opacity: 1;
  transform: translateY(0);
}

/* hover 覆盖入场后的状态 */
.sponsor-item:hover {
  opacity: 0.86;
  transform: translateY(-1px);
  z-index: 10;
}

.sponsor-item img {
  width: auto;
  height: var(--logo-height);
  max-width: min(100%, var(--logo-max-width));
  object-fit: contain;
}

.custom-tooltip {
  position: absolute;
  bottom: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%) translateY(4px);
  opacity: 0;
  pointer-events: none;
  background: rgba(31, 41, 55, 0.94);
  color: #ffffff;
  padding: 6px 10px;
  border-radius: 6px;
  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.14);
  z-index: 100;
  transition: opacity 0.2s ease, transform 0.2s ease;
  white-space: nowrap;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}

.sponsor-item:hover .custom-tooltip {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}

.custom-tooltip::after {
  content: '';
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  border-width: 5px;
  border-style: solid;
  border-color: rgba(31, 41, 55, 0.94) transparent transparent transparent;
}

.tooltip-name {
  font-weight: 500;
  font-size: 13px;
  color: #f8fafc;
  line-height: 1.2;
}

.tooltip-url {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  font-size: 11px;
  color: #cbd5e1;
  line-height: 1.2;
}

.tier-marks {
  padding-bottom: 24px;
}

.tier-marks .sponsor-grid {
  position: relative;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  max-width: 820px;
  margin: 0 auto;
  gap: 0;
}

.tier-marks .sponsor-grid::before {
  content: '';
  position: absolute;
  left: 50%;
  top: 10px;
  bottom: 10px;
  width: 2px;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.15);
}

.tier-marks .sponsor-item:first-child {
  justify-content: flex-end;
  padding-right: 28px;
}

.tier-marks .sponsor-item:nth-child(2) {
  justify-content: flex-start;
  padding-left: 28px;
}

.tier-premier .sponsor-grid {
  grid-template-columns: repeat(3, minmax(0, 1fr));
  max-width: 980px;
  margin: 0 auto;
  gap: 20px 32px;
}

.tier-premier {
  --logo-max-width: 260px;
}

.tier-core .sponsor-grid {
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px 32px;
}

.tier-core {
  --logo-max-width: 260px;
}

.tier-core .sponsor-item:nth-child(7) {
  grid-column: 2;
}

.tier-standard .sponsor-grid {
  grid-template-columns: repeat(20, minmax(0, 1fr));
  gap: 20px 0;
}

.tier-institutional .sponsor-grid {
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px 32px;
}

.tier-standard {
  --logo-height: 60px;
  --cell-height: 82px;
  --logo-max-width: 172px;
}

.tier-standard .sponsor-item {
  grid-column: span 4;
}

@media (min-width: 981px) {
  .tier-standard .sponsor-item:nth-child(-n + 4) {
    grid-column: span 5;
  }
}

.tier-standard .sponsor-item--wide img {
  width: min(100%, 340px);
  height: auto;
  max-height: var(--logo-height);
}

.tier-standard .sponsor-item--portrait img {
  height: 96px;
  max-width: 112px;
}

.tier-institutional {
  --logo-max-width: 240px;
}

@media (min-width: 769px) and (max-width: 980px) {
  .tier-standard .sponsor-grid {
    grid-template-columns: repeat(8, minmax(0, 1fr));
    gap: 20px 12px;
  }

  .tier-standard .sponsor-item {
    grid-column: span 2;
  }

  .tier-standard .sponsor-item--wide {
    grid-column: span 4;
  }

  .tier-standard .sponsor-item:nth-last-child(3) {
    grid-column: 2 / span 2;
  }
}

@media (max-width: 768px) {
  .sponsor-tier-container {
    padding-top: 12px;
  }

  .sponsor-tier {
    padding: 24px 0;
  }

  .sponsor-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px 22px;
  }

  .sponsor-item {
    min-height: 64px;
    padding: 6px 8px;
  }

  .sponsor-tier,
  .tier-institutional {
    --logo-height: 52px;
    --cell-height: 70px;
    --logo-max-width: 152px;
  }

  .tier-standard {
    --logo-height: 46px;
    --cell-height: 64px;
    --logo-max-width: 138px;
  }

  .tier-standard .sponsor-item {
    grid-column: auto;
  }

  .tier-standard .sponsor-item--wide {
    grid-column: 1 / -1;
  }

  .tier-standard .sponsor-item--wide img {
    width: min(100%, 290px);
  }

  .tier-standard .sponsor-item--portrait img {
    height: 72px;
    max-width: 86px;
  }

  .tier-standard .sponsor-item:last-child {
    grid-column: 1 / -1;
    width: calc(50% - 11px);
  }

  .tier-marks,
  .tier-premier {
    --logo-height: 52px;
    --cell-height: 70px;
    --logo-max-width: 152px;
  }

  .tier-marks .sponsor-grid,
  .tier-premier .sponsor-grid,
  .tier-standard .sponsor-grid,
  .tier-institutional .sponsor-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px 22px;
  }

  .tier-marks .sponsor-item,
  .tier-premier .sponsor-item {
    min-height: var(--cell-height);
  }

  .tier-marks .sponsor-item img,
  .tier-premier .sponsor-item img {
    max-width: min(100%, var(--logo-max-width));
    max-height: none;
  }

  .tier-marks .sponsor-item:first-child {
    padding-right: 22px;
  }

  .tier-marks .sponsor-item:nth-child(2) {
    padding-left: 22px;
  }

  .tier-premier .sponsor-item:nth-child(4),
  .tier-premier .sponsor-item:nth-child(5),
  .tier-premier .sponsor-item:nth-child(6),
  .tier-core .sponsor-item:nth-child(7) {
    grid-column: auto;
    justify-self: center;
    width: 100%;
  }

  .sponsor-tier + .sponsor-tier::before {
    left: 18%;
    right: 18%;
  }

  .custom-tooltip {
    display: none;
  }
}

@media (max-width: 480px) {
  .sponsor-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px 16px;
  }

  .sponsor-item {
    min-height: 54px;
  }

  .sponsor-tier,
  .tier-institutional {
    --logo-height: 42px;
    --cell-height: 60px;
    --logo-max-width: 122px;
  }

  .tier-standard {
    --logo-height: 38px;
    --cell-height: 56px;
    --logo-max-width: 112px;
  }

  .tier-standard .sponsor-item--wide img {
    width: min(100%, 250px);
  }

  .tier-standard .sponsor-item--portrait img {
    height: 62px;
    max-width: 74px;
  }

  .tier-marks,
  .tier-premier {
    --logo-height: 42px;
    --cell-height: 60px;
    --logo-max-width: 122px;
  }
}
</style>
