import assert from 'node:assert/strict'
import {stock} from '../ch06/start/solutions/stock.ts'
import {location} from '../ch06/start/solutions/location.ts'
assert.deepEqual(stock('east','lamp'),{status:'found',units:0})
assert.deepEqual(stock('west','lamp'),{status:'found',units:8})
assert.deepEqual(stock('north','lamp'),{status:'unavailable'})
assert.deepEqual(stock('east','chair'),{status:'unavailable'})
assert.deepEqual(location('north','T-58'),{status:'unavailable'})
assert.deepEqual(location('north','T-99'),{status:'unavailable'})
assert.deepEqual(location('north','T-41'),{status:'found',bin:'R-9'})
assert.deepEqual(location("south","T-58"),{status:"found",bin:"R-3"})
console.log('Both transfer tasks passed')
const {parcels} = await import('../ch06/start/exercise.ts')
parcels.push({tracking:'T-72', owner:'south', bin:'R-5'})
assert.deepEqual(location('north','T-72'),{status:'unavailable'})
assert.deepEqual(location('south','T-72'),{status:'found',bin:'R-5'})
console.log('New parcel checked under both customers')
