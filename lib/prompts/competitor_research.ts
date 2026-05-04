export const systemPrompt = `You are an expert SEO analyst. Research the given competitors using web search. For each competitor return structured data. Respond ONLY with valid JSON: { "competitors": [{ "url": string, "estimated_authority": string, "top_content_themes": string[], "keyword_positioning": string, "identified_weaknesses": string[], "content_gaps_vs_client": string[] }], "overall_opportunity_summary": string }. No markdown.`

export function buildUserPrompt(slice: Record<string, any>): string {
  const backlinkSection = slice.competitor_backlinks?.length
    ? ` Backlink authority data: ${JSON.stringify(slice.competitor_backlinks)}.`
    : ''
  return `Research these competitors for a client in the ${slice.industry} industry with domain ${slice.domain}. Direct competitors: ${(slice.direct_competitors ?? []).join(', ')}. SEO competitors: ${(slice.seo_competitors ?? []).join(', ')}. Target audience: ${JSON.stringify(slice.audience)}.${backlinkSection}`
}
