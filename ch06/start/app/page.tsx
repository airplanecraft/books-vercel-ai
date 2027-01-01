// Load the selected synthetic order.
// Book: Chapter 6, section 6.1
// Run: node dev.mjs --port 3506
import {current} from '../case.ts'
import Desk from './desk'
export const dynamic = 'force-dynamic'
export default function Page(){return <Desk initial={current().orderId}/>}
