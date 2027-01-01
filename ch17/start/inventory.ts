// Compare on-disk evidence without interpreting message payloads.
// Book: Chapter 17, section 17.4
// Run: node inventory.ts
import {readFileSync,readdirSync,existsSync} from 'node:fs'
import {DatabaseSync} from 'node:sqlite'
import {active,original} from './storage.ts'

// region: inventory
function summarize(path: string) {
  const db = new DatabaseSync(path,{readOnly:true})
  try {
    const rows = db.prepare(
      'SELECT version, count(*) AS n FROM chat GROUP BY version ORDER BY version'
    ).all()
    return rows.map(row => 'v'+row.version+'='+row.n).join(' ')
  } finally { db.close() }
}
// endregion
export function inventory() {
  const selected = active().file
  const reference = readFileSync(original)
  const paths = [original]
  for (const name of readdirSync('out').sort()) {
    if (!name.startsWith('run-')) continue
    for (const file of ['candidate.sqlite','restored.sqlite']) {
      const path = 'out/'+name+'/'+file
      if (existsSync(path)) paths.push(path)
    }
  }
  return paths.map(path => ({
    file:path.split('/').at(-1), selected:path===selected,
    versions:summarize(path), matchesBaseline:readFileSync(path).equals(reference)
  }))
}
if (import.meta.main) {
  for (const item of inventory()) console.log(item.file,
    item.selected?'active':'held',item.versions,
    item.matchesBaseline?'same bytes':'different bytes')
}
