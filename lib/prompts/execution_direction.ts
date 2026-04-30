export const systemPrompt = `You are an expert SEO strategist. Given a client intake brief, generate a structured execution direction document. Respond ONLY with valid JSON matching this schema: { "strategic_summary": string, "competitive_positioning": string, "keyword_strategy": string, "content_plan_overview": string, "timeline_weeks": number, "success_metrics": string[], "risks": string[], "recommended_first_steps": string[] }. No markdown. No explanation.`

export function buildUserPrompt(slice: Record<string, any>): string {
  return `Build the execution direction from this intake data: ${JSON.stringify(slice)}`
}
