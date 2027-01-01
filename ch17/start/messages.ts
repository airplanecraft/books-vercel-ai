// Interpret stored message envelopes for a selected application release.
// Book: Chapter 17, section 17.3
// Run: node upgrade.ts inspect
import { validateUIMessages, convertToModelMessages, type UIMessage } from 'ai'
import { DatabaseSync } from 'node:sqlite'

export type Release = 'old' | 'new'
export type Row = {id: string, version: number, body: string}

// region: decode
export async function decode(row: Row, release: Release) {
  const body = JSON.parse(row.body)
  let message: UIMessage
  if (row.version === 1 && typeof body.text === 'string') {
    message = {id: row.id, role: 'user',
      parts: [{type: 'text', text: body.text}]}
  } else if (row.version === 2 && release === 'new') {
    message = body
    if (message.id !== row.id) throw Error('message ID mismatch')
  } else {
    throw Error(release + ' reader refused v' + row.version)
  }
  const messages = await validateUIMessages({messages: [message]})
  return (await convertToModelMessages(messages))[0]
}
// endregion

export async function inspect(file: string, release: Release) {
  const db = new DatabaseSync(file, {readOnly: true})
  try {
    const rows = db.prepare('SELECT * FROM chat ORDER BY id').all()
    const transcript = []
    for (const row of rows) {
      const message = await decode(row as Row, release)
      transcript.push({id: row.id, version: row.version, message})
    }
    const decision = db.prepare('SELECT * FROM decisions').get()
    const count = db.prepare('SELECT count(*) AS n FROM registrations').get()!.n
    return {transcript, decision, registrations: count}
  } finally { db.close() }
}
