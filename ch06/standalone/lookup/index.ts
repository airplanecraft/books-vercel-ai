// Run the read-only tool with built-in fixtures.
// Book: Chapter 6, section 6.4
// Run: node index.ts O-201
import {dispatch} from './model.ts'
const id = process.argv[2] ?? 'O-101'
console.log(await dispatch(id, reason=>console.log('server:', reason)))
