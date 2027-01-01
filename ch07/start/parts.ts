// Describe the evidence carried by the interface.
// Book: Chapter 7, section 7.3
// Run: node example.ts
import type { UIMessage } from 'ai'
import type { Clause } from './retrieve.ts'
// region: contract
export type DeskMessage = UIMessage<unknown, {
  progress:{label:string}, source:Clause
}, {clauses:{input:{day:string},output:{count:number}}}>
// endregion
