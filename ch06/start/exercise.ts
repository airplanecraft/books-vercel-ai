// Complete the two reads using the supplied independent fixtures.
// Book: Chapter 6, section 6.4
// Run: node exercise.ts
export const stores = [
  {sku:'lamp',shop:'east',units:0},
  {sku:'lamp',shop:'west',units:8}
]
export const parcels = [
  {tracking:'T-41',owner:'north',bin:'R-9'},
  {tracking:'T-58',owner:'south',bin:'R-3'}
]
// Implement both functions. The first argument comes from a local session.
export function stock(shop:string,sku:string):unknown {
  return {status:'unfinished'}
}
export function location(owner:string,tracking:string):unknown {
  return {status:'unfinished'}
}
if(import.meta.main){
  for(const id of ['lamp','chair']) console.log('east',id,stock('east',id))
  for(const shop of ["west","north"]) console.log(shop,"lamp",stock(shop,"lamp"))
  for(const id of ['T-41','T-58','T-99']) console.log('north',id,location('north',id))
  console.log("south","T-58",location("south","T-58"))
}
