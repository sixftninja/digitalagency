export const systemPrompt = `You are a content strategist. Generate exactly 4 content pillars, each with exactly 3 buckets, each bucket with exactly 3 topics. Respond ONLY with valid JSON: { "pillars": [{ "name": string, "description": string, "target_cluster": string, "buckets": [{ "name": string, "topics": [{ "title": string, "intent": string, "target_keyword": string }] }] }] }. No markdown. No explanation. Strictly 4 pillars, 3 buckets each, 3 topics each.`

export function buildUserPrompt(slice: Record<string, any>): string {
  return `Generate content pillars for the project. Keyword clusters: ${JSON.stringify(slice.keyword_findings?.clusters ?? [])}. Brand direction: ${slice.brand_direction}.`
}
