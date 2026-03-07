// Shared News domain types

export type NewsCategory = 'news' | 'people' | 'event' | 'other'

export interface NewsBase {
  title: string
  date: string
  description?: string
  image?: string
  category?: NewsCategory
  source?: string
  tags?: string[]
  link?: string
}
