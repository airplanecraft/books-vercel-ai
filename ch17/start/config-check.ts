// Try three local deployment selections in a disposable directory.
// Book: Chapter 17, section 17.2
// Run: node config-check.ts
import {mkdtempSync,mkdirSync,writeFileSync,rmSync} from 'node:fs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import {active} from './storage.ts'
const previous=process.cwd()
const dir=mkdtempSync(join(tmpdir(),'reader-settings-'))
try {
  process.chdir(dir)
  mkdirSync('out')
  // region: selection
  const baseline = {release:'old',file:'out/original.sqlite',paused:true}
  for (const target of [baseline,{...baseline,release:'preview'},
    {...baseline,file:'out/wrong.sqlite'}]) {
    writeFileSync('out/active.json',JSON.stringify(target))
    try {
      console.log(target.release,target.file,'accepted',active().release)
    } catch (error) {
      console.log(target.release,target.file,(error as Error).message)
    }
  }
  // endregion
} finally {process.chdir(previous);rmSync(dir,{recursive:true,force:true})}
