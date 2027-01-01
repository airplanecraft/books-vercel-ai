// Keep each practice copy separate.
// Book: Chapter 5, section 5.4
// Run: npm run fresh
import {cpSync,mkdtempSync} from 'node:fs'
const folder = mkdtempSync('../practice-')
for (const file of ['app','next.config.mjs','dev.mjs','fresh.mjs','tsconfig.json','intent.ts',
  'offline.ts','exercise.ts','lab.test.ts','case.ts','package.json','package-lock.json']) {
  cpSync(file,folder+'/'+file,{recursive:true})
}
console.log(folder)
