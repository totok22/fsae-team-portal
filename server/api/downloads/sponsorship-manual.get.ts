import type { H3Event } from 'h3'
import { DOWNLOAD_URLS } from '~/utils/data'

type DownloadBucket = {
  count: number
  windowStart: number
  lastAccess: number
  blockedUntil: number
}

const WINDOW_MS = 60 * 60 * 1000
const MAX_REQUESTS_PER_WINDOW = 8
const MIN_INTERVAL_MS = 15 * 1000
const BLOCK_MS = 6 * 60 * 60 * 1000
const GC_AFTER_MS = 24 * 60 * 60 * 1000
const buckets = new Map<string, DownloadBucket>()

function getClientKey(event: H3Event): string {
  const ip = getRequestIP(event, { xForwardedFor: true }) || 'unknown'
  const ua = getHeader(event, 'user-agent') || 'unknown-ua'
  return `${ip}:${ua.slice(0, 64)}`
}

function isTrustedHost(input: string | undefined): boolean {
  if (!input) return true

  try {
    const url = new URL(input)
    const host = url.hostname.toLowerCase()
    return host === 'bitfsae.xin' || host === 'www.bitfsae.xin' || host === 'localhost' || host === '127.0.0.1'
  } catch {
    return false
  }
}

function cleanupBuckets(now: number): void {
  for (const [key, value] of buckets.entries()) {
    const inactive = now - Math.max(value.lastAccess, value.windowStart) > GC_AFTER_MS
    if (inactive) {
      buckets.delete(key)
    }
  }
}

export default defineEventHandler((event) => {
  const now = Date.now()
  cleanupBuckets(now)

  const origin = getHeader(event, 'origin')
  const referer = getHeader(event, 'referer')
  if (!isTrustedHost(origin) || !isTrustedHost(referer)) {
    throw createError({
      statusCode: 403,
      statusMessage: 'Forbidden'
    })
  }

  const key = getClientKey(event)
  const bucket = buckets.get(key) ?? {
    count: 0,
    windowStart: now,
    lastAccess: 0,
    blockedUntil: 0
  }

  if (bucket.blockedUntil > now) {
    const retryAfterSec = Math.ceil((bucket.blockedUntil - now) / 1000)
    setHeader(event, 'Retry-After', retryAfterSec)
    throw createError({
      statusCode: 429,
      statusMessage: 'Too many download attempts. Please try later.'
    })
  }

  if (now - bucket.windowStart >= WINDOW_MS) {
    bucket.windowStart = now
    bucket.count = 0
  }

  if (bucket.lastAccess && now - bucket.lastAccess < MIN_INTERVAL_MS) {
    const retryAfterSec = Math.ceil((MIN_INTERVAL_MS - (now - bucket.lastAccess)) / 1000)
    setHeader(event, 'Retry-After', Math.max(1, retryAfterSec))
    buckets.set(key, bucket)
    throw createError({
      statusCode: 429,
      statusMessage: 'Too frequent. Please wait before downloading again.'
    })
  }

  bucket.count += 1
  bucket.lastAccess = now

  if (bucket.count > MAX_REQUESTS_PER_WINDOW) {
    bucket.blockedUntil = now + BLOCK_MS
    buckets.set(key, bucket)
    setHeader(event, 'Retry-After', Math.ceil(BLOCK_MS / 1000))
    throw createError({
      statusCode: 429,
      statusMessage: 'Rate limit exceeded. Temporarily blocked.'
    })
  }

  buckets.set(key, bucket)

  setHeader(event, 'Cache-Control', 'no-store, max-age=0')
  setHeader(event, 'X-Robots-Tag', 'noindex, nofollow, noarchive')

  return sendRedirect(event, DOWNLOAD_URLS.SPONSORSHIP_MANUAL_2026, 302)
})
