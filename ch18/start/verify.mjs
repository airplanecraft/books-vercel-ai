// HTTP acceptance suite. Run once per new seed or newly migrated copy.
import assert from 'node:assert/strict'
import {mkdirSync,writeFileSync} from 'node:fs'
const url='http://localhost:'+Number(process.argv[2]||3518)+'/api/desk'
async function send(cookie,fields){
  const response=await fetch(url,{method:'POST',headers:{cookie},body:JSON.stringify({order:'O-101',id:'R-17',rev:2,date:'2027-04-01',...fields})})
  return {status:response.status,body:await response.json()}
}
const a=(op,fields={})=>send('desk=alpha',{op,...fields})
assert.equal((await send('',{op:'quote'})).status,401)
for(const order of ['O-103','O-201']) assert.equal((await a('quote',{order,owner:'second'})).status,404)
for(const header of ['desk10=x; desk=alpha; desk13=y','desk=alpha; desk16=z'])
  assert.equal((await send(header,{op:'quote'})).status,200)
for(const header of ['desk=alpha; desk=beta','desk=unknown'])
  assert.equal((await send(header,{op:'quote'})).status,401)
for(const [date,ref] of [['2027-03-31','T-20'],['2027-04-01','T-21']]){
  const r=await a('quote',{date});assert.equal(r.body.ref,ref);assert.ok(r.body.text.includes(ref))
}
assert.equal((await a('quote',{order:'O-102'})).body.ref,'H-11')
assert.equal((await a('quote',{date:'2028-01-01'})).status,422)
const card=(await a('card')).body
assert.deepEqual(card,{version:2,orderId:'O-101'})
assert.equal((await a('confirm',{rev:1})).status,409)
assert.equal((await send('desk=beta',{op:'confirm',owner:'first'})).status,404)
const raced=await Promise.all([a('confirm',{amount:1}),a('confirm')])
assert.deepEqual(raced.map(x=>x.status).sort(),[200,409])
const receipt=await a('receipt')
assert.deepEqual(receipt.body,{decision:'D-17',receipt:'REG-17'})
for(const [tick,state,paid] of [[4,'partial',6000],[5,'settled',10000],[6,'disputed',null]]){
  const r=await a('evidence',{tick});assert.deepEqual([r.body.state,r.body.paid],[state,paid])
}
assert.equal((await send('desk=beta',{op:'handoff',seat:'seat-a',tick:6})).status,404)
assert.equal((await send('desk=gamma',{op:'handoff',seat:'seat-a',tick:6})).status,404)
assert.equal((await a('handoff',{tick:6})).body.state,'investigate')
mkdirSync('out',{recursive:true})
writeFileSync('out/verified.json',JSON.stringify({
  scope:{hiddenMissing:404,hiddenForeign:404},citations:['T-20','T-21','H-11'],
  denial:{stale:409,anonymous:401},cardVersion:card.version,
  raceStatuses:raced.map(x=>x.status).sort(),receiptRead:receipt.body.receipt,
  test:'local HTTP assertions'
})+'\n')
console.log('PASS: scoped citations, authorization, one registration, recovery, evidence and handoff')
