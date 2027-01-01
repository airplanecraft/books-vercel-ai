// Hold a refund request until its owner decides.
// Book: Chapter 9, section 9.3
// Run: node example.ts approve
import type {ModelMessage} from 'ai'
import {randomUUID} from 'node:crypto'

export type Actor = {owner:string, session:string}
export type Terms = {request:string, order:string, cents:number, reason:string, revision:number}
type Row = {actor:Actor, terms:Terms, history:ModelMessage[], approval:string, choice?:boolean, receipt?:string}
const records:Record<string,[string,string]> = {
  'O-101':['first','P-905'], 'O-102':['first','P-914'], 'O-201':['second','P-807']
}
const policies:Record<string,string> = {'P-905':'Travel','P-914':'Home','P-807':'Auto'}
function authorized(actor:Actor,order:string) {
  const record=records[order]
  return record && record[0]===actor.owner && policies[record[1]]
}
export class Desk {
  rows = new Map<string,Row>()
  revisions = new Map<string,number>()
  // region: propose
  propose(actor:Actor, order:string, reason:string) {
    if(!authorized(actor,order)) throw Error('Order unavailable')
    if(!reason.trim() || reason.length > 160) throw Error('Enter a short reason')
    const revision = this.revisions.get(order) ?? 1
    const cents = 2500 + 100 * (revision - 1)
    const terms = {request:randomUUID(), order, reason, revision, cents}
    this.rows.set(terms.request,{actor:{...actor},terms,history:[],approval:''})
    return terms
  }
  // endregion
  owned(actor:Actor,id:string) {
    const row = this.rows.get(id)
    if(!row || row.actor.owner !== actor.owner || row.actor.session !== actor.session ||
        !authorized(actor,row.terms.order)) throw Error('Request unavailable')
    return row
  }
  change(actor:Actor,id:string) {
    const row=this.owned(actor,id)
    this.revisions.set(row.terms.order,(this.revisions.get(row.terms.order) ?? 1)+1)
  }
  // region: decide
  decide(actor:Actor,id:string,approval:string,choice:boolean) {
    const row=this.owned(actor,id)
    if(!approval || row.approval !== approval) throw Error('Decision unavailable')
    if(row.choice !== undefined) throw Error('Already decided')
    const revision = this.revisions.get(row.terms.order) ?? 1
    if(choice && row.terms.revision !== revision)
      throw Error('Terms changed')
    row.choice=choice
  }
  // endregion
  // region: register
  register(actor:Actor,id:string,input:Terms) {
    const row=this.owned(actor,id)
    const t=row.terms
    if(row.choice !== true || input.request !== id ||
       input.revision !== t.revision ||
       input.order !== t.order || input.reason !== t.reason || 
       input.cents !== t.cents) throw Error('Registration refused')
    if(row.receipt) return row.receipt
    if(t.revision !== (this.revisions.get(t.order) ?? 1))
      throw Error('Registration refused')
    row.receipt = 'R-'+id
    return row.receipt
  }
  // endregion
}
