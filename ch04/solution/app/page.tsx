// Read the current sample.
// Book: Chapter 4, section 4.1
// Run: node dev.mjs
import ChatDesk from './chat'
import {current} from '../case'
export const dynamic = 'force-dynamic'
export default function Page() {
  return <ChatDesk order={current().orderId}/>
}
