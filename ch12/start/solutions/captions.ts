// Recover a missing caption while retaining an unavailable gap.
// Book: Chapter 12, section 12.3
// Run: node solutions/captions.ts
import {reconcile} from '../merge.ts'
export function captions(available:boolean) {
  const history=['Doors ','open ','now.'].map((text,i)=>({
    message:'sub7',part:'en',seq:i+1,text}))
  const cursor={message:'sub7',part:'en',items:[] as string[]}
  try {
    reconcile(cursor,[history[0],history[2],history[2]],
      i=>available?history[i-1]:undefined)
    return {status:'complete',line:cursor.items.join('')}
  } catch (error) {
    return {status:String(error),line:cursor.items.join('')}
  }
}
if (import.meta.main) console.log(captions(true),captions(false))
