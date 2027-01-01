// Send a draft as plain text.
// Book: Chapter 3, section 3.3
// Run: node dev.mjs --port 3503
import { streamText } from 'ai'
import { current } from '../../../case.ts'
import { scripted } from '../../../offline.ts'
import { pieces } from '../../../draft.ts'

type Outcome = 'pending' | 'ended' | 'interrupted'
const recent = new Map<string, Outcome>()

// region: lookup
export function GET(request: Request): Response {
  const id = new URL(request.url).searchParams.get('id')
  const outcome = recent.get(id ?? '') ?? 'unknown'
  return Response.json({outcome}, {
    headers: {'Cache-Control':'no-store'}
  })
}
// endregion

export function POST(request: Request): Response {
  const mode = new URL(request.url).searchParams.get('mode')
  const parts = mode === 'short' ? pieces.slice(0,2) : pieces
  const model = scripted(parts, 1600, mode === 'fault' ? 2 : -1)
  const prompt = 'What should I keep for ' + current().orderId + '?'
  console.log('request', mode, prompt)
  if (recent.size >= 32) {
    const oldest = recent.keys().next().value
    if (oldest) recent.delete(oldest)
  }
  // region: send
  const id = crypto.randomUUID()
  recent.set(id, 'pending')
  const result = streamText({
    model, prompt,
    abortSignal: request.signal,
    onError() {
      console.log('desk failed')
      if (recent.has(id)) recent.set(id, 'interrupted')
    },
    onFinish() {
      if (recent.get(id) === 'pending') {
        recent.set(id, 'ended')
      }
    }
  })
  return result.toTextStreamResponse({
    headers: {'X-Draft-Id':id}
  })
  // endregion
}
