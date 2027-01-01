// Keep two simultaneous part cursors separate.
// Book: Chapter 12, section 12.3
// Run: node solutions/parallel.ts
import {accept} from '../merge.ts'
export function parallel() {
  const a={message:'m2',part:'a',items:[] as string[]}
  const b={message:'m2',part:'b',items:[] as string[]}
  for (const [part,text] of [['a','Same'],['b','Same'],['a','Same']]) {
    const target=part==='a'?a:b
    accept(target,{message:'m2',part,seq:1,text})
  }
  return [a.items,b.items]
}
if (import.meta.main) console.log(parallel())
