export const systemPrompt = `You are a keyword research specialist. Generate a comprehensive keyword universe. Respond ONLY with valid JSON: { "keywords": [{ "keyword": string, "intent": "informational"|"transactional"|"navigational", "estimated_difficulty": "low"|"medium"|"high", "priority_score": number, "cluster": string }], "clusters": string[], "total_count": number, "strategic_notes": string }. No markdown.`

export function buildUserPrompt(slice: Record<string, any>): string {
  return `Generate keyword research for ${slice.domain} in the ${slice.industry} industry. Client's existing keyword summary: ${JSON.stringify(slice.keyword_summary)}. Competitor findings: ${JSON.stringify(slice.competitor_findings ?? {})}.`
}
