// Serve the synthetic desk using an opaque local session cookie.
// Book: Chapter 10, section 10.4
// Run: node dev.mjs --port 3510
import { NextRequest,NextResponse } from 'next/server'
import { current } from '../../../case.ts'
import { history,openDesk,permitted,register } from '../../../store.ts'
import { finish } from '../../../turn.ts'
export const dynamic = 'force-dynamic'
function respond(value: unknown,status = 200) {
  return NextResponse.json(value,{status,headers:{'Cache-Control':'no-store'}})
}
async function desk(req: NextRequest,write: boolean) {
  if (write && req.headers.get('origin') !== req.nextUrl.origin)
    return respond({state:'unavailable'},403)
  const db = openDesk()
  try {
    const token = req.cookies.get('desk10')?.value ?? ''
    const session = db.prepare('SELECT owner FROM sessions WHERE token=?').get(token)
    if ((!session && write) || (token && !session)) return respond({state:'sign in again'},403)
    const owner = String(session?.owner ?? 'first')
    const action = req.nextUrl.searchParams.get('action')
    if (write && action === 'switch') {
      const next = owner === 'first' ? 'second' : 'first'
      const response = respond({state:'switched'})
      response.cookies.set('desk10',String(db.prepare('SELECT token FROM sessions WHERE owner=?')
        .get(next)?.token),{httpOnly:true,sameSite:'strict',path:'/'})
      return response
    }
    const thread = req.nextUrl.searchParams.get('thread') ??
      (owner === 'second' ? 'O-201' : current().orderId)
    if (!permitted(owner,thread)) return respond({state:'unavailable'},404)
    if (write && action === 'save') {
      if ((await history(db,owner,thread)).state !== 'empty') return respond({state:'already saved'},409)
      await finish(db,owner,thread)
    } else if (write && action === 'register') {
      if (!register(db,owner,thread)) return respond({state:'no pending request'},409)
    } else if (write) return respond({state:'unknown action'},400)
    const record = db.prepare('SELECT request,cents,registration FROM requests WHERE owner=? AND thread=?')
      .get(owner,thread) ?? null
    const response = respond({owner,thread,...await history(db,owner,thread),record})
    if (!session) response.cookies.set('desk10',String(db.prepare('SELECT token FROM sessions WHERE owner=?')
      .get(owner)?.token),{httpOnly:true,sameSite:'strict',path:'/'})
    return response
  } finally { db.close() }
}
export const GET = (req:NextRequest) => desk(req,false)
export const POST = (req:NextRequest) => desk(req,true)
