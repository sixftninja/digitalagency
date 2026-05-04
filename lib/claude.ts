import Anthropic from '@anthropic-ai/sdk'
import { trackLangfuse } from './langfuse'

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
  timeout: 300000,
})

const MAX_TOKENS: Record<string, number> = {
  execution_direction: 3000,
  competitor_research: 3000,
  website_audit: 2000,
  keyword_research: 6000,
  eeat_plan: 2000,
  content_pillars: 5000,
  content_draft: 8000,
  section12_evaluation: 2000,
  content_chat: 2000,
  default: 2000,
}

export async function callClaude(
  stepName: string,
  systemPrompt: string,
  userPrompt: string,
  projectId: string,
  useWebSearch: boolean = false
): Promise<Record<string, any>> {
  const start = Date.now()
  const maxTokens = MAX_TOKENS[stepName] ?? MAX_TOKENS.default

  const tools: any[] = useWebSearch ? [{
    type: 'web_search_20250305' as const,
    name: 'web_search' as const,
  }] : []

  const createParams: any = {
    model: 'claude-sonnet-4-5',
    max_tokens: maxTokens,
    system: systemPrompt,
    messages: [
      { role: 'user', content: userPrompt },
      { role: 'assistant', content: '{' }
    ],
  }
  if (tools.length > 0) createParams.tools = tools

  const response = await client.messages.create(createParams)

  const duration = Date.now() - start
  const inputTokens = response.usage.input_tokens
  const outputTokens = response.usage.output_tokens
  const cost = (inputTokens * 0.000003) + (outputTokens * 0.000015)

  let rawText = '{'
  for (const block of response.content) {
    if (block.type === 'text') {
      rawText += block.text
    }
  }

  await trackLangfuse({
    stepName,
    projectId,
    inputTokens,
    outputTokens,
    cost,
    duration,
    systemPrompt,
    userPrompt,
    rawOutput: rawText,
  }).catch(console.error)

  let parsed: Record<string, any>
  try {
    parsed = JSON.parse(rawText)
  } catch {
    const retry = await client.messages.create({
      model: 'claude-sonnet-4-5',
      max_tokens: maxTokens,
      system: 'You must respond with valid JSON only. No markdown. No explanation. Start your response with {',
      messages: [
        { role: 'user', content: `Your previous response was not valid JSON. Please respond with only valid JSON for this task:\n\n${userPrompt}` },
        { role: 'assistant', content: '{' }
      ],
    })
    const retryText = '{' + retry.content.filter((b: any) => b.type === 'text').map((b: any) => b.text).join('')
    parsed = JSON.parse(retryText)
  }

  return parsed
}
