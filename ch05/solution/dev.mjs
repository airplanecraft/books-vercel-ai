// Keep the demo local. Book: Chapter 5, section 5.1. Run: npm run dev
process.env.NEXT_TELEMETRY_DISABLED = "1";
process.env.PORT ??= "3505";
process.argv.splice(2, 0, "dev", "--hostname", "localhost");
await import("next/dist/bin/next");
