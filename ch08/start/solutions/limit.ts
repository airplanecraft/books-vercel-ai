// Compare a one-step budget with space for a final answer.
// Book: Chapter 8, section 8.4
// Run: node solutions/limit.ts
import {library} from '../library.ts'
export const compare=async()=>[await library(['Stone','Mist'],1),await library(['Stone','Mist'],2)]
if(import.meta.main) console.log(await compare())
