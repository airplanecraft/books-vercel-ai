// Inspect local observations from fixed scenarios.
// Book: Chapter 15, section 15.1
// Run: npm run dev -- --port 3515
import {current} from '../case.ts'
import {scenario} from '../trace.ts'
export const dynamic='force-dynamic'
const modes=['trace','slow-tool','slow-model','grade','review']
export default async function Page({searchParams}:{searchParams:Promise<{mode?:string}>}) {
  const input=(await searchParams).mode??'trace'
  const mode=modes.includes(input)?input:'trace'
  const order=current().orderId
  let result
  try { result=await scenario(mode,order) }
  catch { result='Desk unavailable. Check the local seed and order selection.' }
  return <main><h1>Conversation review desk</h1><p>Selected order {order}</p>
    <nav aria-label="Investigation">{modes.map(m=><a key={m} href={'?mode='+m}>{m}　</a>)}</nav>
    <h2>{mode}</h2><pre>{JSON.stringify(result,null,2)}</pre></main>
}
