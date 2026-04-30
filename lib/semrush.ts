const SEMRUSH_API_KEY = process.env.SEMRUSH_API_KEY

function isAvailable(): boolean {
  return !!SEMRUSH_API_KEY && SEMRUSH_API_KEY !== 'REPLACE_WHEN_AVAILABLE'
}

export async function getDomainOverview(domain: string) {
  if (!isAvailable()) {
    console.log('[SEMrush] API key not set — using mock data')
    return {
      organic_keywords: 842,
      organic_traffic: 7200,
      authority_score: 38,
      paid_keywords: 12,
      mock: true,
    }
  }
  const res = await fetch(`https://api.semrush.com/analytics/v1/?key=${SEMRUSH_API_KEY}&type=domain_ranks&domain=${domain}&database=us`)
  return res.text()
}

export async function getKeywordVolume(keywords: string[]) {
  if (!isAvailable()) {
    console.log('[SEMrush] API key not set — using mock data')
    return keywords.map(kw => ({
      keyword: kw,
      volume: Math.floor(Math.random() * 5000) + 100,
      difficulty: Math.floor(Math.random() * 100),
      mock: true,
    }))
  }
  const kwList = keywords.join(';')
  const res = await fetch(`https://api.semrush.com/analytics/v1/?key=${SEMRUSH_API_KEY}&type=phrase_these&phrase=${encodeURIComponent(kwList)}&database=us`)
  return res.text()
}
