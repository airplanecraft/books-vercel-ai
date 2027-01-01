// Freeze a dispatch summary when signed quantities disagree.
// Book: Chapter 14, section 14.4
// Run: node solutions/delivery.ts
type Slip = {parcel:string,qty:number,t:number}
export function delivered(slips:Slip[],at:number){
  const counts = new Map<string,number>()
  for(const slip of slips.filter(s=>s.t<=at)){
    if(counts.has(slip.parcel) && counts.get(slip.parcel)!==slip.qty)
      return 'review'
    counts.set(slip.parcel,slip.qty)
  }
  return [...counts.values()].reduce((a,b)=>a+b,0)
}
if(import.meta.main) {
  const slips = [{parcel:'X',qty:2,t:1},{parcel:'X',qty:2,t:2},
    {parcel:'Y',qty:3,t:3},{parcel:'X',qty:1,t:4}]
  console.log([1,2,3,4].map(t=>delivered(slips,t)))
  console.log('Compare X slips at times 1 and 4.')
}
