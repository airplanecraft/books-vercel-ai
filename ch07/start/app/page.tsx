// Open the clause desk with the current local order.
// Book: Chapter 7, section 7.3
// Run: node dev.mjs --port 3507
import Clauses from './clauses'
import { current } from '../case'
export const dynamic = 'force-dynamic'
export default function Page() { return <Clauses order={current().orderId}/> }
