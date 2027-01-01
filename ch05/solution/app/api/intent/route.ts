// Return only the review notice.
// Book: Chapter 5, section 5.4
// Run: node dev.mjs
import { assess, samples } from '../../../intent.ts'
import { current } from '../../../case.ts'

// region: route
export async function GET(request: Request): Promise<Response> {
  const name = new URL(request.url).searchParams.get('sample')
  if (!name || !Object.hasOwn(samples,name)) {
    return new Response('Unknown sample', {status:400})
  }
  const result = await assess(samples[name],current().orderId)
  console.log(name, result.kind ?? 'none', result.message)
  return Response.json({ message: result.message })
}
// endregion
