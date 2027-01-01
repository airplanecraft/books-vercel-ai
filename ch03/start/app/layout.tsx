// Serve a local task sheet.
// Book: Chapter 3, section 3.1
// Run: node dev.mjs
export default function Layout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body style={{maxWidth:640,margin:'10vh auto',padding:24,
    font:'18px/1.6 system-ui',color:'#21202c',background:'#fffaf1'}}>{children}</body></html>
}
