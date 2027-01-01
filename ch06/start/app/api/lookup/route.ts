// Accept only an order number from the page.
// Book: Chapter 6, section 6.2
// Run: node dev.mjs --port 3506
import { inputSchema, read, session } from '../../../lookup.ts'
export async function POST(req: Request) {
  const body = await req.json().catch(() => null)
  const checked = inputSchema.safeParse(body)
  if (!checked.success) return Response.json({status:'invalid input'}, {status:400})
  const value = read(session(),checked.data.orderId,
    reason => console.info('lookup:',checked.data.orderId,reason))
  return Response.json(value)
}
