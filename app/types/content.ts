// Content 类型定义
import type { NewsBase } from './news'

interface BaseContent {
  id?: string
  path?: string
  _path?: string
  body?: Record<string, unknown>
}

export interface NewsContent extends BaseContent, NewsBase {}

export interface CarContent extends BaseContent {
  title: string
  year: string
  model: string
  image?: string
  category?: string
  specs?: Record<string, unknown>
  features?: string[]
  description?: string
}

export interface EventContent extends BaseContent {
  title: string
  date: string
  location?: string
  description?: string
  image?: string
  category?: string
  tags?: string[]
}

export interface SponsorContent extends BaseContent {
  title: string
  category?: string
  logo?: string
  website?: string
  description?: string
}
