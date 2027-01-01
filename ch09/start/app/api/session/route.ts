// Establish the local demo session.
// Book: Chapter 9, section 9.1
// Run: node dev.mjs
import {session} from '../../../server.ts'
import {current} from '../../../case.ts'
export async function POST() {
  await session(true)
  return Response.json(current())
}
