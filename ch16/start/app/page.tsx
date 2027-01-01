// Show the selected order and independent Travel registration fixtures.
// Book: Chapter 16, section 16.3
// Run: node dev.mjs --port 3516
import {current} from '../case.ts'
import Desk from './desk.tsx'
export const dynamic = 'force-dynamic'
export default function Page() {
  return <main><h1>Registration checks</h1><p>Imported order: {current().orderId}</p>
    <p>These independent cases use O-101 Travel · application R-17 · 100.00.</p>
    <Desk/></main>
}
