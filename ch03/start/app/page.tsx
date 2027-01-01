// Display the selected order before reading.
// Book: Chapter 3, section 3.3
// Run: node dev.mjs --port 3503
import { current } from '../case.ts'
import Reader from './reader'
export const dynamic = 'force-dynamic'
export default function Page() {
  return <main>
    <h1>Travel desk</h1>
    <p>What should I keep for {current().orderId}?</p>
    <Reader />
  </main>
}
