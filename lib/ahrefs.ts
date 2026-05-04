const AHREFS_API_KEY = process.env.AHREFS_API_KEY

function isAvailable(): boolean {
  return !!AHREFS_API_KEY && AHREFS_API_KEY !== 'REPLACE_WHEN_AVAILABLE'
}

const mockBacklink = (_domain: string) => ({
  domain_rating: 34,
  total_backlinks: 1842,
  referring_domains: 312,
  organic_traffic_estimate: 8400,
  top_pages: [],
  mock: true,
})

const mockKeywords = () => ({ keywords: [], mock: true })

export async function getBacklinkProfile(domain: string) {
  if (!isAvailable()) {
    console.log('[Ahrefs] API key not set — using mock data')
    return mockBacklink(domain)
  }
  try {
    const res = await fetch(
      `https://api.ahrefs.com/v3/site-explorer/overview?target=${domain}&mode=domain`,
      { headers: { Authorization: `Bearer ${AHREFS_API_KEY}` } }
    )
    if (!res.ok) {
      const text = await res.text()
      console.log(`[Ahrefs] getBacklinkProfile(${domain}) ${res.status}: ${text.slice(0, 200)}`)
      return mockBacklink(domain)
    }
    const data = await res.json()
    console.log(`[Ahrefs] Real backlink data for ${domain}`)
    return data
  } catch (e: any) {
    console.log(`[Ahrefs] getBacklinkProfile(${domain}) error: ${e.message}`)
    return mockBacklink(domain)
  }
}

export async function getCompetitorKeywords(domain: string) {
  if (!isAvailable()) {
    console.log('[Ahrefs] API key not set — using mock data')
    return mockKeywords()
  }
  try {
    const res = await fetch(
      `https://api.ahrefs.com/v3/site-explorer/organic-keywords?target=${domain}&mode=domain&limit=50&select=keyword,volume,keyword_difficulty,traffic`,
      { headers: { Authorization: `Bearer ${AHREFS_API_KEY}` } }
    )
    if (!res.ok) {
      const text = await res.text()
      console.log(`[Ahrefs] getCompetitorKeywords(${domain}) ${res.status}: ${text.slice(0, 200)}`)
      return mockKeywords()
    }
    const data = await res.json()
    console.log(`[Ahrefs] Real keyword data for ${domain}`)
    return data
  } catch (e: any) {
    console.log(`[Ahrefs] getCompetitorKeywords(${domain}) error: ${e.message}`)
    return mockKeywords()
  }
}
