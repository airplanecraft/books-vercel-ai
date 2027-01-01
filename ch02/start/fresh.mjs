// Keep each attempt. Chapter 2. Run npm run fresh.
import {cpSync,mkdtempSync} from 'node:fs'
const folder = mkdtempSync('../practice-')
for (const file of ['app','next.config.mjs','dev.mjs','fresh.mjs','tsconfig.json','model.ts','provider.ts',
  'offline.ts','exercise.ts','lab.test.ts','case.ts','package.json','package-lock.json']) {
  cpSync(file,folder+'/'+file,{recursive:true})
}
console.log(folder)
