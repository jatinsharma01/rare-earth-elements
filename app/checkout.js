"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Banknote } from "lucide-react";
import { formatPrice } from "./content";

export function Checkout({ lines, bag, subtotal, pending, setPending, onBack, onOrder }) {
  const [error, setError] = useState("");
  const attempt = useRef(null);

  async function placeOrder(event) {
    event.preventDefault();
    if (pending) return;

    const form = new FormData(event.currentTarget);
    const order = {
      delivery: Object.fromEntries([...form].map(([name, value]) => [name, value.trim()])),
      items: lines.map(({ id }) => ({ id, quantity: bag[id] })),
      expectedSubtotal: subtotal,
    };
    const signature = JSON.stringify(order);
    if (attempt.current?.signature !== signature) {
      const randomBytes = crypto.getRandomValues(new Uint8Array(16));
      const requestId = Array.from(randomBytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
      attempt.current = { signature, requestId };
    }

    setError("");
    setPending(true);
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...order, requestId: attempt.current.requestId }),
      });
      const receipt = await response.json();
      if (response.ok) onOrder(receipt);
      else setError(receipt.message || "Could not place your order. Please try again.");
    } catch {
      setError("Could not reach the store. Try again to complete this order.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="checkout-form" onSubmit={placeOrder}>
      <fieldset disabled={pending} className="checkout-fields">
        <legend className="sr-only">Delivery details</legend>
        <button className="checkout-back" type="button" onClick={onBack}><ArrowLeft size={16} aria-hidden="true" /> Back to cart</button>
        <h3>Delivery details</h3>
        <label>Full name
          <input name="name" autoComplete="name" maxLength={80} required />
        </label>
        <label>Indian mobile number
          <input name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={16} placeholder="10-digit mobile number" required />
        </label>
        <label>Street address
          <textarea name="address" autoComplete="street-address" rows={2} maxLength={200} required />
        </label>
        <div className="checkout-location">
          <label>City
            <input name="city" autoComplete="address-level2" maxLength={80} required />
          </label>
          <label>State or union territory
            <input name="state" autoComplete="address-level1" maxLength={80} required />
          </label>
        </div>
        <label>PIN code
          <input name="pin" inputMode="numeric" autoComplete="postal-code" pattern="[1-9][0-9]{5}" maxLength={6} required />
        </label>
      </fieldset>

      <div className="checkout-summary">
        <div className="checkout-payment"><Banknote size={22} aria-hidden="true" /><div><strong>Cash on delivery</strong><p>Local checkout preview. Orders are recorded for manual review.</p></div></div>
        <ul>
          {lines.map(({ id, product, price }) => (
            <li key={id}><span>{product} × {bag[id]}</span><span>{formatPrice(price * bag[id])}</span></li>
          ))}
        </ul>
        <p className="bag-subtotal"><span>Order total</span><strong>{formatPrice(subtotal)}</strong></p>
        {error && <p className="checkout-error" role="alert">{error}</p>}
        <button className="button button-dark" type="submit" disabled={pending}>
          {pending ? "Placing your order…" : `Place order · ${formatPrice(subtotal)}`} <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
