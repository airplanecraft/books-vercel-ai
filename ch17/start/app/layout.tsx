import './desk.css'
import type {ReactNode} from 'react'
export default function Layout({children}:{children:ReactNode}) {
  return <html lang="en"><body><div className="paper">
    <header>FIELD DESK <span> / </span> INSURANCE LAB 17</header>
    {children}
    <footer>Fictional customer data · Local practice only</footer>
  </div></body></html>
}
