"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ShoppingCart, Sparkles, X } from "lucide-react";
import { bestSellerIds, collections, formatPrice, photoSet, photoUrl } from "./content";
import { useBag } from "./bag";

const filters = [
  { label: "All rituals", value: "All" },
  { label: "Body rituals", value: "Body" },
  { label: "Home fragrance", value: "Home" },
];

const bestSellers = bestSellerIds.map((id) => collections.find((product) => product.id === id)).filter(Boolean);
const gridImageSizes = "(max-width: 640px) 46vw, (max-width: 1000px) 30vw, 20vw";
const featuredImageSizes = "(max-width: 640px) 46vw, (max-width: 1100px) 30vw, 19vw";
const reveal = {
  opacity: [0.5, 1],
  y: [14, 0],
  transition: { duration: 0.38, ease: "easeOut" },
};

function ProductCard({ product, index, sizes, showProduct, addToBag, reduceMotion }) {
  const entrance = {
    ...reveal,
    transition: { ...reveal.transition, delay: index * 0.045 },
  };

  return (
    <m.article
      className="collection-card"
      style={{ "--product-accent": product.accent }}
      initial={false}
      whileInView={reduceMotion ? undefined : entrance}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={reduceMotion ? undefined : { scale: 1.016 }}
      transition={{ type: "spring", stiffness: 420, damping: 30 }}
    >
      <button type="button" className="card-button" aria-label={`Quick view ${product.product}`} aria-haspopup="dialog" onClick={() => showProduct(product)}>
        <span className="card-image">
          <img src={photoUrl(product.photo, 640)} srcSet={photoSet(product.photo, [360, 640, 960])} sizes={sizes} alt={product.alt} style={{ objectPosition: product.position }} loading="lazy" />
          <span className="quick-view">Quick view <ArrowUpRight size={14} aria-hidden="true" /></span>
        </span>
        <span className="card-caption">
          <span className="card-category">{product.name}</span>
          <span className="card-title">{product.product}</span>
        </span>
      </button>
      <div className="card-purchase">
        <p className="card-pricing"><strong>{formatPrice(product.price)}</strong> <span>{product.size}</span></p>
        <m.button
          className="button card-add"
          type="button"
          aria-label={`Add ${product.product} to cart`}
          aria-haspopup="dialog"
          tabIndex={0}
          whileTap={reduceMotion ? undefined : { scale: 0.97 }}
          onClick={() => addToBag(product.id)}
        >
          <ShoppingCart size={16} aria-hidden="true" /> Add to cart
        </m.button>
      </div>
    </m.article>
  );
}

export function Shop() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(collections[0]);
  const dialog = useRef(null);
  const reduceMotion = useReducedMotion();
  const { addToBag } = useBag();
  const visible = filter === "All" ? collections : collections.filter(({ group }) => group === filter);

  function showProduct(product) {
    flushSync(() => setSelected(product));
    dialog.current.showModal();
  }

  function addSelected() {
    dialog.current.close();
    addToBag(selected.id);
  }

  return (
    <LazyMotion features={domAnimation} strict>
      <section className="collections shell" id="collections" aria-labelledby="collections-title">
        <div className="section-heading">
          <p className="eyebrow"><span /> Shop the collections <span /></p>
          <h2 id="collections-title">Rituals for <em>body & home.</em></h2>
          <p>Find a botanical ritual for yourself or a fragrance for the spaces you love.</p>
        </div>
        <div className="filters" role="group" aria-label="Filter products">
          {filters.map(({ label, value }) => (
            <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}>{label}</button>
          ))}
        </div>
        <div className="collection-grid" key={filter}>
          {visible.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} sizes={gridImageSizes} showProduct={showProduct} addToBag={addToBag} reduceMotion={reduceMotion} />
          ))}
        </div>
      </section>

      <section className="best-sellers" id="best-sellers" aria-labelledby="best-sellers-title">
        <div className="shell best-sellers-inner">
          <m.div className="best-sellers-copy" initial={false} whileInView={reduceMotion ? undefined : reveal} viewport={{ once: true }}>
            <p className="eyebrow"><Sparkles size={17} aria-hidden="true" /> Preview selection</p>
            <h2 id="best-sellers-title">Best <em>sellers.</em></h2>
            <p>Three picks from our body and home collections.</p>
            <a className="text-link" href="#collections" onClick={() => setFilter("All")}>Shop all products <ArrowUpRight size={15} aria-hidden="true" /></a>
          </m.div>
          <div className="best-sellers-grid">
            {bestSellers.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} sizes={featuredImageSizes} showProduct={showProduct} addToBag={addToBag} reduceMotion={reduceMotion} />
            ))}
          </div>
        </div>
      </section>

      <dialog ref={dialog} className="collection-dialog" aria-labelledby="product-name">
        <button className="icon-button close-dialog" type="button" aria-label="Close product details" onClick={() => dialog.current.close()}><X size={21} /></button>
        <div className="product-details">
          <div className="product-image" style={{ backgroundColor: selected.accent }}>
            <img src={photoUrl(selected.photo, 720)} srcSet={photoSet(selected.photo, [420, 720, 960])} sizes="(max-width: 600px) 92vw, 370px" alt={selected.alt} style={{ objectPosition: selected.position }} loading="lazy" />
          </div>
          <div className="product-copy">
            <p className="eyebrow">{selected.name}</p>
            <h3 id="product-name">{selected.product}</h3>
            <p className="product-price"><strong>{formatPrice(selected.price)}</strong> <span>{selected.size}</span></p>
            <p>{selected.description}</p>
            <p className="product-notes"><strong>Scent notes</strong> {selected.notes}</p>
            <p>{selected.ritual}</p>
            <button className="button button-dark" type="button" onClick={addSelected}>Add to cart <ShoppingCart size={16} aria-hidden="true" /></button>
          </div>
        </div>
      </dialog>
    </LazyMotion>
  );
}
