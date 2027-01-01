// Reconcile fragments against the current message and part.
// Book: Chapter 12, section 12.3
// Run: node recovery.ts replay
export type Fragment = { message:string, part:string, seq:number, text:string }
export type Cursor = {message:string,part:string,items:string[]}
// region: merge
export function accept(cursor:Cursor, e:Fragment) {
  if (e.message!==cursor.message || e.part!==cursor.part) return 'foreign'
  if (!Number.isSafeInteger(e.seq) || e.seq<1) return 'invalid'
  if (e.seq<=cursor.items.length)
    return cursor.items[e.seq-1]===e.text ? 'duplicate' : 'conflict'
  if (e.seq!==cursor.items.length+1) return 'gap'
  cursor.items.push(e.text)
  return 'accepted'
}
// endregion
export function reconcile(cursor:Cursor, incoming:Fragment[],
  read:(seq:number)=>Fragment | undefined) {
  const decisions:string[]=[]
  for (const e of incoming) {
    let result=accept(cursor,e)
    if (result==='gap') {
      const next=cursor.items.length+1
      decisions.push('gap at '+next)
      for (let i=next;i<e.seq;i++) {
        const missing=read(i)
        if (!missing || missing.seq!==i || accept(cursor,missing)!=='accepted')
          throw Error('Cannot fill gap at '+i)
      }
      result=accept(cursor,e)
    }
    if (result==='conflict' || result==='invalid') throw Error(result)
    decisions.push(result+' '+e.seq)
  }
  return decisions
}
