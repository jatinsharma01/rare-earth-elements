"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Minus, Plus, ShoppingCart, X } from "lucide-react";
import { Checkout } from "./checkout";
import { collections, formatPrice, maxOrderQuantity, photoUrl } from "./content";

const BagContext = createContext(null);
const storageKey = "rare-earth-elements:bag";

export function useBag() {
  return useContext(BagContext);
}

export function BagProvider({ children }) {
  const [bag, setBag] = useState({});
  const [restored, setRestored] = useState(false);
  const [step, setStep] = useState("cart");
  const [pending, setPending] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const dialog = useRef(null);
  const heading = useRef(null);

  useEffect(() => {
    if (dialog.current.open) heading.current.focus();
  }, [step]);
  const items = collections.filter(({ id }) => bag[id]);
  const count = items.reduce((total, { id }) => total + bag[id], 0);
  const subtotal = items.reduce((total, { id, price }) => total + price * bag[id], 0);

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(storageKey)) ?? {};
      const quantities = collections.flatMap(({ id }) =>
        Number.isInteger(saved[id]) && saved[id] > 0 ? [[id, Math.min(saved[id], maxOrderQuantity)]] : []
      );
      setBag(Object.fromEntries(quantities));
    } catch {
      // Shopping still works when browser storage is unavailable.
    } finally {
      setRestored(true);
    }
  }, []);

  useEffect(() => {
    if (!restored) return;

    try {
      window.localStorage.setItem(storageKey, JSON.stringify(bag));
    } catch {
      // Keep the current bag available in memory.
    }
  }, [bag, restored]);

  function openBag() {
    dialog.current.showModal();
  }

  function updateQuantity(id, change) {
    setBag((current) => {
      const quantity = Math.min(maxOrderQuantity, (current[id] ?? 0) + change);
      const next = { ...current };

      if (quantity <= 0) {
        delete next[id];
      } else {
        next[id] = quantity;
      }

      return next;
    });
  }

  function addToBag(id) {
    updateQuantity(id, 1);
    openBag();
  }

  function confirmOrder(order) {
    setReceipt(order);
    setBag({});
    setStep("receipt");
  }

  function finish() {
    setStep("cart");
    setReceipt(null);
  }

  return (
    <BagContext.Provider value={{ count, openBag, addToBag }}>
      {children}
      <dialog ref={dialog} id="shopping-bag" className="bag-drawer" aria-labelledby="bag-title" onClose={finish} onCancel={(event) => {
        if (pending) event.preventDefault();
      }} onClick={(event) => {
        if (!pending && event.target === event.currentTarget) dialog.current.close();
      }}>
        <div className="bag-panel">
          <div className="bag-header">
            <div>
              <p className="eyebrow">Rare Earth Elements</p>
              <h2 id="bag-title" ref={heading} tabIndex={-1}>
                {step === "receipt" ? "Order received" : step === "checkout" ? "Checkout" : <>Your cart <span>({count})</span></>}
              </h2>
            </div>
            <button className="icon-button" type="button" aria-label="Close cart" disabled={pending} onClick={() => dialog.current.close()}><X size={22} /></button>
          </div>
          {step === "receipt" && receipt && (
            <div className="bag-empty order-receipt">
              <span className="receipt-mark"><Check size={27} aria-hidden="true" /></span>
              <h3>Thank you for your order</h3>
              <p className="receipt-number">Order <strong>{receipt.id}</strong></p>
              <p>{formatPrice(receipt.subtotal)} · Cash on delivery</p>
              <p className="demo-note">Your order was recorded for manual review.</p>
              <button className="button button-dark" type="button" onClick={() => dialog.current.close()}>Continue shopping <ArrowRight size={16} aria-hidden="true" /></button>
            </div>
          )}
          {step === "checkout" && (
            <Checkout lines={items} bag={bag} subtotal={subtotal} pending={pending} setPending={setPending} onBack={() => setStep("cart")} onOrder={confirmOrder} />
          )}
          {step === "cart" && (items.length ? (
            <>
              <ul className="bag-items">
                {items.map(({ id, product, photo, position, size, price }) => (
                  <li key={id} className="bag-item">
                    <img src={photoUrl(photo, 180)} style={{ objectPosition: position }} alt="" />
                    <div className="bag-item-details">
                      <h3>{product}</h3>
                      <p>{size} · {formatPrice(price)} each</p>
                      <div className="quantity">
                        <button type="button" aria-label={`Decrease quantity of ${product}`} onClick={() => updateQuantity(id, -1)}><Minus size={15} /></button>
                        <span aria-label="Quantity">{bag[id]}</span>
                        <button type="button" aria-label={`Increase quantity of ${product}`} disabled={bag[id] >= maxOrderQuantity} onClick={() => updateQuantity(id, 1)}><Plus size={15} /></button>
                      </div>
                      <button type="button" className="remove-item" onClick={() => updateQuantity(id, -bag[id])}>Remove<span className="sr-only"> {product}</span></button>
                    </div>
                    <strong>{formatPrice(price * bag[id])}</strong>
                  </li>
                ))}
              </ul>
              <div className="bag-footer">
                <p className="bag-subtotal" aria-live="polite"><span>Subtotal</span> <strong>{formatPrice(subtotal)}</strong></p>
                <p className="demo-note">Cash on delivery · India</p>
                <button className="button button-dark" type="button" onClick={() => setStep("checkout")}>Proceed to checkout <ArrowRight size={16} aria-hidden="true" /></button>
              </div>
            </>
          ) : (
            <div className="bag-empty">
              <ShoppingCart size={39} strokeWidth={1.1} aria-hidden="true" />
              <h3>Your cart is empty</h3>
              <a className="button button-dark" href="#collections" onClick={() => dialog.current.close()}>Explore the shop <ArrowRight size={16} aria-hidden="true" /></a>
            </div>
          ))}
        </div>
      </dialog>
    </BagContext.Provider>
  );
}

export function BagButton() {
  const { count, openBag } = useBag();

  return (
    <button className="icon-button bag-trigger" type="button" aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`} aria-haspopup="dialog" aria-controls="shopping-bag" onClick={openBag}>
      <ShoppingCart size={21} strokeWidth={1.6} aria-hidden="true" />
      <span aria-hidden="true">{count}</span>
    </button>
  );
}
