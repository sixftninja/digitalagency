export const systemPrompt = `You are an EEAT content strategist. Generate an Experience, Expertise, Authoritativeness, Trustworthiness content plan. Respond ONLY with valid JSON: { "experience_signals": string[], "expertise_signals": string[], "authority_signals": string[], "trust_signals": string[], "recommended_content_types": string[], "author_persona_recommendations": string[], "schema_markup_suggestions": string[] }. No markdown.`

export function buildUserPrompt(slice: Record<string, any>): string {
  return `Create EEAT plan for ${slice.domain} in ${slice.industry}. Brand direction: ${slice.brand_direction}. Top keyword clusters: ${JSON.stringify(slice.keyword_findings?.clusters ?? [])}.`
}
