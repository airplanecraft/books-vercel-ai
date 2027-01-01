import assert from 'node:assert/strict'
import {completions} from '../ch14/start/solutions/repair.ts'
import {delivered} from '../ch14/start/solutions/delivery.ts'
assert.equal(completions(['accepted','completed','completed'].map(stage=>({job:'W',stage}))),1)
assert.equal(completions([{job:'W',stage:'accepted'}]),0)
const rows=[{parcel:'X',qty:2,t:1},{parcel:'X',qty:2,t:2},{parcel:'X',qty:1,t:3}]
assert.equal(delivered(rows,2),2)
assert.equal(delivered(rows,3),'review')
console.log('Both transfers passed')
