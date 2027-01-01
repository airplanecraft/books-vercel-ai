// Model an expiring stream buffer without an external service.
// Book: Chapter 12, section 12.4
// Run: node recovery.ts buffer
import {parts} from './store.ts'
// region: resume
export function resume(after:number, age:number, lifetime=30) {
  if (!Number.isSafeInteger(after) || after<0 || after>parts.length)
    throw Error('Unknown offset')
  if (age>=lifetime) return {kind:'expired' as const}
  return {kind:'suffix' as const,pieces:parts.slice(after)}
}
// endregion
