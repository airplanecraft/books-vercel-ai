import assert from 'node:assert/strict'
import {reproduce,repair} from '../ch16/start/solutions/invoice.ts'
import {dispatch} from '../ch16/start/solutions/dispatch.ts'
assert.equal(reproduce(),2)
assert.deepEqual(repair().map(x=>[x.ref,x.amount]),[['INV-4',3700],['INV-5',3700]])
assert.deepEqual(dispatch('before'),{interrupted:'Printer offline',count:0,action:'Offer retry'})
assert.deepEqual(dispatch('after'),{interrupted:'Printer offline',count:1,action:'Read dispatch'})
console.log('Two transfers passed')
