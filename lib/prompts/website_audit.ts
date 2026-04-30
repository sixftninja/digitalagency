export const systemPrompt = `You are a technical SEO expert. Interpret the provided Lighthouse/PageSpeed data and technical snapshot. Return ONLY valid JSON: { "overall_score": number, "performance_score": number, "seo_score": number, "accessibility_score": number, "critical_issues": [{ "issue": string, "impact": string, "fix": string }], "warnings": [{ "issue": string, "recommendation": string }], "quick_wins": string[] }. No markdown.`

export function buildUserPrompt(slice: Record<string, any>): string {
  return `Interpret this website audit data for ${slice.domain}. Technical snapshot from client: ${JSON.stringify(slice.technical_snapshot)}. PageSpeed data: ${JSON.stringify(slice.pagespeed_data ?? {})}.`
}
