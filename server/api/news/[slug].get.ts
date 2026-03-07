import { queryCollection } from '@nuxt/content/server'
import type { APIResponse } from '~/types/api'
import { getNewsArticleFromFile, getNewsIndex, normalizePath } from '../../utils/news-index'

function isHiddenNews(value: unknown): boolean {
  if (typeof value === 'boolean') return value
  if (typeof value === 'string') {
    return ['true', '1', 'yes', 'on'].includes(value.toLowerCase())
  }
  return false
}

export default defineEventHandler(async (event): Promise<APIResponse<any>> => {
  const slug = getRouterParam(event, 'slug')
  
  if (!slug) {
    return {
      data: null,
      error: 'Missing slug parameter'
    }
  }

  try {
    const path = normalizePath(`/news/${slug}`)

    let article: any = null
    try {
      article = await queryCollection(event, 'news').path(path).first()
    } catch (error) {
      console.warn('[news-detail] queryCollection failed, fallback to markdown file:', error)
    }

    if (!article) {
      try {
        const fileArticle = await getNewsArticleFromFile(slug)
        article = {
          ...fileArticle,
          _path: fileArticle.path
        }
      } catch {
        return {
          data: null,
          error: 'Article not found'
        }
      }
    }

    // hidden 文章可直链访问，但不参与前后篇导航，避免在可见文章中“串出”隐藏内容
    const all = await getNewsIndex(event)
    const visible = all.filter((item) => !item.hidden)

    const currentPath = normalizePath((article as any)?.path || (article as any)?._path || path)
    const currentHidden = isHiddenNews((article as any)?.hidden)
    const navigationPool = currentHidden ? [] : visible

    const idx = navigationPool.findIndex((item) => normalizePath(item.path) === currentPath)
    const prev = idx >= 0 && idx < navigationPool.length - 1 ? navigationPool[idx + 1] : null
    const next = idx > 0 ? navigationPool[idx - 1] : null

    return {
      data: {
        article,
        prev,
        next
      }
    }
  } catch (error) {
    console.error('Error fetching article:', error)
    return {
      data: null,
      error: error instanceof Error ? error.message : 'Unknown error'
    }
  }
})
