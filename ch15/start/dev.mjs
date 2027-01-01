// Keep the demo local. Book: Chapter 15, section 15.1. Run: npm run dev
process.env.NEXT_TELEMETRY_DISABLED = "1";
process.argv.splice(2, 0, "dev", "--hostname", "localhost");
await import("next/dist/bin/next");
