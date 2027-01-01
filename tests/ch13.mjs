import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
for(const [path,lines] of [
  ['ch13/start/solutions/retry.ts',['R-17 1 declined none','R-17 0 declined none','R-18 1 confirmed REG-18']],
  ['ch13/start/solutions/equipment.ts',['morning A 1 held','morning B 0 unavailable','morning A 0 held','afternoon B 1 held']]
]) assert.deepEqual(execFileSync(process.execPath,[path],{encoding:'utf8'}).trim().split('\n'),lines)
console.log('Both chapter 13 solutions passed.')
