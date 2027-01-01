import assert from 'node:assert/strict'
import {pair} from '../ch08/start/solutions/pair.ts'
import {compare} from '../ch08/start/solutions/limit.ts'
const r=await pair()
assert.deepEqual(r.steps,[2,0])
assert.equal(r.text,'B2, C3')
const [short,full]=await compare()
assert.deepEqual(short.steps,[2])
assert.equal(short.text,'')
assert.equal(full.text,'C3, Unknown')
assert.deepEqual(full.executed,['Stone','Mist'])
console.log('Both library exercises passed')
