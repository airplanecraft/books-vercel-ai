// Submit two independent titles together.
// Book: Chapter 8, section 8.4
// Run: node solutions/pair.ts
import {library} from '../library.ts'
export const pair=()=>library(['Tides','Stone'],2)
if(import.meta.main) console.log(await pair())
