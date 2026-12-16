export const collections = [
  {
    id: "oils",
    product: "Earth Root Body Oil",
    price: 100,
    size: "30 ml",
    notes: "Warm woods · soft spice",
    accent: "#944d3a",
    group: "Body",
    name: "Chakra & Wellness Oils",
    description: "Botanical oils for unhurried moments.",
    ritual: "Take a moment to notice the aroma and texture before working an oil into your usual body care ritual.",
    photo: "photo-1793539267095-5798946eea27",
    alt: "Glass droppers and an amber oil bottle",
    position: "50% 55%",
  },
  {
    id: "body-washes",
    product: "Solar Bloom Body Wash",
    price: 200,
    size: "200 ml",
    notes: "Bright citrus · soft herbs",
    accent: "#a57734",
    group: "Body",
    name: "Planetary Body Washes",
    description: "Daily cleansing inspired by the planets.",
    ritual: "Make your shower a small pause in the day. Let the fragrance be part of the moment as you lather and rinse.",
    photo: "photo-1783149173371-d852d86563c4",
    alt: "Ribbed glass wash dispenser with a gold pump",
    position: "50% 53%",
  },
  {
    id: "fragrances",
    product: "Temple Dusk Incense",
    price: 400,
    size: "20 sticks",
    notes: "Sandalwood · soft resin",
    accent: "#7c6650",
    group: "Home",
    name: "Temple Fragrances",
    description: "Aromatic notes inspired by sacred spaces.",
    ritual: "Explore a scent for the moments you set aside for reflection, journaling or quiet company.",
    photo: "photo-1758903847696-e193cbe202c2",
    alt: "A hand holding incense with smoke rising",
    position: "50% 47%",
  },
  {
    id: "diffusers",
    product: "Moonlit Garden Diffuser",
    price: 600,
    size: "100 ml",
    notes: "White florals · green leaves",
    accent: "#69725b",
    group: "Home",
    name: "Diffusers",
    description: "A quiet fragrance for the spaces you live in.",
    ritual: "Choose a scent for the room where you most enjoy slowing down, from your bedside to a reading nook.",
    photo: "photo-1792270537997-31bdba3499be",
    alt: "Glass reed diffuser resting on a wooden surface",
    position: "50% 59%",
  },
  {
    id: "kits",
    product: "Sunday Ritual Kit",
    price: 800,
    size: "3-piece set",
    notes: "Earthy botanicals · warm woods",
    accent: "#795740",
    group: "Body",
    name: "Detox Kits",
    description: "Curated sets for a weekend body ritual.",
    ritual: "Set aside some time, lay out your essentials and turn your usual body care routine into a slower one.",
    photo: "photo-1790244528158-b8790d028359",
    alt: "Wooden body care tools beside a small bowl",
    position: "50% 52%",
  },
];

// The Best Sellers preview uses curated picks until sales rankings are available.
export const bestSellerIds = ["oils", "fragrances", "diffusers"];

export const heroPhoto = "photo-1793539267098-43390cb7ba2e";
export const founderPhoto = "photo-1778148046605-f5f2862a1450";

export function photoUrl(photo, width) {
  return `https://images.unsplash.com/${photo}?auto=format&fit=max&w=${width}&q=82`;
}

export function photoSet(photo, widths) {
  return widths.map((width) => `${photoUrl(photo, width)} ${width}w`).join(", ");
}

// Add approved customer quotes here after confirming their purchase.
export const customerReviews = [];

export const sampleTestimonials = [
  {
    quote: "I like having a small ritual to close the day. The incense makes my reading corner feel a little more like my own space.",
    context: "Temple fragrance ritual",
  },
  {
    quote: "The body oil is the part of my Sunday routine I look forward to most. I love taking a little extra time with it.",
    context: "Body oil ritual",
  },
  {
    quote: "I wanted something quiet and earthy for my entryway. The diffuser is the first thing I notice when I come home.",
    context: "Home fragrance ritual",
  },
];

const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function formatPrice(amount) {
  return rupees.format(amount);
}

export const maxOrderQuantity = 99;
