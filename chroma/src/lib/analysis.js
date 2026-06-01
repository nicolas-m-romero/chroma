/**
 * Sends a captured image frame to the Claude API for color season analysis.
 * Returns structured JSON matching the Chroma analysis schema.
 */

const ANALYSIS_PROMPT = `You are an expert personal color analyst specialising in the 12-season system.

Analyse the person's visible features in this photo:
- Skin undertone (warm, cool, or neutral)
- Eye colour (describe precisely)
- Hair colour (describe precisely)  
- Contrast level between features (low, medium, or high)

Then determine their color season from exactly one of these 12 options:
True Spring, Light Spring, Bright Spring,
True Summer, Light Summer, Soft Summer,
True Autumn, Dark Autumn, Soft Autumn,
True Winter, Dark Winter, Bright Winter

Respond ONLY with a valid JSON object in this exact format (no markdown, no preamble):
{
  "skin_undertone": "warm" | "cool" | "neutral",
  "eye_color": "string describing eye color",
  "hair_color": "string describing hair color",
  "contrast_level": "low" | "medium" | "high",
  "season": "exact season name from the list above",
  "season_description": "2-3 sentence prose description of this person's coloring and what makes them this season",
  "palette": ["#hex1", "#hex2", "#hex3", "#hex4", "#hex5", "#hex6"],
  "keywords": ["keyword1", "keyword2", "keyword3", "keyword4"]
}

The palette should reflect the ideal colors FOR this person's season — not colors from their features.
If the image is unclear, make your best determination. Always return a valid season.`

export async function analyseColorSeason(imageDataUrl) {
  // Strip the data URL prefix to get raw base64
  const base64Data = imageDataUrl.replace(/^data:image\/(jpeg|png|webp);base64,/, '')
  const mediaType = imageDataUrl.startsWith('data:image/png') ? 'image/png' : 'image/jpeg'

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image',
              source: {
                type: 'base64',
                media_type: mediaType,
                data: base64Data,
              },
            },
            {
              type: 'text',
              text: ANALYSIS_PROMPT,
            },
          ],
        },
      ],
    }),
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new Error(error.error?.message || `API error ${response.status}`)
  }

  const data = await response.json()
  const text = data.content
    .filter((b) => b.type === 'text')
    .map((b) => b.text)
    .join('')

  // Strip any accidental markdown fences
  const clean = text.replace(/```json|```/gi, '').trim()

  try {
    return JSON.parse(clean)
  } catch {
    throw new Error('Could not parse analysis response. Please try again.')
  }
}
