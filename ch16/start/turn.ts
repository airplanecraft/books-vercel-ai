// Consume a fixed AI SDK turn around a real SQLite transaction.
// Book: Chapter 16, section 16.2
// Run: node example.ts after
import {streamText} from 'ai'
import {MockLanguageModelV4} from 'ai/test'
import type {DatabaseSync} from 'node:sqlite'
import {commit, snapshot, type Mode} from './store.ts'
function model(fail: boolean) {
  return new MockLanguageModelV4({
    doStream:async () => ({stream:new ReadableStream({start(c) {
      c.enqueue({type:'stream-start',warnings:[]})
      c.enqueue({type:'text-start',id:'receipt'})
      c.enqueue({type:'text-delta',id:'receipt',delta:'Checking'})
      if (fail) c.enqueue({type:'error',error:new Error('Fixture interrupted')})
      else {
        c.enqueue({type:'text-end',id:'receipt'})
        c.enqueue({type:'finish',finishReason:{unified:'stop',raw:'stop'},
          usage:{inputTokens:{total:undefined,noCache:undefined,cacheRead:undefined,cacheWrite:undefined},outputTokens:{total:undefined,text:undefined,reasoning:undefined}}})
      }
      c.close()
    }})})
  })
}
// region: boundary
export async function turn(db: DatabaseSync, mode: Mode, revision: number) {
  let changed = false
  if (mode === 'after') changed = commit(db,mode,revision)
  const reply = streamText({model:model(mode === 'before' || mode === 'after'),
    prompt:'Read the local registration status',maxRetries:0,onError:()=>{}})
  let draft = ''
  for await (const part of reply.fullStream) {
    if (part.type === 'text-delta') draft += part.text
    if (part.type === 'error') return {draft, delivery:'interrupted',changed,
      ...snapshot(db,mode)}
  }
  if (mode !== 'after') changed = commit(db,mode,revision)
  return {draft,delivery:'finished',changed,...snapshot(db,mode)}
}
// endregion
