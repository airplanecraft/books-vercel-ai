// Compare the two paths to the same read.
// Book: Chapter 6, section 6.3
// Run: node example.ts direct O-101
import {current} from './case.ts'
import {inputSchema, read, session} from './lookup.ts'
import {dispatch, convertHistory} from './model.ts'
const [mode = 'direct', orderId = current().orderId] = process.argv.slice(2)
const input = mode === 'forged' ? {orderId,principal:'first'} : {orderId}
const checked = inputSchema.safeParse(input)
if (!checked.success) {
  console.log('Input rejected before lookup')
} else if (mode === 'history' || mode === 'bad-history') {
  const args = mode === 'history' ? input : {...input,principal:'second'}
  const messages = [{id:'a1',role:'assistant',parts:[{
    type:'tool-lookup',toolCallId:'r1',state:'output-available',input:args,
    output:{status:'unavailable'}
  }]}]
  try {
    const converted = await convertHistory(messages)
    console.log('Converted roles:', converted.map(m => m.role).join(', '))
  } catch {
    console.log('History rejected before conversion')
  }
} else {
  const audit = (reason: string) => console.log('server:', reason)
  const result = mode === 'model' ? await dispatch(orderId,audit) :
    read(session(),orderId,audit)
  console.log('response:',JSON.stringify(result))
}
