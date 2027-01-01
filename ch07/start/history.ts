// Validate a historical card and read the current source.
// Book: Chapter 7, section 7.3
// Run: node history.ts
import {tool,validateUIMessages} from 'ai'
import {z} from 'zod'
import {retrieve} from './retrieve.ts'
const dataSchemas = {
  source:z.strictObject({
    id:z.string(),product:z.enum(['Travel','Home','Auto']),
    edition:z.string(),from:z.iso.date(),until:z.iso.date(),text:z.string()
  })
}
const tools = {clauses:tool({
  inputSchema:z.strictObject({day:z.iso.date()}),
  outputSchema:z.strictObject({count:z.number().int().nonnegative()})
})}
// region: check
export async function followUp(messages:unknown, owner:string) {
  const checked = await validateUIMessages({messages,tools,dataSchemas})
  const old = checked.at(-1)?.parts.find(p=>p.type==='data-source')
  if (!old || old.type!=='data-source') throw Error('Missing source')
  const previous = dataSchemas.source.parse(old.data)
  const {hits} = retrieve('O-101','2027-04-01',owner)
  const match = hits.find(row=>row.id===previous.id)
  if (!match || match.text!==previous.text) return 'Check source again'
  return match.text
}
// endregion
export function saved(text:unknown,count:unknown=1) {
  const source = retrieve('O-101','2027-04-01','first').hits[0]
  return [{id:'m7',role:'assistant',parts:[
    {type:'tool-clauses',toolCallId:'q7',state:'output-available',
      input:{day:'2027-04-01'},output:{count}},
    {type:'data-source',data:{...source,text}}
  ]}]
}
if (import.meta.main) {
  const quote = 'Keep the carrier notice.'
  for (const messages of [saved(quote),saved(7),saved(quote,-1),saved('Pay now')]) {
    try { console.log(await followUp(messages,'first')) }
    catch { console.log('History rejected') }
  }
}
