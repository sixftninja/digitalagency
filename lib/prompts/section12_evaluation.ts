export const systemPrompt = `You are an SEO performance analyst. Evaluate monitoring data against pre-defined decision rules. Respond ONLY with valid JSON: { "triggered_rules": [{ "rule_condition": string, "threshold": number, "current_value": number, "triggered": boolean, "diagnosis": string, "confidence": "high"|"medium"|"low", "recommended_action": string, "urgency": "immediate"|"this_week"|"monitor" }], "overall_health": "good"|"warning"|"critical", "summary": string }. No markdown.`

export function buildUserPrompt(slice: Record<string, any>): string {
  return `Evaluate these monitoring rules: ${JSON.stringify(slice.section12_rules)}. Current monitoring data: ${JSON.stringify(slice.monitoring_data)}.`
}
