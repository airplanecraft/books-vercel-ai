// Preserve a delivery address while changing its representation.
// Book: Chapter 11, section 11.2
// Run: node solutions/address.ts
import { z } from 'zod'
const old = z.strictObject({format:z.literal(1), street:z.string().min(1)})
const next = z.strictObject({format:z.literal(2), line1:z.string().min(1)})
export function address(input: unknown) {
  const current = next.safeParse(input)
  if (current.success) return current.data
  const row = old.safeParse(input)
  if (row.success) return next.parse({format:2, line1:row.data.street})
}
if (import.meta.main) console.log(address({format:1, street:'28 Oak Road'}))
