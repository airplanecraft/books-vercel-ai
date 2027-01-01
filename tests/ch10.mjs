import {execFileSync} from 'node:child_process'
for(const answer of ['ch10/start/solutions/terminal.ts','ch10/start/solutions/damage.ts'])
  execFileSync(process.execPath,[answer],{stdio:'inherit'})
console.log('Chapter 10 answers passed')
