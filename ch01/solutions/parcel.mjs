// Run in ch01/solution after npm ci with node ../solutions/parcel.mjs
import assert from "node:assert/strict";
import { GET } from "../solution/app/api/order/route.ts";
for (const [number, expected] of [["P-301", "Parcel"], ["P-302", null]]) {
  const request = new Request("http://localhost/api/order?orderId=" + number);
  const response = await GET(request);
  assert.equal(response.status, 200);
  assert.equal((await response.json()).data.product, expected);
}
console.log("P-302 reached the route. A failed connection cannot supply this reply.");
