import { ArrowDown, ArrowRight, ArrowUpRight, Flower2, Leaf, Orbit, Sparkles } from "lucide-react";
import { founderPhoto, heroPhoto, photoSet, photoUrl } from "./content";
import { Guidance, SiteNavigation, Testimonials } from "./interactions";
import { Shop } from "./shop";
import { BagButton, BagProvider } from "./bag";

function Brand() {
  return (
    <a href="#top" className="brand" aria-label="Rare Earth Elements home">
      <Flower2 size={29} strokeWidth={1.2} aria-hidden="true" />
      <span>Rare Earth <small>Elements</small></span>
    </a>
  );
}

export default function Home() {
  return (
    <BagProvider>
      <a href="#main" className="skip-link">Skip to content</a>
      <div id="top" className="announcement">
        <Sparkles size={13} aria-hidden="true" /> Ayurvedic skincare & fragrance
      </div>
      <header className="site-header">
        <div className="shell header-inner">
          <Brand />
          <SiteNavigation />
          <div className="header-actions">
            <a className="header-cta" href="#guidance">Find your ritual <ArrowUpRight size={16} aria-hidden="true" /></a>
            <BagButton />
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="hero-orbit" aria-hidden="true" />
            <div className="hero-content">
              <p className="eyebrow hero-eyebrow"><span /> Vedic-inspired care for body & home</p>
              <h1 id="hero-title">Rooted in<br className="hero-line" /> Vedic Wisdom.<br /><em>Born of the Earth.</em></h1>
              <p className="hero-description">Botanical skincare and fragrances inspired by the earth, the planets and the everyday rituals that bring us closer to both.</p>
              <div className="hero-actions">
                <a className="button button-ivory" href="#collections">Explore collections <ArrowRight size={17} aria-hidden="true" /></a>
                <a className="text-link" href="#founder">Meet the founder <ArrowUpRight size={15} aria-hidden="true" /></a>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <img src={photoUrl(heroPhoto, 1200)} srcSet={photoSet(heroPhoto, [640, 960, 1200, 1600, 2000])} sizes="(max-width: 800px) 100vw, 52vw" alt="An amber dropper bottle and olive branches on a sunlit marble tray" fetchPriority="high" />
            <div className="photo-frame" aria-hidden="true" />
            <a href="#collections" className="hero-scroll" aria-label="Scroll to collections"><ArrowDown size={18} /></a>
          </div>
        </section>

        <div className="principles" aria-label="Brand inspirations">
          <span><Leaf size={19} aria-hidden="true" /> Botanical traditions</span>
          <span><Flower2 size={20} aria-hidden="true" /> Vedic wisdom</span>
          <span><Orbit size={20} aria-hidden="true" /> Celestial inspiration</span>
        </div>

        <Shop />

        <section id="founder" className="founder shell" aria-labelledby="founder-title">
          <figure className="founder-portrait">
            <img src={photoUrl(founderPhoto, 960)} srcSet={photoSet(founderPhoto, [480, 720, 960, 1280])} sizes="(max-width: 800px) 92vw, 43vw" alt="Editorial placeholder portrait of a woman in a sari outdoors" loading="lazy" />
            <figcaption>Placeholder portrait</figcaption>
          </figure>
          <div className="founder-copy">
            <Flower2 size={41} strokeWidth={1} aria-hidden="true" />
            <p className="eyebrow">Meet the founder</p>
            <h2 id="founder-title">The intention <em>behind the rituals.</em></h2>
            <p>Rare Earth Elements began with the idea that Vedic wisdom and botanical traditions could have a place in the rhythms of everyday life.</p>
            <p>Our founder drew on those traditions to imagine a collection of oils, washes and fragrances for the small moments we make time for ourselves and our homes.</p>
            <a className="button button-outline" href="#guidance">Connect with the founder <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </section>

        <Testimonials />
        <Guidance />
      </main>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <Brand />
          <nav aria-label="Footer">
            <a href="#collections">Shop</a>
            <a href="#founder">Our story</a>
            <a href="#guidance">Get in touch</a>
          </nav>
          <p>© Rare Earth Elements</p>
        </div>
      </footer>
    </BagProvider>
  );
}
