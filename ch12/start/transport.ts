// Observe the reader and producer sides of an SDK stream.
// Book: Chapter 12, section 12.1
// Run: node recovery.ts stop
import { createUIMessageStream } from 'ai'
import { parts } from './store.ts'
export async function delivery(endEarly:boolean) {
  let release!:()=>void
  const gate=new Promise<void>(resolve=>{ release=resolve })
  let done!:()=>void
  const producer=new Promise<void>(resolve=>{done=resolve})
  // region: stream
  const stream=createUIMessageStream({
    execute:async ({writer})=>{
      writer.write({type:'text-start',id:'p1'})
      await gate
      for (const delta of parts)
        writer.write({type:'text-delta',id:'p1',delta})
      writer.write({type:'text-end',id:'p1'})
      done()
    }
  })
  const reader=stream.getReader()
  const first=await reader.read()
  if (endEarly) await reader.cancel()
  release()
  await producer
  // endregion
  let received=first.done ? 0 : 1
  while (!(await reader.read()).done) received++
  return {received,producer:'finished'}
}
