import assert from 'node:assert/strict'
import { address } from '../ch11/start/solutions/address.ts'
import { booking } from '../ch11/start/solutions/booking.ts'
const old = {format:1, street:'28 Oak Road'}
assert.deepEqual(address(old), {format:2,line1:old.street})
assert.deepEqual(address(address(old)), address(old))
assert.equal(address({...old,approved:true}),undefined)
assert.equal(address({...address(old),approved:true}),undefined)
assert.equal(old.street,'28 Oak Road')
assert.equal(booking('east','west',4,5),'Hidden')
assert.equal(booking('west','east',4,4),'Hidden')
assert.equal(booking('east','east',4,5),'Review revised booking')
assert.equal(booking('east','east',5,5),'Read booking')
console.log('Address and booking checks passed')
