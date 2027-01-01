// Decide a pending request and report the authoritative row.
// Book: Chapter 13, section 13.2
// Run: node example.ts stale
import type { DatabaseSync } from 'node:sqlite'
import { read } from './store.ts'
export type Choice = 'confirm' | 'decline'
// region: update
export function decide(db: DatabaseSync, owner: string, request: string,
                       revision: number, choice: Choice) {
  const suffix = request.slice(2)
  const result = db.prepare(`UPDATE requests SET state=?, decision=?,
    registration=? WHERE owner=? AND request=? AND revision=?
    AND state='pending'`).run(choice === 'confirm' ? 'confirmed' : 'declined',
      'D-'+suffix, choice === 'confirm' ? 'REG-'+suffix : null,
      owner,request,revision)
  const row = read(db,owner,request)
  return {changed:Number(result.changes), row:row ?? null}
}
// endregion
