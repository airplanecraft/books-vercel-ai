// Run in ch01/solution after npm ci with node ../solutions/owner.mjs
import assert from "node:assert/strict";
import { GET } from "../solution/app/api/order/route.ts";
for (const number of ["O-103", "O-201"]) {
  const request = new Request("http://localhost/api/order?orderId=" + number);
  const response = await GET(request);
  assert.equal(response.status, 200);
  assert.equal((await response.json()).data.product, null);
}
console.log("Both return null. Only the sample list distinguishes the causes.");
