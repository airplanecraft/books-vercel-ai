// Preserve existing work. Book: Chapter 4, section 4.4. Run: npm run fresh
import {cpSync,mkdtempSync,readdirSync} from 'node:fs'
const folder = mkdtempSync('../practice-')
for (const file of readdirSync('.')) {
  if (file.startsWith('.') || ['out','node_modules','solutions','next-env.d.ts','tsconfig.tsbuildinfo'].includes(file)) continue
  cpSync(file,folder+'/'+file,{recursive:true})
}
console.log(folder)
