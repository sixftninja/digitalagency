import { Langfuse } from 'langfuse'

let langfuse: Langfuse | null = null

function getLangfuse(): Langfuse {
  if (!langfuse) {
    langfuse = new Langfuse({
      publicKey: process.env.LANGFUSE_PUBLIC_KEY ?? 'placeholder',
      secretKey: process.env.LANGFUSE_SECRET_KEY ?? 'placeholder',
      baseUrl: process.env.LANGFUSE_BASE_URL ?? 'http://localhost:3001',
    })
  }
  return langfuse
}

export async function trackLangfuse(params: {
  stepName: string
  projectId: string
  inputTokens: number
  outputTokens: number
  cost: number
  duration: number
  systemPrompt: string
  userPrompt: string
  rawOutput: string
}) {
  try {
    const lf = getLangfuse()
    lf.trace({
      name: params.stepName,
      metadata: {
        project_id: params.projectId,
        input_tokens: params.inputTokens,
        output_tokens: params.outputTokens,
        cost_usd: params.cost,
        duration_ms: params.duration,
      },
      input: { system: params.systemPrompt, user: params.userPrompt },
      output: params.rawOutput,
    })
    await lf.flushAsync()
  } catch (e) {
    console.error('[Langfuse] Failed to track:', e)
  }
}
