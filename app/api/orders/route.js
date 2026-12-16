import { openOrderStore, recordOrder } from "../../../lib/order-store.mjs";
import { collections, maxOrderQuantity } from "../../content";

export const runtime = "nodejs";

const maxBodyBytes = 8_192;
const productsById = new Map(collections.map((product) => [product.id, product]));

function error(message, status = 400) {
  return Response.json({ message }, { status });
}

async function readOrder(request) {
  const reader = request.body?.getReader();
  if (!reader) return null;

  const decoder = new TextDecoder();
  let bytes = 0;
  let text = "";

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) return JSON.parse(text + decoder.decode());
      bytes += value.byteLength;
      if (bytes > maxBodyBytes) {
        await reader.cancel();
        return null;
      }
      text += decoder.decode(value, { stream: true });
    }
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}

function validateDelivery(delivery) {
  const limits = { name: 80, phone: 16, address: 200, city: 80, state: 80, pin: 6 };
  const fields = Object.fromEntries(Object.keys(limits).map((key) => [
    key, typeof delivery?.[key] === "string" ? delivery[key].trim() : "",
  ]));
  const textIsValid = Object.entries(limits).every(([key, limit]) => fields[key].length > 0 && fields[key].length <= limit);
  if (!textIsValid || !/^(?:\+91[ -]?)?[6-9]\d{9}$/.test(fields.phone) || !/^[1-9]\d{5}$/.test(fields.pin)) return null;
  return fields;
}

export async function POST(request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") return error("Open checkout from the storefront.", 403);
  if (!request.headers.get("content-type")?.startsWith("application/json")) return error("Send the order as JSON.", 415);

  const body = await readOrder(request);
  if (typeof body?.requestId !== "string" || !/^[\da-f]{32}$/i.test(body.requestId)) return error("The checkout session is invalid.");

  const delivery = validateDelivery(body.delivery);
  if (!delivery) return error("Check your delivery details, including your Indian mobile number and six-digit PIN code.");

  if (!Array.isArray(body.items) || !body.items.length || body.items.length > collections.length) return error("Add a product to your cart.");

  const items = [];
  const seen = new Set();
  for (const line of body.items) {
    const product = productsById.get(line?.id);
    const quantity = line?.quantity;
    if (!product || seen.has(product.id) || !Number.isInteger(quantity) || quantity < 1 || quantity > maxOrderQuantity) {
      return error("Your cart contains an invalid product or quantity.");
    }
    seen.add(product.id);
    items.push({ id: product.id, name: product.product, quantity, price: product.price });
  }

  const subtotal = items.reduce((total, line) => total + line.price * line.quantity, 0);
  if (body.expectedSubtotal !== subtotal) return error("The price has changed. Refresh the page to review your cart.", 409);

  const payload = JSON.stringify({ delivery, items, paymentMethod: "cash_on_delivery" });
  let db;
  try {
    db = openOrderStore();
    const order = recordOrder(db, { requestId: body.requestId, subtotal, payload });
    if (!order) return error("This checkout was already used for another order.", 409);

    const { id, created } = order;
    return Response.json({ id, subtotal }, { status: created ? 201 : 200 });
  } catch {
    return error("The order could not be saved. Please try again.", 503);
  } finally {
    db?.close();
  }
}
