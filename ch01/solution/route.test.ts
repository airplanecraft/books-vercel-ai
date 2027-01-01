// Check the local order route.
// Book: Chapter 1, section 1.3
// Run: node --test route.test.ts
import test from "node:test";
import assert from "node:assert/strict";
import { GET } from "./app/api/order/route.ts";

for (const [number, expected] of [
  ["O-101", "Travel"], ["O-102", "Home"],
  ["O-404", null], ["O-103", null],
  ["O-201&owner=second", null],
  ["P-301", "Parcel"], ["P-302", null]
] as const) {
  test(number, async () => {
    const request = new Request("http://localhost/api/order?orderId=" + number);
    const response = await GET(request);
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), {
      type: "data-order",
      data: { orderId: number.split("&")[0], product: expected }
    });
  });
}
