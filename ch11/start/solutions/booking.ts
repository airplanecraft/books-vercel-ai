// Recheck a saved room booking against today's desk assignment.
// Book: Chapter 11, section 11.4
// Run: node solutions/booking.ts
export function booking(currentOwner:string, session:string, saved:number, live:number) {
  if (currentOwner !== session) return 'Hidden'
  if (saved !== live) return 'Review revised booking'
  return 'Read booking'
}
if (import.meta.main) console.log(booking('east','east',4,5))
