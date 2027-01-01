// Read and decide for one server-owned demonstration session.
// Book: Chapter 16, section 16.3
// Run: node dev.mjs --port 3516
import {NextRequest,NextResponse} from 'next/server'
import {connect,modes,snapshot,type Mode} from '../../../store.ts'
import {turn} from '../../../turn.ts'
export const dynamic = 'force-dynamic'
function modeOf(req: NextRequest) {
  const value = req.nextUrl.searchParams.get('mode') ?? 'normal'
  return modes.includes(value as Mode) ? value as Mode : undefined
}
export function GET(req: NextRequest) {
  const mode = modeOf(req)
  if (!mode) return new Response(null,{status:400})
  const db = connect()
  try {
    const res = NextResponse.json(snapshot(db,mode))
    res.cookies.set('desk16','fixture-first',{httpOnly:true,sameSite:'strict',path:'/'})
    return res
  } finally {db.close()}
}
export async function POST(req: NextRequest) {
  if (req.cookies.get('desk16')?.value !== 'fixture-first')
    return new Response(null,{status:403})
  const mode = modeOf(req)
  const {revision} = await req.json()
  if (!mode || !Number.isSafeInteger(revision)) return new Response(null,{status:400})
  const db = connect()
  try {return NextResponse.json(await turn(db,mode,revision))}
  finally {db.close()}
}
