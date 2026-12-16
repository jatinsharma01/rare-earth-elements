"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Menu, Quote, Sparkles, X } from "lucide-react";
import { collections, customerReviews, sampleTestimonials } from "./content";

export function SiteNavigation() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="site-nav" aria-label="Main navigation" onKeyDown={(event) => {
      if (event.key === "Escape") setOpen(false);
    }}>
      <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="main-links" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
        {open ? <X size={23} /> : <Menu size={23} />}
      </button>
      <div className={`nav-links ${open ? "is-open" : ""}`} id="main-links">
        <a href="#collections" onClick={() => setOpen(false)}>Shop</a>
        <a href="#founder" onClick={() => setOpen(false)}>Our story</a>
        <a href="#testimonials" onClick={() => setOpen(false)}>Reviews</a>
        <a href="#guidance" onClick={() => setOpen(false)}>Ritual guidance</a>
      </div>
    </nav>
  );
}

const testimonials = customerReviews.length ? customerReviews : sampleTestimonials;

export function Testimonials() {
  const [active, setActive] = useState(0);
  const testimonial = testimonials[active];

  function step(direction) {
    setActive((current) => (current + direction + testimonials.length) % testimonials.length);
  }

  return (
    <section className="testimonials" id="testimonials" aria-labelledby="testimonials-title" aria-roledescription="carousel" onKeyDown={(event) => {
      if (event.key === "ArrowLeft") step(-1);
      if (event.key === "ArrowRight") step(1);
    }}>
      <div className="shell testimonials-inner">
        <div className="testimonial-heading">
          <p className="eyebrow"><span /> {customerReviews.length ? "Customer reviews" : "Sample customer reviews"}</p>
          <h2 id="testimonials-title">Rituals <em>shared.</em></h2>
          <div className="carousel-arrows">
            <button className="icon-button" type="button" aria-label="Previous testimonial" onClick={() => step(-1)}><ArrowLeft size={20} /></button>
            <button className="icon-button" type="button" aria-label="Next testimonial" onClick={() => step(1)}><ArrowRight size={20} /></button>
          </div>
        </div>
        <div className="testimonial-content">
          <div aria-live="polite" aria-atomic="true">
            <figure className="testimonial-slide" key={active} aria-label={`Testimonial ${active + 1} of ${testimonials.length}`}>
              <Quote className="quote-icon" size={32} strokeWidth={1.1} aria-hidden="true" />
              <blockquote>{testimonial.quote}</blockquote>
              <figcaption>{testimonial.name && <>{testimonial.name} · </>}{testimonial.context}</figcaption>
            </figure>
          </div>
          <div className="carousel-dots" role="group" aria-label="Choose a testimonial">
            {testimonials.map((_, index) => (
              <button key={index} type="button" aria-label={`Show testimonial ${index + 1}`} aria-pressed={index === active} onClick={() => setActive(index)} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Guidance() {
  const [preview, setPreview] = useState(null);

  function previewEnquiry(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setPreview({ interest: form.get("interest"), notes: form.get("notes").trim() });
  }

  return (
    <section className="guidance" id="guidance" aria-labelledby="guidance-title">
      <div className="shell guidance-inner">
        <div className="guidance-copy">
          <Sparkles size={33} strokeWidth={1} aria-hidden="true" />
          <p className="eyebrow">Personal ritual guidance</p>
          <h2 id="guidance-title">Not sure where <em>to start?</em></h2>
          <p>Tell us which rituals you’re curious about. Share the scents, textures or moments you enjoy so the founder can help you find a place to begin.</p>
        </div>
        <form className="guidance-form" onSubmit={previewEnquiry} onChange={() => setPreview(null)}>
          <label htmlFor="interest">What would you like to explore?</label>
          <select id="interest" name="interest" defaultValue="" required>
            <option value="" disabled>Choose a ritual</option>
            {collections.map(({ id, name }) => <option key={id}>{name}</option>)}
            <option>Help me choose</option>
          </select>
          <label htmlFor="notes">Your preferences <span>(optional)</span></label>
          <textarea id="notes" name="notes" placeholder="e.g. I’d like a woody fragrance for my evening routine." rows="3" maxLength="400" />
          <button className="button button-ivory" type="submit">Preview my enquiry <ArrowRight size={17} aria-hidden="true" /></button>
          <p className="form-note">Demo only. Your enquiry stays on this page.</p>
          <div role="status">
            {preview && (
              <div className="enquiry-preview">
                <p><Check size={17} aria-hidden="true" /> <strong>{preview.interest}</strong></p>
                {preview.notes && <p>{preview.notes}</p>}
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
