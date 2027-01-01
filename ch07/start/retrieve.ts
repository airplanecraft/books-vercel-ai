// Select a clause from a small synthetic policy catalog.
// Book: Chapter 7, section 7.1
// Run: node example.ts O-101 2027-04-01
type Product = 'Travel' | 'Home' | 'Auto'
type Policy = {owner: string, id: string, product: Product, edition: string}
const policies: Record<string,Policy> = {
  'O-101': {owner:'first', id:'P-905', product:'Travel', edition:'B'},
  'O-102': {owner:'first', id:'P-914', product:'Home', edition:'A'},
  'O-201': {owner:'second', id:'P-807', product:'Auto', edition:'A'}
}
export type Clause = {id:string, product:Product, edition:string, from:string, until:string, text:string}
export const catalog: Clause[] = [
  {id:'T-10',product:'Travel',edition:'A',from:'2027-01-01',until:'2028-01-01',text:'For a flight delay, keep the boarding pass.'},
  {id:'T-20',product:'Travel',edition:'B',from:'2027-01-01',until:'2027-04-01',text:'Keep the original itinerary.'},
  {id:'T-21',product:'Travel',edition:'B',from:'2027-04-01',until:'2028-01-01',text:'Keep the carrier notice.'},
  {id:'H-11',product:'Home',edition:'A',from:'2027-01-01',until:'2028-01-01',text:'Keep the repair estimate.'},
  {id:'A-11',product:'Auto',edition:'A',from:'2027-01-01',until:'2028-01-01',text:'Keep the inspection report.'}
]
export function validDate(value:string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const date = new Date(value+'T00:00:00Z')
  return Number.isFinite(+date) && date.toISOString().slice(0,10) === value
}
// region: select
export function retrieve(order:string, day:string, owner:string, rows=catalog) {
  const policy = Object.hasOwn(policies,order) ? policies[order] : undefined
  if (!policy || policy.owner !== owner) throw Error('Order unavailable.')
  if (!validDate(day)) throw Error('Enter a calendar date.')
  const hits = rows.filter(row =>
    row.product === policy.product && row.edition === policy.edition &&
    row.from <= day && day < row.until)
  return {policy:policy.id, edition:policy.edition, hits}
}
// endregion
