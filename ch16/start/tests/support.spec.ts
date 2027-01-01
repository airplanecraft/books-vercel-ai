// Hold two real tabs at a shared read barrier and inspect the durable rows.
// Book: Chapter 16, section 16.3
// Run: node tests/support.spec.ts
import assert from 'node:assert/strict'
import {mkdirSync,writeFileSync} from 'node:fs'
import {DatabaseSync} from 'node:sqlite'
import {chromium,type BrowserContext,type Page} from 'playwright'
import {launch} from './server.ts'
import type {Mode} from '../store.ts'
type Observation = {mode:Mode,stage:string,replies:number,rows:number|null}
const evidence: Observation[] = []
async function ready(page:Page,origin:string,mode:Mode){
  await page.goto(origin)
  await page.getByLabel('Scenario').selectOption(mode)
  await page.getByTestId('revision').filter({hasText:/^Revision 1$/}).waitFor()
  assert.equal(await page.getByLabel('Decision').textContent(),'Pending')
}
async function pair(ctx:BrowserContext,origin:string,mode:Mode,obs:Observation){
  const pages = await Promise.all([ctx.newPage(),ctx.newPage()])
  try{
    await Promise.all(pages.map(p=>ready(p,origin,mode)))
    // region: barrier
    let release!: () => void
    const waiting = new Promise<void>(resolve=>{release=resolve})
    let arrivals = 0
    for(const p of pages) await p.route('**/api/desk?*',async route=>{
      if(route.request().method() !== 'POST') return route.continue()
      assert.equal(route.request().postDataJSON().revision,1)
      if(++arrivals === 2) release()
      await waiting
      await route.continue()
    })
    const replies = await Promise.all(pages.map(async p=>{
      const response = p.waitForResponse(
        r=>r.request().method()==='POST',{timeout:15000})
      await p.getByRole('button',{name:'Register request'}).click()
      return (await response).json()
    }))
    // endregion
    obs.replies = replies.length
    assert.deepEqual(replies.map(r=>r.changed).sort(),[false,true])
    for(const r of replies){
      assert.equal(r.decision,'D-17')
      assert.equal(r.revision,2)
    }
    for(const p of pages) await p.getByLabel('Decision').filter({hasText:'D-17'}).waitFor()
    obs.stage='both-cards-agree'
  } finally {await Promise.all(pages.map(p=>p.close()))}
}
function inspect(path:string,obs:Observation,expected:number){
  // region: independent
  const db = new DatabaseSync(path,{readOnly:true})
  try{
    const rows = db.prepare('SELECT registration FROM ledger WHERE mode=?')
      .all(obs.mode)
    obs.rows = rows.length
    assert.equal(rows.length,expected,'ledger count')
    if(expected) assert.equal(rows[0].registration,'REG-17')
    const stored = db.prepare(
      'SELECT decision, revision FROM request WHERE mode=?').get(obs.mode)!
    assert.equal(stored.decision,expected?'D-17':null)
    assert.equal(stored.revision,expected?2:1)
  } finally {db.close()}
  // endregion
}
const site = await launch()
try{
  const browser = await chromium.launch()
  try{
    const ctx = await browser.newContext()
    for(const mode of ['normal','before','after','duplicate'] as const){
      const obs:Observation = {mode,stage:'opening',replies:0,rows:null}
      evidence.push(obs)
      if(mode==='normal'||mode==='duplicate') await pair(ctx,site.origin,mode,obs)
      else {
        const p = await ctx.newPage()
        try{
          await ready(p,site.origin,mode)
          const response = p.waitForResponse(r=>r.request().method()==='POST')
          await p.getByRole('button',{name:'Register request'}).click()
          const body = await (await response).json()
          obs.replies++
          assert.equal(body.delivery,'interrupted')
          assert.equal(body.decision,mode==='before'?null:'D-17')
          await p.getByRole('status').filter({hasText:'Checking · interrupted'}).waitFor()
          await p.reload()
          await p.getByLabel('Scenario').selectOption(mode)
          await p.getByTestId('revision').filter({hasText:mode==='before'?'Revision 1':'Revision 2'}).waitFor()
          assert.equal(await p.getByLabel('Decision').textContent(),mode==='before'?'Pending':'D-17')
          obs.stage='reloaded'
        } finally {await p.close()}
      }
      if(mode==='duplicate'){
        assert.throws(()=>inspect(site.dbPath,obs,1),/ledger count/)
        assert.equal(obs.rows,2)
        save('detected')
      } else inspect(site.dbPath,obs,mode==='before'?0:1)
      console.log(mode,obs.stage,'replies',obs.replies,'rows',obs.rows)
    }
  } finally {await browser.close()}
}catch(error){save('failed');throw error}
finally{await site.close()}
function save(label:string){
  mkdirSync('out',{recursive:true})
  writeFileSync('out/'+label+'-trace.json',JSON.stringify(evidence,null,2)+'\n')
}
