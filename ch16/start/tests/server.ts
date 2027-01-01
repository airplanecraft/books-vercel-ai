// Launch a disposable copy of the site on a loopback port.
// Book: Chapter 16, section 16.3
// Run: node tests/support.spec.ts
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {cpSync,mkdtempSync,rmSync,symlinkSync,realpathSync} from 'node:fs'
import {createServer} from 'node:net'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {createStore} from '../store.ts'
export async function launch() {
  const dir = mkdtempSync(join(tmpdir(),'browser-desk16-'))
  const dbPath = join(dir,'out','desk.sqlite')
  createStore(dbPath)
  for (const file of ['app','case.ts','turn.ts','store.ts','next.config.mjs','package.json','tsconfig.json'])
    cpSync(file,join(dir,file),{recursive:true})
  symlinkSync(realpathSync('node_modules'),join(dir,'node_modules'),'dir')
  const socket = createServer()
  socket.listen(0,'127.0.0.1')
  await once(socket,'listening')
  const addr = socket.address()
  if(!addr || typeof addr==='string') throw Error('Missing local port')
  await new Promise<void>(done=>socket.close(()=>done()))
  const origin = 'http://127.0.0.1:'+addr.port
  const child = spawn(process.execPath,[realpathSync('node_modules/next/dist/bin/next'),
    'dev','--webpack','--hostname','127.0.0.1','--port',String(addr.port)],{
    cwd:dir,stdio:'ignore',env:{PATH:process.env.PATH,NEXT_TELEMETRY_DISABLED:'1'}
  })
  const exited = once(child,'exit')
  async function close(){
    if(child.exitCode === null && child.signalCode === null){child.kill();await exited}
    rmSync(dir,{recursive:true,force:true})
  }
  try {
    for(let t=0;t<150;t++){
      if(child.exitCode !== null) throw Error('Fixture server exited')
      try {if((await fetch(origin+'/api/desk')).ok) return {origin,dbPath,close}}catch{}
      await new Promise(done=>setTimeout(done,200))
    }
    throw Error('Fixture server unavailable')
  }catch(error){await close();throw error}
}
