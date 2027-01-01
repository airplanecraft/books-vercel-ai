// Read the policy linked to an authorized order.
// Book: Chapter 6, section 6.2
// Run: node example.ts direct O-101
import { z } from 'zod'
import { tool } from 'ai'

type Principal = 'first' | 'second'
const orders: Record<string, {owner: Principal, policyId: string}> = {
  'O-101': {owner: 'first', policyId: 'P-905'},
  'O-102': {owner: 'first', policyId: 'P-914'},
  'O-201': {owner: 'second', policyId: 'P-807'}
}
const policies: Record<string, string> = {
  'P-905': 'Travel', 'P-914': 'Home', 'P-807': 'Auto'
}

export function session(): Principal {
  const who = process.env.DESK_SESSION ?? 'first'
  if (who !== 'first' && who !== 'second') throw Error('Unknown local session')
  return who
}

// region: read
export function read(who: Principal, orderId: string,
  audit: (s: string) => void) {
  const order = orders[orderId]
  if (!order || order.owner !== who) {
    audit(order ? 'owner mismatch' : 'missing order')
    return {status: 'unavailable'} as const
  }
  audit('matched owner')
  return {status: 'found', orderId, policyId: order.policyId,
    product: policies[order.policyId]} as const
}
// endregion

// region: define
export const inputSchema = z.strictObject({
  orderId: z.string().regex(/^O-[0-9]{3}$/)
})
export function lookup(who: Principal, audit: (s: string) => void) {
  return tool({
    description: 'Read the policy for one order in the current session.',
    inputSchema,
    execute: async ({orderId}) => read(who, orderId, audit)
  })
}
// endregion
