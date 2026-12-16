import { openOrderStore } from "../lib/order-store.mjs";

const db = openOrderStore();
const orderId = process.argv[2];

try {
  if (orderId) {
    const saved = db.prepare("SELECT id, created_at, subtotal, payload FROM orders WHERE id = ?").get(orderId);
    if (saved) {
      const { payload, ...order } = saved;
      console.log(JSON.stringify({ ...order, ...JSON.parse(payload) }, null, 2));
    } else {
      console.error("Order not found.");
      process.exitCode = 1;
    }
  } else {
    const orders = db.prepare("SELECT id, created_at, subtotal FROM orders ORDER BY created_at DESC").all();
    if (orders.length) console.table(orders);
    else console.log("No orders yet.");
  }
} finally {
  db.close();
}
