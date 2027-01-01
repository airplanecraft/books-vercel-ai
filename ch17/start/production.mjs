// Keep the production-mode rehearsal offline and bound to loopback.
process.env.NEXT_TELEMETRY_DISABLED = '1'
if (process.argv[2] === 'start') {
  process.argv.push('--hostname','localhost','--port','3517')
}
await import('next/dist/bin/next')
