export const systemPrompt = `You are an expert SEO content writer. Write a complete, well-structured piece of content. Respond ONLY with valid JSON: { "title": string, "meta_description": string, "h1": string, "word_count": number, "body": string, "internal_link_suggestions": string[], "image_alt_suggestions": string[], "keyword_density_notes": string }. The body field must contain the full article with proper HTML heading tags (h2, h3). No markdown outside the body field.`

export function buildUserPrompt(slice: Record<string, any>, topic: string, targetKeyword: string): string {
  return `Write a complete article for the topic: ${topic}. Target keyword: ${targetKeyword}. Domain: ${slice.domain}. Industry: ${slice.industry}. Brand direction: ${slice.brand_direction}.`
}
