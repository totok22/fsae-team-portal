type TidocPlatform = 'windows' | 'macos'

type TidocManifest = {
  components?: {
    core?: {
      platforms?: Partial<Record<TidocPlatform, {
        url?: string
      }>>
    }
  }
}

const TIDOC_MANIFEST_URL = 'https://img.bitfsae.com/tidoc/manifest.json'
const TIDOC_DOWNLOAD_HOST = 'img.bitfsae.com'

function isTidocPlatform(value: string | undefined): value is TidocPlatform {
  return value === 'windows' || value === 'macos'
}

function isTrustedPackageUrl(value: string, platform: TidocPlatform): boolean {
  try {
    const url = new URL(value)
    const extension = platform === 'windows' ? 'exe' : 'dmg'
    const filename = `tidoc-core-${platform}-v\\d+\\.\\d+\\.\\d+\\.${extension}`
    const pathPattern = new RegExp(`^/tidoc/core/${platform}/${filename}$`)

    return url.protocol === 'https:'
      && url.hostname === TIDOC_DOWNLOAD_HOST
      && pathPattern.test(url.pathname)
  } catch {
    return false
  }
}

export default defineEventHandler(async (event) => {
  const platform = getRouterParam(event, 'platform')

  if (!isTidocPlatform(platform)) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Unsupported Tidoc platform.'
    })
  }

  let manifest: TidocManifest

  try {
    manifest = await $fetch<TidocManifest>(TIDOC_MANIFEST_URL, {
      headers: {
        accept: 'application/json',
        'cache-control': 'no-cache'
      },
      retry: 1,
      timeout: 8000
    })
  } catch {
    throw createError({
      statusCode: 502,
      statusMessage: 'Tidoc download information is temporarily unavailable.'
    })
  }

  const packageUrl = manifest.components?.core?.platforms?.[platform]?.url

  if (!packageUrl || !isTrustedPackageUrl(packageUrl, platform)) {
    throw createError({
      statusCode: 502,
      statusMessage: 'No valid Tidoc installer is available for this platform.'
    })
  }

  setHeader(event, 'Cache-Control', 'no-store, max-age=0')
  setHeader(event, 'X-Robots-Tag', 'noindex, nofollow, noarchive')

  return sendRedirect(event, packageUrl, 302)
})
