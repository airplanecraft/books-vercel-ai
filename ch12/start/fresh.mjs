// Preserve the current lab and copy only its inputs into a new folder.
import { cpSync, mkdtempSync, readdirSync } from 'node:fs'
const dest = mkdtempSync('../practice-')
for(const name of readdirSync('.')){
  if(name.startsWith('.') || name.startsWith('practice-')) continue
  if(['out','solutions','solution','node_modules','test-results','next-env.d.ts'].includes(name)) continue
  if(/\.(sqlite.*|db.*|log|tsbuildinfo)$/.test(name)) continue
  cpSync(name,dest+'/'+name,{recursive:true})
}
console.log(dest)
