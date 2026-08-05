<template>
  <div class="news-page">
    <VisualPageHero
      :image="IMAGE_URLS.HERO_0"
      :title="t('newsPageTitle')"
      :alt="t('newsPageTitle')"
      image-position="center 58%"
    >
      <div class="hero-controls">
        <div class="search-box">
          <Icon name="lucide:search" class="w-5 h-5 search-icon" />
          <input
            v-model="searchQuery"
            class="search-input"
            type="text"
            :placeholder="t('searchPlaceholder')"
          >
          <button v-if="searchQuery" class="clear-btn" @click="clearSearch">
            <Icon name="lucide:x" class="w-4 h-4" />
          </button>
        </div>

        <div class="filter-bar">
          <div class="filter-chips">
            <button
              v-for="cat in categories"
              :key="cat.value"
              :class="['filter-chip', { active: selectedCategory === cat.value }]"
              @click="selectedCategory = cat.value"
            >
              {{ cat.label }}
            </button>
          </div>
          <button v-if="hasActiveFilters" class="reset-btn" @click="clearAllFilters">
            <Icon name="lucide:rotate-ccw" class="w-3 h-3" />
            {{ t('clearAll') }}
          </button>
        </div>
      </div>
    </VisualPageHero>

    <div class="content-overlay">
      <section class="content-shell">
        <main class="main-list">
          <div v-if="status === 'pending'" class="state-box loading">
            <Icon name="lucide:loader-2" class="w-8 h-8 animate-spin" />
            <p>{{ t('loading') }}</p>
          </div>
          <div v-else-if="status === 'error'" class="state-box error">{{ t('newsLoadFailed') }}</div>
          <div v-else-if="filteredCount === 0" class="state-box empty">
            <Icon name="lucide:inbox" class="w-12 h-12" />
            <p>{{ t('noResults') }}</p>
            <button class="btn-text" @click="clearAllFilters">{{ t('clearFilterConditions') }}</button>
          </div>

          <div v-else class="articles-grid">
            <div
              v-for="(article, idx) in currentPageArticles"
              :key="article.path"
              class="card-reveal animate-on-scroll"
              :style="{ transitionDelay: `${idx * 50}ms` }"
            >
            <NuxtLink
              :to="article.path"
              class="article-card"
            >
              <div class="card-image-wrapper" v-if="article.image">
                <NuxtImg :src="article.image" :alt="article.title" format="webp" quality="80" loading="lazy" class="card-img" />
              </div>
              <div class="card-content">
                <div class="card-meta">
                  <span class="badge" :class="article.category || 'news'">{{ getCategoryLabel(article.category) }}</span>
                  <time>{{ formatDate(article.date) }}</time>
                </div>
                <h3 class="card-title">{{ article.title }}</h3>
                <p class="card-desc" v-if="article.description">{{ article.description }}</p>

                <div class="card-footer">
                  <div class="tags-list" v-if="article.tags && article.tags.length">
                    <span v-for="tag in article.tags.slice(0, 2)" :key="tag" class="mini-tag">#{{ tag }}</span>
                  </div>
                  <span class="read-more">{{ t('readArticle') }} <Icon name="lucide:arrow-right" class="w-3 h-3" /></span>
                </div>
              </div>
            </NuxtLink>
            </div>
          </div>

          <div class="pagination-info" v-if="totalItems > 0">
            <div class="pagination-controls">
              <span class="stats-text">
                {{ t('showingRangeTotal', {
                  start: (currentPage - 1) * itemsPerPage + 1,
                  end: Math.min(currentPage * itemsPerPage, totalItems),
                  total: totalItems
                }) }}
              </span>
              <div class="page-size-selector">
                <span class="selector-label">{{ t('perPage') }}</span>
                <div class="selector-options">
                  <button
                    v-for="size in pageSizeOptions"
                    :key="size"
                    :class="['size-btn', { active: itemsPerPage === size }]"
                    @click="itemsPerPage = size"
                  >
                    {{ size }}
                  </button>
                </div>
                <span class="selector-label">{{ t('itemsUnit') }}</span>
              </div>
            </div>
          </div>

          <div v-if="totalPages > 1" class="pagination">
            <button class="page-btn" :disabled="currentPage === 1" @click="goToPage(currentPage - 1)">
              <Icon name="lucide:chevron-left" class="w-4 h-4" />
            </button>

            <div class="page-numbers">
              <button
                v-for="page in displayedPages"
                :key="page"
                :class="['page-number', { active: currentPage === page, ellipsis: page === -1 }]"
                @click="page !== -1 && goToPage(page)"
                :disabled="page === -1"
              >
                {{ page === -1 ? '...' : page }}
              </button>
            </div>

            <button class="page-btn" :disabled="currentPage === totalPages" @click="goToPage(currentPage + 1)">
              <Icon name="lucide:chevron-right" class="w-4 h-4" />
            </button>
          </div>

          <div v-else-if="totalItems > 0" class="pagination-single">
            <span class="page-text">{{ t('totalItemsOnly', { total: totalItems }) }}</span>
          </div>
        </main>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { IMAGE_URLS } from '~/utils/data'
import type { NewsCategory } from '~/types/news'

type Category = 'all' | 'news' | 'event' | 'people' | 'other'

interface NewsArticle {
  id?: string
  title: string
  date?: string
  description?: string
  image?: string
  category?: NewsCategory
  source?: string
  tags?: string[]
  bodyText?: string
  path: string
  hidden?: boolean | string
}

const { t } = useI18n()
const route = useRoute()
const runtimeConfig = useRuntimeConfig()
const siteUrl = (runtimeConfig.public.siteUrl as string).replace(/\/+$/, '')
const pageUrl = computed(() => `${siteUrl}${route.path}`)

const normalizeDateText = (date?: string) => (date || '').replace(/\./g, '-').trim()

const searchQuery = ref('')
const selectedCategory = ref<Category>('all')
const currentPage = ref(1)
const itemsPerPage = ref(9)
const pageSizeOptions = [6, 9, 12, 24]
const isStudioPreview = ref(false)

const { initScrollAnimations } = useScrollAnimation()

const isHiddenNews = (value: unknown): boolean => {
  if (typeof value === 'boolean') return value
  if (typeof value === 'string') return ['true', '1', 'yes', 'on'].includes(value.toLowerCase())
  return false
}

const normalizePreviewPath = (path?: string) => {
  if (!path) return '/'
  const cleaned = path.replace(/\/+$/, '')
  return cleaned || '/'
}

const sortByDateDesc = (items: NewsArticle[]) =>
  [...items].sort((a, b) => {
    const bTs = Date.parse(b.date || '')
    const aTs = Date.parse(a.date || '')
    return (Number.isNaN(bTs) ? 0 : bTs) - (Number.isNaN(aTs) ? 0 : aTs)
  })

const applyClientFilters = (items: NewsArticle[]) => {
  let filtered = items.filter(item => !isHiddenNews(item.hidden))

  if (selectedCategory.value !== 'all') {
    filtered = filtered.filter(item => item.category === selectedCategory.value)
  }

  const search = searchQuery.value.trim().toLowerCase()
  if (search) {
    filtered = filtered.filter((item) => {
      const haystack = [
        item.title,
        item.description,
        item.source,
        ...(item.tags || [])
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()

      return haystack.includes(search)
    })
  }

  return sortByDateDesc(filtered)
}

const detectStudioPreview = () => {
  if (!import.meta.client) return false

  try {
    if (window.sessionStorage.getItem('previewToken')) return true
  } catch {
    // ignore storage access errors
  }

  return document.body.classList.contains('__preview_enabled')
    || document.body.classList.contains('__nuxt_preview')
}

watch(itemsPerPage, () => {
  currentPage.value = 1
})

onMounted(() => {
  isStudioPreview.value = detectStudioPreview()
  initScrollAnimations()
})

const { data: apiResponse, status } = await useAsyncData('news-list', async () => {
  if (isStudioPreview.value) {
    const allNews = await queryCollection('news')
      .order('date', 'DESC')
      .all() as NewsArticle[]

    const filteredNews = applyClientFilters(allNews)
    const page = currentPage.value
    const pageSize = itemsPerPage.value
    const start = (page - 1) * pageSize

    return {
      data: filteredNews.slice(start, start + pageSize).map(item => ({
        ...item,
        _path: normalizePreviewPath(item.path)
      })),
      total: filteredNews.length,
      page,
      pageSize
    }
  }

  const response = await $fetch('/api/news', {
    query: {
      page: currentPage.value,
      pageSize: itemsPerPage.value,
      category: selectedCategory.value !== 'all' ? selectedCategory.value : undefined,
      search: searchQuery.value.trim() || undefined
    }
  })
  return response
}, {
  watch: [currentPage, itemsPerPage, selectedCategory, searchQuery, isStudioPreview]
})

const allArticles = computed(() => {
  if (!apiResponse.value?.data) return []
  return apiResponse.value.data.map((item: any) => ({
    id: item.id,
    title: item.title,
    date: normalizeDateText(item.date),
    description: item.description,
    image: item.image,
    category: item.category,
    source: item.source,
    tags: item.tags || [],
    path: item._path || item.path
  })) as NewsArticle[]
})

const totalItems = computed(() => apiResponse.value?.total || 0)
const totalPages = computed(() => Math.max(1, Math.ceil(totalItems.value / itemsPerPage.value)))

const categories = computed<{ value: Category, label: string }[]>(() => [
  { value: 'all', label: t('filterAll') },
  { value: 'news', label: t('filterNews') },
  { value: 'event', label: t('filterEvent') },
  { value: 'people', label: t('filterPeople') },
  { value: 'other', label: t('filterOther') }
])

const categoryLabelMap = computed(() => ({
  news: t('filterNews'),
  event: t('filterEvent'),
  people: t('filterPeople'),
  other: t('filterOther')
}))

const getCategoryLabel = (category?: string) => {
  if (!category) return t('sectionNews')
  return categoryLabelMap.value[category as keyof typeof categoryLabelMap.value] || category
}

const currentPageArticles = allArticles
const filteredCount = totalItems

// 文章列表异步加载后重新初始化滚动动画
watch([currentPageArticles, status], async () => {
  if (status.value === 'success') {
    await nextTick()
    initScrollAnimations()
  }
})

const hasActiveFilters = computed(() => selectedCategory.value !== 'all' || !!searchQuery.value)

const clearSearch = () => {
  searchQuery.value = ''
}

const clearAllFilters = () => {
  searchQuery.value = ''
  selectedCategory.value = 'all'
}

const goToPage = (page: number) => {
  if (page < 1 || page > totalPages.value) return
  currentPage.value = page
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const displayedPages = computed(() => {
  const total = totalPages.value
  const current = currentPage.value
  const pages: number[] = []

  if (total <= 7) {
    for (let i = 1; i <= total; i++) {
      pages.push(i)
    }
  } else {
    if (current <= 4) {
      for (let i = 1; i <= 5; i++) {
        pages.push(i)
      }
      pages.push(-1)
      pages.push(total)
    } else if (current >= total - 3) {
      pages.push(1)
      pages.push(-1)
      for (let i = total - 4; i <= total; i++) {
        pages.push(i)
      }
    } else {
      pages.push(1)
      pages.push(-1)
      for (let i = current - 1; i <= current + 1; i++) {
        pages.push(i)
      }
      pages.push(-1)
      pages.push(total)
    }
  }

  return pages
})

const formatDate = (date?: string) => {
  if (!date) return ''
  const d = new Date(date)
  if (isNaN(d.getTime())) return date
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`
}

watch([searchQuery, selectedCategory], () => {
  currentPage.value = 1
})

useHead({
  title: () => t('newsPageTitle'),
  script: [
    {
      type: 'application/ld+json',
      textContent: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        '@id': `${pageUrl.value}#webpage`,
        url: pageUrl.value,
        name: t('newsPageTitle'),
        description: t('newsSeoDescription')
      })
    }
  ]
})

useSeoMeta({
  title: () => t('newsPageTitle'),
  description: () => t('newsSeoDescription'),
  ogTitle: () => t('newsPageTitle'),
  ogDescription: () => t('newsSeoDescription'),
  ogImage: IMAGE_URLS.NEWS_2026_01_12_1,
  ogUrl: () => pageUrl.value,
  twitterTitle: () => t('newsPageTitle'),
  twitterDescription: () => t('newsSeoDescription'),
  twitterImage: IMAGE_URLS.NEWS_2026_01_12_1
})
</script>

<style scoped>
.hero-controls {
  width: min(1100px, 100%);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.search-box {
  display: flex;
  align-items: center;
  gap: 10px;
  background: rgba(7, 12, 20, 0.18);
  border: 1px solid rgba(255, 255, 255, 0.24);
  border-radius: 12px;
  padding: 8px 16px;
  width: 100%;
  transition: background 0.1s ease, border-color 0.1s ease;
  box-shadow: none;
}

.search-box:focus-within {
  background: rgba(7, 12, 20, 0.26);
  border-color: rgba(255, 255, 255, 0.48);
}

.search-icon {
  color: rgba(255, 255, 255, 0.7);
  flex-shrink: 0;
}

.search-input {
  flex: 1;
  border: none;
  background: transparent;
  padding: 6px 0;
  font-size: 14px;
  color: #ffffff;
  outline: none;
}

.search-input::placeholder {
  color: rgba(255, 255, 255, 0.5);
}

.clear-btn {
  background: transparent;
  border: none;
  color: rgba(255, 255, 255, 0.6);
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;
  transition: color 0.2s ease;
}

.clear-btn:hover {
  color: rgba(255, 255, 255, 0.9);
}

.filter-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  width: 100%;
}

.filter-chips {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.filter-chip {
  background: rgba(7, 12, 20, 0.16);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: rgba(255, 255, 255, 0.85);
  padding: 6px 14px;
  border-radius: 18px;
  font-size: 12px;
  cursor: pointer;
  transition: background 0.14s ease, border-color 0.14s ease, color 0.14s ease, transform 0.14s ease;
  display: flex;
  align-items: center;
  gap: 6px;
}

.filter-chip:hover {
  background: rgba(7, 12, 20, 0.28);
  border-color: rgba(255, 255, 255, 0.35);
  color: #ffffff;
  transform: translateY(-1px);
}

.filter-chip.active {
  background: rgba(255, 255, 255, 0.9);
  border-color: rgba(255, 255, 255, 0.95);
  color: var(--primary-color);
  font-weight: 600;
}

.reset-btn {
  background: rgba(7, 12, 20, 0.16);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: rgba(255, 255, 255, 0.75);
  font-size: 13px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 11px;
  border-radius: 18px;
  transition: background 0.14s ease, color 0.14s ease, transform 0.14s ease;
}

.reset-btn:hover {
  background: rgba(7, 12, 20, 0.28);
  color: #ffffff;
  transform: translateY(-1px);
}

/* === Content Overlay === */
.content-overlay {
  position: relative;
  z-index: 1;
  background: var(--bg-color);
  padding-top: 32px;
  transform: translateZ(0);
}

.content-shell {
  min-height: 100vh;
  padding: 0 20px 60px;
  max-width: 1200px;
  margin: 0 auto;
}

/* === Article Grid === */
.articles-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 24px;
}

.card-reveal {
  display: flex;
  min-width: 0;
}

.article-card {
  display: flex;
  flex-direction: column;
  background: var(--card-bg);
  border: 1px solid var(--glass-border);
  border-radius: 16px;
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  transition: all 0.35s cubic-bezier(0.2, 0, 0, 1);
  height: 100%;
  width: 100%;
}

.article-card:hover {
  transform: translateY(-5px);
  border-color: rgba(var(--primary-rgb), 0.3);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.08);
}

.card-image-wrapper {
  aspect-ratio: 16/9;
  overflow: hidden;
  background: var(--bg-color);
}

.card-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.article-card:hover .card-img {
  transform: scale(1.05);
}

.card-content {
  padding: 20px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.card-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  font-size: 12px;
  color: var(--text-dim);
}

.badge {
  text-transform: uppercase;
  font-weight: 700;
  font-size: 10px;
  letter-spacing: 0.5px;
  padding: 4px 8px;
  border-radius: 6px;
  background: rgba(128, 128, 128, 0.1);
}

.badge.news { color: #3b82f6; background: rgba(59, 130, 246, 0.1); }
.badge.event { color: #10b981; background: rgba(16, 185, 129, 0.1); }
.badge.people { color: #f59e0b; background: rgba(245, 158, 11, 0.1); }
.badge.other { color: #8b5cf6; background: rgba(139, 92, 246, 0.1); }

.card-title {
  font-size: 18px;
  font-weight: 700;
  margin: 0 0 10px;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-desc {
  font-size: 14px;
  color: var(--text-dim);
  margin: 0 0 20px;
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  flex: 1;
}

.card-footer {
  margin-top: auto;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
}

.tags-list {
  display: flex;
  gap: 6px;
}

.mini-tag {
  font-size: 11px;
  color: var(--text-dim);
  background: var(--bg-color);
  padding: 2px 6px;
  border-radius: 4px;
}

.read-more {
  font-size: 13px;
  font-weight: 600;
  color: var(--primary-color);
  display: flex;
  align-items: center;
  gap: 4px;
}

/* === State Boxes === */
.state-box {
  padding: 60px 20px;
  text-align: center;
  background: var(--card-bg);
  border: 1px solid var(--glass-border);
  border-radius: 16px;
  color: var(--text-dim);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.btn-text {
  background: none;
  border: none;
  color: var(--primary-color);
  font-weight: 500;
  cursor: pointer;
  text-decoration: underline;
}

/* === Pagination Info === */
.pagination-info {
  margin-top: 40px;
  margin-bottom: 16px;
}

.pagination-controls {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
}

.stats-text {
  font-size: 14px;
  color: var(--text-dim);
}

.page-size-selector {
  display: flex;
  align-items: center;
  gap: 8px;
}

.selector-label {
  font-size: 13px;
  color: var(--text-dim);
}

.selector-options {
  display: flex;
  gap: 4px;
  background: var(--card-bg);
  border: 1px solid var(--glass-border);
  border-radius: 8px;
  padding: 3px;
}

.size-btn {
  min-width: 32px;
  height: 28px;
  border: none;
  background: transparent;
  color: var(--text-dim);
  font-size: 13px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-variant-numeric: tabular-nums;
}

.size-btn:hover:not(.active) {
  background: rgba(128, 128, 128, 0.1);
  color: var(--text-color);
}

.size-btn.active {
  background: var(--primary-color);
  color: white;
  font-weight: 600;
}

/* === Pagination === */
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-top: 20px;
  flex-wrap: wrap;
}

.pagination-single {
  text-align: center;
  margin-top: 40px;
}

.page-btn {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: var(--card-bg);
  border: 1px solid var(--glass-border);
  color: var(--text-color);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.page-btn:hover:not(:disabled) {
  background: rgba(var(--primary-rgb), 0.06);
  border-color: rgba(var(--primary-rgb), 0.2);
}

.page-btn:disabled {
  opacity: 0.4;
  cursor: default;
}

.page-numbers {
  display: flex;
  gap: 4px;
}

.page-number {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: transparent;
  border: none;
  color: var(--text-dim);
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.page-number:hover:not(.active):not(.ellipsis) {
  background: var(--card-bg);
  color: var(--text-color);
}

.page-number.active {
  background: var(--primary-color);
  color: white;
  font-weight: 600;
}

.page-number.ellipsis {
  pointer-events: none;
  color: var(--text-dim);
  opacity: 0.6;
}

@media (max-width: 768px) {
  .articles-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .filter-bar {
    justify-content: flex-start;
  }

  .filter-chips {
    width: 100%;
    flex-wrap: nowrap;
    overflow-x: auto;
    padding-bottom: 4px;
    justify-content: flex-start;
    scrollbar-width: none;
  }

  .filter-chips::-webkit-scrollbar {
    display: none;
  }
}

</style>
