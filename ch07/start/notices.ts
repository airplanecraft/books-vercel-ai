// Labels for the local clause desk. Only the UI chooses these keys.
// Book: Chapter 7, section 7.3
// Run: node dev.mjs --port 3507
type Notice = 'checking' | 'empty'
export const labels: Record<Notice, string> = {
  checking: 'Checking applicability…',
  empty: 'No applicable clause.',
}
