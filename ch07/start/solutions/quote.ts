// Check a genuine identifier paired with a different quotation.
// Book: Chapter 7, section 7.4
// Run: node solutions/quote.ts
import { retrieve } from '../retrieve.ts'
import { verify } from '../answer.ts'
const {hits} = retrieve('O-201','2027-07-09','second')
for (const quote of ['Keep the repair estimate.',hits[0].text]) {
  try { console.log(verify(JSON.stringify({id:'A-11',quote}),hits).text) }
  catch(error) {console.log((error as Error).message)}
}
