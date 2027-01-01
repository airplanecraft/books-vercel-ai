// Issue a server-selected local fixture session.
// Book: Chapter 13, section 13.1
// Run: node dev.mjs --port 3513
import { NextResponse } from 'next/server'
import { login, openDesk } from '../../../store.ts'
export async function POST(request: Request) {
  const db=openDesk()
  try {
    const response=NextResponse.redirect(new URL('/',request.url),303)
    response.cookies.set('desk13',login(db),{httpOnly:true,sameSite:'strict',path:'/'})
    return response
  } finally { db.close() }
}
