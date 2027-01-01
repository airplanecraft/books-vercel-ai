// Frame the synthetic insurance console.
// Book: Chapter 18, section 18.1
// Run: npm run dev
import './desk.css'
import type {ReactNode} from 'react'
export default function Layout({children}:{children:ReactNode}) {
  return <html lang="en"><body><div className="paper">
    <header>FIELD DESK <span> / </span> INSURANCE LAB 18</header>
    {children}
    <footer>Fictional customer data · Local practice only</footer>
  </div></body></html>
}
