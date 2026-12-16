# Rare Earth Elements

Next.js storefront with a local cash-on-delivery checkout for the Rare Earth Elements client review.

## Run the preview

Use Node.js 22.13 or newer. Open this folder in a terminal and run:

```sh
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000). The photos are linked directly to Unsplash and require an internet connection.

## Run the production build

Run `npm run build` and then `npm start`. Checkout requires the Next.js server and writable persistent storage.

## Test checkout and view orders

Add items to the cart, choose **Proceed to checkout**, and use fictional Indian delivery details. The order confirmation shows a reference number. Run `npm run orders` for order references and totals. Run `npm run orders -- REE-ORDER-ID` with the actual reference to view that order and its delivery details.

The server stores orders in `.store-data/orders.sqlite` by default. Set `RARE_EARTH_DATA_DIR` to use another persistent directory. Keep the data directory private and outside any public web root. The checkout records cash-on-delivery orders for manual review. This preview has no payment gateway, shipment automation, or order emails.

## Publish customer reviews

Add approved reviews to `customerReviews` in `app/content.js`. Each entry uses `quote`, `context` (the purchased product or ritual) and an optional approved display `name`. Confirm each purchase before publishing. The carousel uses clearly labelled sample reviews until this list has at least one entry.

## Homepage plan

1. Lead with the brand philosophy and direct visitors to the collection grid or founder spotlight.
2. Show a sample product from each of the five collections, with filters, INR pricing, quick-view details and a shopping cart.
3. Introduce the founder’s Vedic and botanical vision and invite visitors into a guided enquiry.
4. Include a carousel with three clearly labelled sample testimonials. Replace them with approved customer feedback before launch.

The enquiry form previews answers in the browser. The cart saves items and quantities on the device. Displayed prices, product names, scent notes and sample testimonials are illustrative.

## Files to edit

- `app/page.js` contains the homepage sections and draft founder copy.
- `app/content.js` contains the sample products, testimonials and linked photo IDs.
- `app/bag.js` and `app/checkout.js` contain the cart, order form and receipt.
- `app/api/orders/route.js` and `lib/order-store.mjs` validate and save checkout orders.
- `app/shop.js` contains the product cards, filters, shared quick view and Framer Motion animations. Change `bestSellerIds` in `app/content.js` to update the preview selection.
- `app/interactions.js` contains the menu, reviews and enquiry form.
- `app/globals.css` contains the palette, typography and responsive layout.

## Photography

These are concept images for the preview. The portrait depicts a stock model.

- [Hero — Nataliya Melnychuk](https://unsplash.com/photos/amber-dropper-bottle-with-olives-5M3V2HKGdns)
- [Oils — Nataliya Melnychuk](https://unsplash.com/photos/glass-droppers-and-amber-bottle-hjNVMbblw5Q)
- [Body washes — Laura Chouette](https://unsplash.com/photos/ribbed-glass-soap-dispenser-with-gold-pump-on-a-windowsill-7gYlkoV1e1A)
- [Temple fragrances — Liana S](https://unsplash.com/photos/hand-holding-burning-incense-with-smoke-rising-ytfYU6Ai5DE)
- [Diffusers — the_bhullar](https://unsplash.com/photos/glass-reed-diffuser-on-wooden-surface-WsxQLu3Wvco)
- [Kits — Rosalie Gdy](https://unsplash.com/photos/wooden-massage-tools-and-bowl-C6buyBfuikk)
- [Founder spotlight placeholder — Dhruv vishwakarma](https://unsplash.com/photos/woman-in-a-sari-standing-outdoors-near-trees-vLK-xZ3Zbf8)
