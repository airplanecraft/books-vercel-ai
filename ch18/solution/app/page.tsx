// Local project console for the capstone.
// Book: Chapter 18, section 18.1
// Run: npm run dev
import { current } from '../case.ts'
import Desk from './desk'
export const dynamic='force-dynamic'
export default function Page(){return <main><h1>Insurance support console</h1><Desk initial={current().orderId}/></main>}
