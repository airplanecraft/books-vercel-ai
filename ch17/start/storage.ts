// Keep the original database and each rehearsal candidate separate.
// Book: Chapter 17, section 17.2
// Run: node upgrade.ts seed
import { DatabaseSync } from 'node:sqlite'
import { mkdirSync, mkdtempSync, existsSync, readFileSync,
  writeFileSync, renameSync, copyFileSync, constants } from 'node:fs'
import { posix } from 'node:path'
import { current } from './case.ts'
import { inspect, type Release } from './messages.ts'

export const original = 'out/original.sqlite'
const pointer = 'out/active.json'
export type Target = {file: string, release: Release, paused: boolean}
export function select(target: Target) {
  writeFileSync(pointer + '.tmp', JSON.stringify(target))
  renameSync(pointer + '.tmp', pointer)
}
export function active(): Target {
  const t = JSON.parse(readFileSync(pointer, 'utf8'))
  if (!['old','new'].includes(t.release) || typeof t.paused !== 'boolean' ||
    !/^out\/(original\.sqlite|run-[\w-]+\/(candidate|restored)\.sqlite)$/.test(t.file)) {
    throw Error('Invalid local target')
  }
  return t
}
export async function seed() {
  const id = current().orderId
  if (!['O-101','O-102'].includes(id)) throw Error('No first-session order in fixture')
  mkdirSync('out', {recursive: true})
  if (existsSync(pointer)) throw Error('Seed exists. Use npm run fresh.')
  copyFileSync('fixtures/v1.sqlite',original,constants.COPYFILE_EXCL)
  const db = new DatabaseSync(original)
  try {
    db.prepare("UPDATE chat SET body = ? WHERE id = 'm1' AND version = 1")
      .run(JSON.stringify({text: 'Where is my receipt for ' + id + '?'}))
  } finally { db.close() }
  await inspect(original,'old')
  select({file: original, release:'old', paused:true})
}
export function copyOriginal(name: string) {
  const dir = mkdtempSync('out/run-')
  const file = posix.join(dir.replaceAll('\\','/'),name)
  copyFileSync(original,file,constants.COPYFILE_EXCL)
  return file
}
// region: decision
export function replayOldDecision(file: string) {
  const db = new DatabaseSync(file)
  try {
    const result = db.prepare(
      "INSERT INTO registrations SELECT 'REG-17' FROM decisions " +
      "WHERE id = ? AND revision = ?"
    ).run('D-17',2)
    return Number(result.changes)
  } finally { db.close() }
}
// endregion
