// Serve one fixed UI event.
// Book: Chapter 1, section 1.3
// Run: node dev.mjs
import { createUIMessageStream } from "ai";

const orders = [
  { owner: "first", orderId: "O-101", product: "Travel" },
  { owner: "first", orderId: "O-102", product: "Home" },
  { owner: "second", orderId: "O-201", product: "Auto" },
  { owner: "first", orderId: "P-301", product: "Parcel" }
];

// A single synthetic session keeps the experiment local.
const session = { customer: "first" };

export async function GET(request: Request): Promise<Response> {
  // region: lookup
  const customer = session.customer;
  const parameters = new URL(request.url).searchParams;
  const orderId = parameters.get("orderId");
  if (!orderId || !/^[OP]-[0-9]{3}$/.test(orderId)) {
    return new Response(null, { status: 400 });
  }
  const record = orders.find(order =>
    order.owner === customer && order.orderId === orderId
  );
  const product = record?.product ?? null;
  console.log("lookup", orderId, product);
  // endregion

  // region: event
  const events = createUIMessageStream({
    execute({ writer }) {
      writer.write({
        type: "data-order",
        data: { orderId, product }
      });
    }
  });
  const event = await events.getReader().read();
  return Response.json(event.value);
  // endregion
}
