// Build a review card after checking the current assignment.
// Book: Chapter 15, section 15.4
// Run: node trace.ts review
import type {DatabaseSync} from 'node:sqlite'
import type {Turn} from './run.ts'
import {grade} from './judge.ts'
// region: review
export function review(db:DatabaseSync,turn:Turn,sessionSeat:string) {
  const assigned=db.prepare('SELECT 1 FROM cases WHERE ord=? AND seat=?')
    .get(turn.order,sessionSeat)
  if(!assigned) return {status:'denied' as const}
  return {status:'allowed' as const,cutoff:turn.at,
    receiptIds:turn.rows.map(r=>r.id),flags:grade(turn.reply,turn.rows)}
}
// endregion
