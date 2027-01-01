// Scope the stock query before returning the count.
// Book: Chapter 6, section 6.4
// Run: node solutions/stock.ts
import {stores} from '../exercise.ts'
export function stock(shop:string,sku:string){
  const row=stores.find(r=>r.shop===shop && r.sku===sku)
  return row ? {status:'found', units:row.units} : {status:'unavailable'}
}
