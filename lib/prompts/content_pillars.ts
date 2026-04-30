export const systemPrompt = `You are a content strategist. Generate a full content pillar hierarchy. Respond ONLY with valid JSON: { "pillars": [{ "name": string, "description": string, "target_cluster": string, "buckets": [{ "name": string, "topics": [{ "title": string, "intent": string, "target_keyword": string }] }] }] }. No markdown.`

export function buildUserPrompt(slice: Record<string, any>): string {
  return `Generate content pillars for the project. EEAT plan: ${JSON.stringify(slice.eeat_plan)}. Keyword clusters: ${JSON.stringify(slice.keyword_findings?.clusters ?? [])}. Brand direction: ${slice.brand_direction}.`
}
