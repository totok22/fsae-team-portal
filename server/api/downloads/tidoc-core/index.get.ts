export default defineEventHandler((event) => {
  const platformHint = getHeader(event, 'sec-ch-ua-platform')?.toLowerCase() || ''
  const userAgent = getHeader(event, 'user-agent')?.toLowerCase() || ''
  const isMac = platformHint.includes('mac')
    || userAgent.includes('macintosh')
    || userAgent.includes('mac os x')
  const platform = isMac ? 'macos' : 'windows'

  setHeader(event, 'Cache-Control', 'no-store, max-age=0')
  setHeader(event, 'X-Robots-Tag', 'noindex, nofollow, noarchive')

  return sendRedirect(event, `/api/downloads/tidoc-core/${platform}`, 302)
})
