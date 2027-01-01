// Finish one complete local UI stream before committing the turn.
// Book: Chapter 10, section 10.2
// Run: node example.ts restart
import { createUIMessageStream, type UIMessage } from 'ai'
import type { DatabaseSync } from 'node:sqlite'
import { permitted, save } from './store.ts'
export async function finish(db: DatabaseSync, owner: string, thread: string) {
  if (!permitted(owner, thread)) throw Error('Unavailable')
  const question: UIMessage = {id:'q1',role:'user',parts:[
    {type:'text',text:'Prepare a refund request for ' + thread}
  ]}
  const stream = createUIMessageStream({
    originalMessages:[question],
    execute({writer}) {
      writer.write({type:'start',messageId:'a1'})
      writer.write({type:'text-start',id:'part1'})
      writer.write({type:'text-delta',id:'part1',delta:'R-17 awaits a decision.'})
      writer.write({type:'text-end',id:'part1'})
      writer.write({type:'finish',finishReason:'stop'})
    },
    // region: finish
    onFinish({messages,isAborted,isCancelled,outcome,finishReason}) {
      if (isAborted || isCancelled || outcome.status === "failed") return
      if (finishReason !== 'stop') return
      save(db,owner,thread,messages)
    }
    // endregion
  })
  const reader = stream.getReader()
  while (true) {
    const {done,value:chunk} = await reader.read()
    if (done) break
    if (chunk.type === 'error') throw Error('Turn could not finish')
  }
}
