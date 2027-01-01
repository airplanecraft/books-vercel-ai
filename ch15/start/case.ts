// Carry one synthetic order number.
// Book: Chapter 15, section 15.1
// Run: node case.ts export
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
type Order = {version: 1, orderId: string}
const sample: Order = {version: 1, orderId: 'O-102'}

export function parseCase(value: unknown): Order {
  if (value && typeof value === 'object' &&
      Object.keys(value).length === 2 &&
      Object.hasOwn(value,'version') && Object.hasOwn(value,'orderId') &&
      'version' in value && value.version === 1 &&
      'orderId' in value && typeof value.orderId === 'string' &&
      /^O-[0-9]{3}$/.test(value.orderId)) {
    return {version:1, orderId:value.orderId}
  }
  throw Error('Expected version 1 and one order number')
}

function load(path: string): Order {
  return parseCase(JSON.parse(readFileSync(path,'utf8')))
}

export function current(): Order {
  return existsSync('out/input.json') ? load('out/input.json') : sample
}

if (import.meta.main) {
  mkdirSync('out',{recursive:true})
  if (process.argv[2] === 'import') {
    let input = sample
    try {
      input = load(process.argv[3] ?? '../../ch14/start/out/case.json')
      console.log('Imported', input.orderId)
    } catch {
      console.error('Import failed. Using sample', sample.orderId)
      process.exitCode = 1
    }
    writeFileSync('out/input.json',JSON.stringify(input))
  } else if (process.argv[2] === 'export') {
    writeFileSync('out/case.json', JSON.stringify(current()))
    console.log('Exported', current().orderId)
  }
}
