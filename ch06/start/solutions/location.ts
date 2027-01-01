// Return a bin only to the parcel owner.
// Book: Chapter 6, section 6.4
// Run: node solutions/location.ts
import {parcels} from '../exercise.ts'
export function location(owner:string, tracking:string){
  const row=parcels.find(r=>r.owner===owner && r.tracking===tracking)
  return row ? {status:'found',bin:row.bin} : {status:'unavailable'}
}
