// Count completed work orders after repeated workshop notices.
// Book: Chapter 14, section 14.3
// Run: node solutions/repair.ts
export function completions(events:{job:string,stage:string}[]){
  return new Set(events.filter(e=>e.stage==='completed').map(e=>e.job)).size
}
if(import.meta.main) {
  const events = ['accepted','completed','completed','completed'].map(
    (stage,i)=>({job:i===0 || i===3 ? 'W1':'W2',stage}))
  console.log(events.map((_,i)=>completions(events.slice(0,i+1))))
}
