// Check present ownership before reading any saved parts.
// Book: Chapter 11, section 11.4
// Run: node example.ts access
import { DatabaseSync } from 'node:sqlite'
import { normalize, displayMessage } from './history.ts'
import { path } from './store.ts'

// region: permission
export async function read(
  order: string, id: string, principal: string, file = path
) {
  const db = new DatabaseSync(file, {readOnly:true})
  try {
    const row = db.prepare(`SELECT h.payload, r.revision AS live,
      o.policy, h.saved, r.updated
      FROM orders o JOIN history h ON h.orderId = o.id
      JOIN requests r ON r.orderId = o.id AND r.id = 'R-17'
      WHERE o.id = ? AND o.owner = ? AND h.id = ?`).get(order, principal, id)
    if (!row) return {status:'No visible history'} as const
    let raw: unknown
    try { raw = JSON.parse(String(row.payload)) }
    catch { return {status:'Unsupported history'} as const }
    const data = normalize(raw)
    if (!data) return {status:'Unsupported history'} as const
    const message = await displayMessage(id, data)
    return {status:data.revision === row.live ? 'Current facts; review separately'
      : 'Changed; request fresh confirmation', policy:String(row.policy),
      savedAt:String(row.saved), liveAt:String(row.updated),
      live:Number(row.live), data, message} as const
  } finally { db.close() }
}
// endregion
