import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "@fontsource-variable/dm-sans";
import "./globals.css";

export const metadata = {
  title: "Rare Earth Elements | Ayurvedic Skincare & Fragrance",
  description: "Ayurvedic skincare and fragrance inspired by Vedic wisdom, botanical traditions and the rhythms of the sky.",
};

export default function RootLayout({ children }) {
  return <html lang="en-IN"><body>{children}</body></html>;
}
