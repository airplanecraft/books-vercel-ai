// Accept a short local conversation.
// Book: Chapter 4, section 4.3
// Run: node dev.mjs
import {validateUIMessages,convertToModelMessages,streamText} from 'ai'
import {fixed} from '../../../offline.ts'

export async function POST(request: Request): Promise<Response> {
  let messages
  let fail
  try {
    // region: validate
    const body = await request.json()
    const history = await validateUIMessages({
      messages: body.messages
    })
    if (history.length > 9 || history.length % 2 === 0)
      throw Error('Expected a final question')
    const seen = new Set<string>()
    const clean = history.map(({id, role, parts}, index) => {
      if (!id || id.length > 80 || seen.has(id))
        throw Error('Bad ID')
      seen.add(id)
      const user = index % 2 === 0
      if (role !== (user ? 'user' : 'assistant'))
        throw Error('Unexpected role')
      const items = parts.slice()
      if (!user && items[0]?.type === 'step-start')
        items.shift()
      const item = items[0]
      if (items.length !== 1 || item.type !== 'text' ||
          !item.text.trim() || item.text.length > 200)
        throw Error('Expected short text')
      const text = {type:'text' as const, text:item.text}
      return {id, role, parts:[text]}
    })
    // endregion
    // region: convert
    messages = await convertToModelMessages(clean)
    // endregion
    fail = body.fail === true
    console.log('questions', (clean.length + 1) / 2)
    console.log('UI fields', Object.keys(clean.at(-1)!))
    console.log('Core input', JSON.stringify(messages.at(-1),null,2))
  } catch {
    return new Response('Check the conversation', {status:400})
  }
  if (fail) return new Response('Practice failure', {status:503})
  // region: reply
  const result = streamText({model:fixed(), messages})
  return result.toUIMessageStreamResponse()
  // endregion
}
