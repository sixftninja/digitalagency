import { google } from 'googleapis'
import * as fs from 'fs'
import * as path from 'path'

function getAuth() {
  let key: any

  // Railway / production: full JSON stored as env var
  if (process.env.GOOGLE_SERVICE_ACCOUNT_JSON) {
    key = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_JSON)
  } else {
    // Local dev: read from file path
    const keyPath = process.env.GOOGLE_SERVICE_ACCOUNT_KEY_PATH
    if (!keyPath) throw new Error('Neither GOOGLE_SERVICE_ACCOUNT_JSON nor GOOGLE_SERVICE_ACCOUNT_KEY_PATH is set')
    const resolvedPath = path.resolve(process.cwd(), keyPath)
    key = JSON.parse(fs.readFileSync(resolvedPath, 'utf8'))
  }

  return new google.auth.JWT({
    email: key.client_email,
    key: key.private_key,
    scopes: ['https://www.googleapis.com/auth/webmasters.readonly'],
  })
}

function mockData(domain: string, startDate: string, endDate: string) {
  return {
    top_keywords: [
      { keyword: `${domain} hotels`, clicks: 450, impressions: 2100, position: 1.2 },
      { keyword: 'budget hotels lonavala', clicks: 120, impressions: 890, position: 4.5 },
      { keyword: 'hotels in goa direct booking', clicks: 85, impressions: 640, position: 6.1 },
    ],
    top_pages: [
      { page: `https://${domain}/`, clicks: 680 },
      { page: `https://${domain}/hotels/goa`, clicks: 210 },
    ],
    date_range: { start: startDate, end: endDate },
    mock: true,
  }
}

export async function getSearchConsoleData(domain: string, startDate: string, endDate: string) {
  try {
    const auth = getAuth()
    const searchconsole = google.searchconsole({ version: 'v1', auth })

    const siteUrl = `sc-domain:${domain}`
    await searchconsole.sites.get({ siteUrl })

    const res = await searchconsole.searchanalytics.query({
      siteUrl,
      requestBody: {
        startDate,
        endDate,
        dimensions: ['query', 'page'],
        rowLimit: 100,
      },
    })

    const rows = res.data.rows ?? []
    const keywordMap: Record<string, { clicks: number; impressions: number; position: number; count: number }> = {}
    const pageMap: Record<string, number> = {}

    for (const row of rows) {
      const [query, page] = row.keys ?? []
      const clicks = row.clicks ?? 0
      const impressions = row.impressions ?? 0
      const position = row.position ?? 0

      if (query) {
        if (!keywordMap[query]) keywordMap[query] = { clicks: 0, impressions: 0, position: 0, count: 0 }
        keywordMap[query].clicks += clicks
        keywordMap[query].impressions += impressions
        keywordMap[query].position += position
        keywordMap[query].count++
      }
      if (page) pageMap[page] = (pageMap[page] ?? 0) + clicks
    }

    const top_keywords = Object.entries(keywordMap)
      .map(([keyword, v]) => ({
        keyword,
        clicks: v.clicks,
        impressions: v.impressions,
        position: parseFloat((v.position / v.count).toFixed(1)),
      }))
      .sort((a, b) => b.clicks - a.clicks)
      .slice(0, 25)

    const top_pages = Object.entries(pageMap)
      .map(([page, clicks]) => ({ page, clicks }))
      .sort((a, b) => b.clicks - a.clicks)
      .slice(0, 10)

    console.log(`[GSC] Real data for ${domain}: ${top_keywords.length} keywords, ${top_pages.length} pages`)
    return { top_keywords, top_pages, date_range: { start: startDate, end: endDate } }
  } catch (e: any) {
    console.log(`[GSC] Falling back to mock data for ${domain}: ${e.message}`)
    return mockData(domain, startDate, endDate)
  }
}
