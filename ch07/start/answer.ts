// Check a proposed quotation against the allowed excerpts.
// Book: Chapter 7, section 7.2
// Run: node example.ts O-101 2027-04-01 stale
import { generateText } from 'ai'
import { z } from 'zod'
import { fixed } from './offline.ts'
import type { Clause } from './retrieve.ts'
const proposal = z.strictObject({id:z.string(),quote:z.string()})
// region: verify
export function verify(raw:string, hits:Clause[]) {
  const parsed = proposal.safeParse(JSON.parse(raw))
  if (!parsed.success) throw Error('Unverified citation.')
  const source = hits.find(row => row.id === parsed.data.id)
  if (!source || source.text !== parsed.data.quote)
    throw Error('Unverified citation.')
  return source
}
// endregion
// region: ground
export async function answer(hits:Clause[], mode:string) {
  if (!hits.length) return null
  const candidate = hits[0]
  const model = fixed(JSON.stringify({
    id:mode === 'stale' ? 'T-10' : candidate.id, quote:candidate.text
  }))
  const result = await generateText({
    model, system:'Return one supplied ID and its exact quotation as JSON.',
    prompt:JSON.stringify({question:'Which record should I keep?', excerpts:hits})
  })
  return verify(result.text,hits)
}
// endregion
