// Return a local chat response.
// Book: Chapter 2, section 2.4
// Run: node dev.mjs
export async function POST(request: Request,
  context: {params: Promise<{desk: string}>}): Promise<Response> {
  const {desk} = await context.params
  if (desk !== 'a' && desk !== 'b') return new Response(null,{status:404})
  const {model, messages} = await request.json()
  if (typeof model !== 'string' || !Array.isArray(messages)) {
    return new Response(null,{status:400})
  }
  const path = new URL(request.url).pathname
  console.log('received', path, model)
  return Response.json({
    model,
    choices: [{index:0, finish_reason:'stop',
      message:{role:'assistant',content:path+' / '+model}}]
  })
}
