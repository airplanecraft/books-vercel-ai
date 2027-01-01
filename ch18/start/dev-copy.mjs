// Select the upgraded rehearsal database before Next starts.
process.env.DESK_COPY='1'
await import('./dev.mjs')
