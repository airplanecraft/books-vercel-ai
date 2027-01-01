// Match the visible card to one lookup.
// Book: Chapter 1, section 1.3
// Run: node dev.mjs
"use client";

import { useState, type FormEvent } from "react";

export default function Desk() {
  const [input, setInput] = useState("O-101");
  const [result, setResult] = useState("");
  const [busy, setBusy] = useState(false);

  async function lookup(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    // region: send
    const orderId = input.trim();
    if (!orderId) {
      setResult("Enter an order number.");
      return;
    }
    setBusy(true);
    setResult("Looking up " + orderId);
    try {
      const query = new URLSearchParams({ orderId });
      const response = await fetch("/api/order?" + query, {
        cache: "no-store"
      });
      if (!response.ok) {
        setResult("Check the number and try again.");
        return;
      }
      const answer = await response.json();
      const product = answer.data.product;
      setResult(answer.data.orderId + " / " +
        (product ?? "No available record"));
    } catch {
      setResult("Could not load order. Try again.");
    } finally {
      setBusy(false);
    }
    // endregion
  }

  return (
    <main>
      <header>FIELD DESK &nbsp; / &nbsp; LOCAL DEMO</header>
      <h1>Order desk</h1>
      <form onSubmit={lookup}>
        <label htmlFor="number">Order number</label>
        <div>
          <input id="number" disabled={busy} value={input}
            onChange={event => {
              setInput(event.target.value);
              setResult("");
            }} />
          <button disabled={busy}>Look up</button>
        </div>
      </form>
      <output aria-live="polite">{result}</output>
      <footer>Fictional records only. No money moves.</footer>
    </main>
  );
}
