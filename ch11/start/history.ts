// Normalize a saved refund part before building a display message.
// Book: Chapter 11, section 11.2
// Run: node example.ts versions
import { validateUIMessages, type UIMessage } from 'ai'
import { z } from 'zod'

// region: formats
const facts = {
  request: z.literal('R-17'), revision: z.int().positive(),
  amountCents: z.int().positive(),
}
const legacy = z.strictObject({
  ...facts, format: z.literal(1), reason: z.literal('Trip cancelled'),
})
export const card = z.strictObject({
  ...facts, format: z.literal(2), reasonCode: z.literal('TRIP_CANCELLED'),
})
// endregion
export type Card = z.infer<typeof card>
type RefundMessage = UIMessage<unknown, { refund: Card }>

// region: normalize
export function normalize(value: unknown): Card | undefined {
  const known = card.safeParse(value)
  if (known.success) return known.data
  const old = legacy.safeParse(value)
  if (!old.success) return
  const { request, revision, amountCents } = old.data
  return card.parse({ format: 2, request, revision, amountCents,
    reasonCode: 'TRIP_CANCELLED' })
}
// endregion
export async function displayMessage(id: string, data: Card) {
  const [message] = await validateUIMessages<RefundMessage>({
    messages: [{ id, role: 'assistant', parts: [{ type: 'data-refund', data }] }],
    dataSchemas: { refund: card },
  })
  return message
}
