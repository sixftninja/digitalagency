export const systemPrompt = `You are a keyword research specialist. Generate exactly 25 high-priority keywords and up to 6 clusters. Respond ONLY with valid JSON: { "keywords": [{ "keyword": string, "intent": "informational"|"transactional"|"navigational", "estimated_difficulty": "low"|"medium"|"high", "priority_score": number, "cluster": string }], "clusters": string[], "total_count": number, "strategic_notes": string }. No markdown. No explanation. Limit keywords array to exactly 25 items.`

export function buildUserPrompt(slice: Record<string, any>): string {
  return `Generate keyword research for ${slice.domain} in the ${slice.industry} industry. Client's existing keyword summary: ${JSON.stringify(slice.keyword_summary)}. Competitor findings: ${JSON.stringify(slice.competitor_findings ?? {})}.`
}
