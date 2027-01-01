// Compare saved formats, malformed inputs and current access.
// Book: Chapter 11, section 11.3
// Run: node example.ts versions
import { read } from './reader.ts'
import { current } from './case.ts'
const mode = process.argv[2] ?? 'versions'
const order = process.argv[3] ?? current().orderId
const ids = mode === 'formats' ? ['unknown','extra'] :
  mode === 'access' ? ['old'] : ['old','new']
for (const id of ids) {
  for (const principal of mode === 'access' ? ['first','second'] : ['first']) {
    const result = await read(order,id,principal)
    console.log(order, id, principal, result.status)
    if (result.data) console.log('part', result.message.parts[0].type,
      'format',result.data.format,'saved',result.data.revision,'current',result.live, result.savedAt, result.liveAt)
  }
}
