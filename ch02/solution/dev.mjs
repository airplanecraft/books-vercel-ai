// Keep the demo local. Book: Chapter 2, section 2.1. Run: npm run dev
process.env.NEXT_TELEMETRY_DISABLED = "1";
process.argv.splice(2, 0, "dev", "--hostname", "localhost");
await import("next/dist/bin/next");
