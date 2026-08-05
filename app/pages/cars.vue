<template>
  <div class="cars-page">
    <VisualPageHero
      :image="IMAGE_URLS.HERO_0"
      :title="$t('sectionCars')"
      :alt="$t('sectionCars')"
      :kicker="$t('sectionCarsKicker')"
      image-position="center 58%"
    />

    <div class="content-overlay">
      <section id="cars" class="section-container">
        <div class="cars-timeline">
        <div
          v-for="(car, index) in carsData"
          :key="index"
          class="car-timeline-item animate-on-scroll"
          :style="{ transitionDelay: `${Math.min(index, 4) * 80}ms` }"
        >
          <!-- 时间线节点 -->
          <div class="timeline-node">
            <div class="timeline-year">{{ car.year }}</div>
            <div class="timeline-dot"></div>
          </div>

          <!-- 赛车卡片 -->
          <div class="car-card">
            <!-- 卡片头部 -->
            <div class="car-header">
              <div class="car-title-wrapper">
                <h3 class="car-title">{{ car.model }}</h3>
              </div>
            </div>

            <!-- 卡片内容 -->
            <div class="car-body">
              <!-- 左侧：图片和核心参数 -->
              <div class="car-image-section">
                <div class="car-image-wrapper">
                  <NuxtImg
                    v-if="car.image"
                    :src="car.image"
                    :alt="`${car.year} ${car.model}`"
                    class="car-image"
                    format="webp"
                    quality="90"
                    loading="lazy"
                    sizes="sm:100vw md:50vw lg:40vw"
                  />
                  <div v-else class="car-image-placeholder">
                    <Icon name="lucide:car" class="w-20 h-20" />
                    <span>{{ car.model }}</span>
                  </div>
                </div>

                <!-- 核心参数卡片 -->
                <div class="core-specs">
                  <h4 class="specs-title">
                    <Icon name="lucide:gauge" class="w-4 h-4" />
                    {{ $t('specsCore') }}
                  </h4>
                  <div class="specs-grid">
                    <div class="spec-card">
                      <div class="spec-icon">
                        <Icon name="lucide:weight" class="w-5 h-5" />
                      </div>
                      <div class="spec-info">
                        <div class="spec-label">{{ $t('specsWeight') }}</div>
                        <div class="spec-value">{{ car.specs.weight }}</div>
                      </div>
                    </div>
                    <div class="spec-card">
                      <div class="spec-icon power">
                        <Icon name="lucide:zap" class="w-5 h-5" />
                      </div>
                      <div class="spec-info">
                        <div class="spec-label">{{ $t('specsPower') }}</div>
                        <div class="spec-value">{{ car.specs.maxPower }}</div>
                      </div>
                    </div>
                    <div class="spec-card">
                      <div class="spec-icon voltage">
                        <Icon name="lucide:battery-charging" class="w-5 h-5" />
                      </div>
                      <div class="spec-info">
                        <div class="spec-label">{{ $t('specsVoltage') }}</div>
                        <div class="spec-value">{{ car.specs.maxVoltage }}</div>
                      </div>
                    </div>
                    <div class="spec-card">
                      <div class="spec-icon capacity">
                        <Icon name="lucide:battery" class="w-5 h-5" />
                      </div>
                      <div class="spec-info">
                        <div class="spec-label">{{ $t('specsCapacity') }}</div>
                        <div class="spec-value">{{ car.specs.capacity }}</div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- 特点标签 - 移到左侧 -->
                <div v-if="car.features && car.features.length" class="features-card">
                  <h4 class="features-title">
                    <Icon name="lucide:sparkles" class="w-4 h-4" />
                    {{ $t('specsFeatures') }}
                  </h4>
                  <div class="features-list">
                    <span v-for="(feature, i) in car.features" :key="i" class="feature-tag">
                      {{ feature }}
                    </span>
                  </div>
                </div>
              </div>

              <!-- 右侧：详细参数 -->
              <div class="car-details-section">
                <!-- 参数表格 -->
                <div class="details-card">
                  <h4 class="details-title">
                    <Icon name="lucide:settings-2" class="w-4 h-4" />
                    {{ $t('specsDetail') }}
                  </h4>
                  <div class="details-content">
                    <div class="detail-group">
                      <div class="group-header">{{ $t('specsStructure') }}</div>
                      <div class="detail-row">
                        <span class="detail-label">{{ $t('specsFrame') }}</span>
                        <span class="detail-value">{{ car.specs.frame }}</span>
                      </div>
                      <div class="detail-row">
                        <span class="detail-label">{{ $t('specsBodyMaterial') }}</span>
                        <span class="detail-value">{{ car.specs.bodyMaterial }}</span>
                      </div>
                      <div class="detail-row">
                        <span class="detail-label">{{ $t('specsSuspension') }}</span>
                        <span class="detail-value">{{ car.specs.suspensionFR }}</span>
                      </div>
                      <div class="detail-row">
                        <span class="detail-label">{{ $t('specsDimensions') }}</span>
                        <span class="detail-value">{{ car.specs.dimensions }}</span>
                      </div>
                      <div class="detail-row">
                        <span class="detail-label">{{ $t('specsWheelbase') }}</span>
                        <span class="detail-value">{{ car.specs.wheelbase }}</span>
                      </div>
                      <div class="detail-row">
                        <span class="detail-label">{{ $t('specsGroundClearance') }}</span>
                        <span class="detail-value">{{ car.specs.groundClearance }}</span>
                      </div>
                    </div>

                    <div class="detail-group">
                      <div class="group-header">{{ $t('specsPowerSystem') }}</div>
                      <div class="detail-row">
                        <span class="detail-label">{{ $t('specsMotor') }}</span>
                        <span class="detail-value">{{ car.specs.motor }}</span>
                      </div>
                      <div class="detail-row">
                        <span class="detail-label">{{ $t('specsBatteryBrand') }}</span>
                        <span class="detail-value">{{ car.specs.batteryBrand }} / {{ car.specs.batteryType }}</span>
                      </div>
                      <div class="detail-row">
                        <span class="detail-label">{{ $t('specsTransmission') }}</span>
                        <span class="detail-value">{{ car.specs.transmission }}</span>
                      </div>
                    </div>

                    <div class="detail-group">
                      <div class="group-header">{{ $t('specsTire') }}</div>
                      <div class="detail-row">
                        <span class="detail-label">{{ $t('specsWheel') }}</span>
                        <span class="detail-value">{{ car.specs.wheel }}</span>
                      </div>
                      <div class="detail-row">
                        <span class="detail-label">{{ $t('specsTire') }}</span>
                        <span class="detail-value">{{ car.specs.tire }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { CarSpecs } from '~/types'
import { IMAGE_URLS } from '~/utils/data'

interface Car {
  year: string
  model: string
  image?: string
  specs: CarSpecs
  features?: string[]
}

const { t, locale } = useI18n()
const route = useRoute()
const runtimeConfig = useRuntimeConfig()
const siteUrl = String(runtimeConfig.public.siteUrl || '').replace(/\/+$/, '')
const pageUrl = computed(() => `${siteUrl}${route.path}`)
const { initScrollAnimations } = useScrollAnimation()

const { data } = await useAsyncData('cars', () =>
  queryCollection('cars')
    .order('year', 'DESC')
    .all()
)

const fallbackCars = computed<Car[]>(() => {
  const isEnglish = locale.value === 'en'

  return [{
    year: '2025',
    model: 'E47',
    image: IMAGE_URLS.CAR_E47,
    specs: {
      frame: isEnglish ? 'Composite monocoque' : '复合材料单体壳',
      bodyMaterial: isEnglish ? 'Carbon fiber composite' : '碳纤维复合材料',
      suspensionFR: isEnglish ? 'Unequal-length double A-arm pushrod suspension' : '不等长双A臂推杆悬挂',
      suspensionRR: isEnglish ? 'Unequal-length double A-arm pushrod suspension' : '不等长双A臂推杆悬挂',
      dimensions: '2880×1450×1210',
      wheelbase: '1605/1260/1240',
      groundClearance: '35mm',
      motor: 'AMK/DD5-14-10-POW-18600-B5 × 4',
      batteryBrand: isEnglish ? 'Ecent' : '亿森特',
      batteryType: isEnglish ? 'Lithium cobalt oxide' : '钴酸锂',
      transmission: isEnglish ? 'Planetary gear drive' : '行星齿轮传动',
      wheel: isEnglish ? 'Xiamen Siming 10-inch carbon fiber rims' : '厦门四明 10英寸碳纤维轮辋',
      tire: 'Hoosier 43075 R25B 16.0×7.5-10',
      weight: '210kg（45:55）',
      maxPower: '114kW',
      maxVoltage: '579.6V',
      capacity: '9.27kWh'
    },
    features: isEnglish
      ? [
          'Pushrod suspension',
          'Four-motor independent drive',
          'Traction control algorithm',
          'Yaw moment control',
          'Composite monocoque chassis',
          'In-house BMS',
          'Metal 3D-printed chassis parts'
        ]
      : [
          '推杆悬架',
          '四电机独立驱动',
          '驱动防滑算法',
          '横摆力矩控制',
          '复合材料单体壳车身',
          '自制BMS',
          '金属3D打印底盘部件'
        ]
  }]
})

const getSpecsScore = (specs: CarSpecs | undefined) => {
  if (!specs) return 0
  return Object.values(specs).filter(Boolean).length
}

const carsData = computed(() => {
  if (locale.value === 'en') return fallbackCars.value
  if (!data.value || data.value.length === 0) return fallbackCars.value

  const normalized = data.value.map((item: any) => ({
    year: item.year,
    model: item.model,
    image: item.image,
    specs: (item.specs || {}) as CarSpecs,
    features: item.features || [],
    description: item.description || ''
  }))

  // 去重：同一代车型优先保留参数更完整的一份
  const deduped = new Map<string, (typeof normalized)[number]>()
  for (const car of normalized) {
    const key = `${car.year}-${car.model}`
    const current = deduped.get(key)
    if (!current) {
      deduped.set(key, car)
      continue
    }

    const currentScore = getSpecsScore(current.specs) + (current.features?.length || 0)
    const nextScore = getSpecsScore(car.specs) + (car.features?.length || 0)
    if (nextScore > currentScore) {
      deduped.set(key, car)
    }
  }

  const result = Array.from(deduped.values())
  return result.length > 0 ? result : fallbackCars.value
})

onMounted(() => {
  initScrollAnimations()
})

useHead(() => ({
  title: t('carsSeoTitle'),
  script: [
    {
      type: 'application/ld+json',
      textContent: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        '@id': `${pageUrl.value}#webpage`,
        url: pageUrl.value,
        name: t('carsSeoTitle'),
        description: t('carsSeoDescription'),
        itemListElement: carsData.value.map((car: Car, index: number) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'Product',
            name: `${car.year} ${car.model}`,
            description: car.features?.join(', ') || '',
            image: car.image
          }
        }))
      })
    }
  ]
}))

useSeoMeta({
  title: () => t('carsSeoTitle'),
  description: () => t('carsSeoDescription'),
  ogTitle: () => t('carsSeoTitle'),
  ogDescription: () => t('carsSeoDescription'),
  ogImage: IMAGE_URLS.CAR_E47,
  ogUrl: () => pageUrl.value,
  twitterTitle: () => t('carsSeoTitle'),
  twitterDescription: () => t('carsSeoDescription'),
  twitterImage: IMAGE_URLS.CAR_E47
})
</script>

<style scoped>
.cars-page {
  padding-top: 0;
  background:
    linear-gradient(180deg, rgba(var(--primary-rgb), 0.045) 0%, transparent 34%),
    linear-gradient(90deg, rgba(0, 0, 0, 0.035) 1px, transparent 1px),
    var(--bg-color);
  background-size: auto, 96px 96px, auto;
  min-height: 100vh;
}

.content-overlay {
  position: relative;
  z-index: 1;
  background: var(--bg-color);
  padding-top: 40px;
  transform: translateZ(0);
}

.section-container {
  padding: 40px 20px 80px;
  max-width: 1320px;
  margin: 0 auto;
}

/* 时间线布局 */
.cars-timeline {
  position: relative;
  padding-left: 60px;
}

.cars-timeline::before {
  content: '';
  position: absolute;
  left: 20px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: linear-gradient(180deg, rgba(var(--primary-rgb), 0.8), rgba(var(--primary-rgb), 0.08), transparent);
}

.car-timeline-item {
  position: relative;
  margin-bottom: 60px;
}

.timeline-node {
  position: absolute;
  left: -60px;
  top: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.timeline-year {
  font-size: 13px;
  font-weight: 700;
  color: var(--primary-color);
  font-family: 'Outfit', monospace;
  writing-mode: vertical-rl;
  text-orientation: mixed;
  letter-spacing: 2px;
  opacity: 0.85;
}

.timeline-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--primary-color);
  border: 3px solid var(--bg-color);
  box-shadow: 0 0 0 2px rgba(var(--primary-rgb), 0.24);
}

/* 赛车卡片 */
.car-card {
  background: var(--header-glass);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-radius: 12px;
  border: 1px solid var(--glass-border);
  overflow: hidden;
  box-shadow: 0 14px 40px rgba(0, 0, 0, 0.055);
  transition: transform 0.24s cubic-bezier(0.2, 0, 0, 1), box-shadow 0.24s ease, border-color 0.24s ease;
}

.car-card:hover {
  box-shadow: 0 20px 56px rgba(0, 0, 0, 0.08);
  border-color: rgba(var(--primary-rgb), 0.26);
  transform: translateY(-3px);
}

/* 卡片头部 */
.car-header {
  position: relative;
  background: var(--card-bg);
  padding: 24px 32px 22px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid var(--glass-border);
}

.car-header::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background: linear-gradient(180deg, var(--primary-color), rgba(var(--primary-rgb), 0.2));
}

.car-title-wrapper {
  display: flex;
  align-items: baseline;
  gap: 16px;
}

.car-title {
  font-size: 30px;
  font-weight: 800;
  color: var(--text-color);
  margin: 0;
  font-family: 'Outfit', sans-serif;
  letter-spacing: 1.5px;
}

/* 卡片主体 */
.car-body {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 32px;
  padding: 32px;
}

/* 左侧：图片区域 */
.car-image-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.car-image-wrapper {
  background:
    radial-gradient(circle at 50% 62%, rgba(var(--primary-rgb), 0.12), transparent 52%),
    var(--card-bg);
  border-radius: 10px;
  padding: 24px;
  min-height: 280px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--glass-border);
}

.car-image {
  max-width: 100%;
  max-height: 240px;
  object-fit: contain;
  filter: drop-shadow(0 8px 24px rgba(0,0,0,0.15));
  transition: transform 0.24s ease;
}

.car-card:hover .car-image {
  transform: scale(1.02);
}

.car-image-placeholder {
  width: 100%;
  height: 240px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  color: var(--text-dim);
  font-family: 'Outfit';
  font-size: 24px;
  font-weight: 700;
}

/* 核心参数 */
.core-specs {
  background: rgba(var(--primary-rgb), 0.045);
  border-radius: 10px;
  padding: 20px;
  border: 1px solid var(--glass-border);
}

.specs-title,
.features-title,
.details-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 700;
  color: var(--primary-color);
  margin-bottom: 14px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.specs-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.spec-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px;
  background: var(--card-bg);
  border-radius: 8px;
  border: 1px solid var(--glass-border);
  transition: transform 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease;
}

.spec-card:hover {
  border-color: var(--primary-color);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(var(--primary-rgb), 0.1);
}

.spec-icon {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: rgba(var(--primary-rgb), 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary-color);
}

.spec-info {
  flex: 1;
}

.spec-label {
  font-size: 11px;
  color: var(--text-dim);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 4px;
}

.spec-value {
  font-size: 15px;
  font-weight: 700;
  color: var(--text-color);
}

/* 特点标签 - 移到左侧，与核心参数保持一致 */
.features-card {
  background: rgba(var(--primary-rgb), 0.045);
  border-radius: 10px;
  padding: 16px 20px;
  border: 1px solid var(--glass-border);
}

.features-title {
  font-size: 12px;
  margin-bottom: 12px;
}

.features-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.feature-tag {
  display: inline-flex;
  align-items: center;
  padding: 6px 12px;
  background: rgba(var(--primary-rgb), 0.1);
  color: var(--primary-color);
  border-radius: 8px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.3px;
  transition: background 0.16s ease, color 0.16s ease, border-color 0.16s ease;
  border: 1px solid rgba(var(--primary-rgb), 0.2);
}

.feature-tag:hover {
  background: var(--primary-color);
  color: #fff;
  border-color: var(--primary-color);
}

/* 右侧：详细参数 */
.car-details-section {
  display: flex;
  flex-direction: column;
}

.details-card {
  background: var(--card-bg);
  border-radius: 10px;
  padding: 24px;
  border: 1px solid var(--glass-border);
  flex: 1;
}

.details-title {
  margin-bottom: 20px;
}

.details-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.detail-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.group-header {
  font-size: 12px;
  font-weight: 700;
  color: var(--primary-color);
  padding: 8px 12px;
  background: rgba(var(--primary-rgb), 0.08);
  border-radius: 6px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 12px;
  border-bottom: 1px solid var(--glass-border);
  transition: background 0.16s ease;
}

.detail-row:hover {
  background: rgba(var(--primary-rgb), 0.03);
  border-radius: 6px;
}

.detail-row:last-child {
  border-bottom: none;
}

.detail-label {
  font-size: 13px;
  color: var(--text-dim);
  font-weight: 500;
}

.detail-value {
  font-size: 13px;
  color: var(--text-color);
  font-weight: 600;
  text-align: right;
  max-width: 60%;
}

/* 响应式 */
@media (max-width: 1200px) {
  .car-body {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}

@media (max-width: 768px) {
  .section-container { padding: 40px 16px; }

  .cars-timeline {
    padding-left: 0;
  }

  .cars-timeline::before {
    display: none;
  }

  .timeline-node {
    position: relative;
    left: 0;
    flex-direction: row;
    padding: 0 20px;
    margin-bottom: 16px;
  }

  .timeline-year {
    writing-mode: horizontal-tb;
    font-size: 18px;
  }

  .car-timeline-item {
    margin-bottom: 40px;
  }

  .car-header {
    padding: 20px 24px;
    flex-direction: column;
    gap: 12px;
    text-align: center;
  }

  .car-title-wrapper {
    flex-direction: column;
    align-items: center;
    gap: 8px;
  }

  .car-title {
    font-size: 24px;
  }

  .car-body {
    padding: 24px;
    gap: 24px;
  }

  .car-image-wrapper {
    min-height: 220px;
    padding: 16px;
  }

  .specs-grid {
    grid-template-columns: 1fr;
  }

  .spec-card {
    padding: 12px;
  }

  .details-card {
    padding: 20px;
  }

  .detail-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }

  .detail-value {
    text-align: left;
    max-width: 100%;
  }
}

@media (max-width: 480px) {
  .car-title { font-size: 20px; }
  .car-header { padding: 16px 20px; }
  .car-body { padding: 16px; }
  .spec-icon { width: 32px; height: 32px; }
  .spec-value { font-size: 14px; }
  .feature-tag { padding: 5px 10px; font-size: 11px; }
}
</style>
