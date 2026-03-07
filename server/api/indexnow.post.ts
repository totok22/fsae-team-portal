type IndexNowBody = {
  urls?: string[]
  urlList?: string[]
  routes?: string[]
}

function normalizeUrl(input: string, origin: string): string | null {
  const value = (input || '').trim()
  if (!value) return null

  if (value.startsWith('/')) {
    return new URL(value, origin).toString()
  }

  try {
    return new URL(value).toString()
  } catch {
    return null
  }
}

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const query = getQuery(event)
  const body = (await readBody(event).catch(() => ({}))) as IndexNowBody

  const requiredSecret = String(config.indexnowSyncSecret || '')
  if (requiredSecret) {
    const providedSecret = String(query.secret || '')
    if (!providedSecret || providedSecret !== requiredSecret) {
      throw createError({
        statusCode: 401,
        statusMessage: 'Unauthorized: invalid IndexNow sync secret'
      })
    }
  }

  const key = String(config.indexnowKey || '').trim()
  if (!key) {
    throw createError({
      statusCode: 500,
      statusMessage: 'IndexNow key is missing in runtime config'
    })
  }

  const siteUrl = String(config.public.siteUrl || 'https://bitfsae.xin').replace(/\/+$/g, '')
  const site = new URL(siteUrl)

  const incoming = [...(body.urls || []), ...(body.urlList || []), ...(body.routes || [])]
  const unique = Array.from(new Set(incoming.map(s => String(s).trim()).filter(Boolean)))

  if (!unique.length) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Request body requires urls (or urlList/routes) with at least one URL'
    })
  }

  const normalized = unique
    .map(item => normalizeUrl(item, site.origin))
    .filter((u): u is string => !!u)
    .map(u => new URL(u))
    .filter(u => u.hostname === site.hostname)
    .map(u => u.toString())

  const urlList = Array.from(new Set(normalized))
  if (!urlList.length) {
    throw createError({
      statusCode: 400,
      statusMessage: 'No valid URLs to submit (must match site host)'
    })
  }

  const payload = {
    host: site.hostname,
    key,
    keyLocation: `${site.origin}/${key}.txt`,
    urlList
  }

  const endpoints = ['https://api.indexnow.org/indexnow', 'https://www.bing.com/indexnow']
  let lastResponseText = ''
  let lastStatus = 0
  let lastEndpoint = endpoints[0]

  for (const endpoint of endpoints) {
    lastEndpoint = endpoint
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload)
    })
    lastStatus = response.status
    lastResponseText = await response.text()

    if (response.ok) {
      return {
        success: true,
        submitted: urlList.length,
        endpoint,
        status: response.status,
        response: lastResponseText || null
      }
    }

    if (response.status !== 429) {
      break
    }
  }

  const passthroughStatus = [400, 403, 422, 429].includes(lastStatus) ? lastStatus : 502
  throw createError({
    statusCode: passthroughStatus,
    statusMessage: `IndexNow submission failed (status: ${lastStatus}, endpoint: ${lastEndpoint})`,
    data: {
      endpoint: lastEndpoint,
      upstreamStatus: lastStatus,
      response: lastResponseText || null,
      urlCount: urlList.length
    }
  })
})
