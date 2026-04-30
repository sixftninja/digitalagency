const AHREFS_API_KEY = process.env.AHREFS_API_KEY

function isAvailable(): boolean {
  return !!AHREFS_API_KEY && AHREFS_API_KEY !== 'REPLACE_WHEN_AVAILABLE'
}

export async function getBacklinkProfile(domain: string) {
  if (!isAvailable()) {
    console.log('[Ahrefs] API key not set — using mock data')
    return {
      domain_rating: 34,
      total_backlinks: 1842,
      referring_domains: 312,
      organic_traffic_estimate: 8400,
      top_pages: [],
      mock: true,
    }
  }
  const res = await fetch(`https://api.ahrefs.com/v3/site-explorer/overview?target=${domain}&mode=domain`, {
    headers: { Authorization: `Bearer ${AHREFS_API_KEY}` }
  })
  return res.json()
}

export async function getCompetitorKeywords(domain: string) {
  if (!isAvailable()) {
    console.log('[Ahrefs] API key not set — using mock data')
    return { keywords: [], mock: true }
  }
  const res = await fetch(`https://api.ahrefs.com/v3/site-explorer/organic-keywords?target=${domain}&mode=domain&limit=50`, {
    headers: { Authorization: `Bearer ${AHREFS_API_KEY}` }
  })
  return res.json()
}
