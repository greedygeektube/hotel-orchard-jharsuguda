# Hotel Green Nest, Jharsuguda — Website Guide

This is a clean, simple static website built with plain **HTML, CSS, and vanilla JavaScript** — no build tools, Node.js, or frameworks required. You can open `index.html` directly in your browser or upload the whole folder to any web host (Netlify, Vercel, GitHub Pages, Hostinger, cPanel, etc.).

## Folder Structure

```text
hotel-green-nest/
├── index.html            # Home page
├── rooms.html            # Rooms & Suites with full details and tariffs
├── dining.html           # Tamarind Kitchen restaurant & The Brass Bar menus
├── amenities.html        # Secured parking, banquet hall, Wi-Fi & other services
├── gallery.html          # Filterable photo gallery with click-to-zoom lightbox
├── contact.html          # Contact details, booking inquiry form & Jharsuguda map
├── README.md             # This editing guide
└── assets/
    ├── css/
    │   ├── style.css         # Colors, fonts, spacing, and main component styles
    │   └── responsive.css    # Mobile and tablet layouts
    ├── js/
    │   └── main.js           # Mobile menu, gallery filter/lightbox, booking form
    └── images/               # Drop-in photos (replace files with the same names)
        ├── hero/
        │   └── hotel-exterior.jpg
        ├── rooms/
        │   ├── deluxe-room.jpg
        │   ├── executive-room.jpg
        │   └── family-suite.jpg
        ├── dining/
        │   ├── restaurant.jpg
        │   └── signature-food.jpg
        ├── bar/
        │   ├── bar-lounge.jpg
        │   └── cocktails.jpg
        └── amenities/
            ├── parking.jpg
            └── banquet.jpg
```

---

## How to Make Common Edits

### 1. Replace Photos
To swap any image with your real hotel photo, save your new photo in `.jpg` format with the **exact same filename** and place it in the matching folder inside `assets/images/`.

Recommended photo ratios:
- `assets/images/hero/hotel-exterior.jpg` — Landscape **16:9** (e.g. `1600×900`)
- All other images (`rooms/`, `dining/`, `bar/`, `amenities/`) — Landscape **4:3** (e.g. `1200×900`)

No code changes are needed when you keep the same filenames.

### 2. Change Hotel Name, Address, Phone, Email & WhatsApp
- **WhatsApp & email for the booking form**: Open `assets/js/main.js` and edit the `HOTEL_CONFIG` block at the very top of the file:
  ```js
  const HOTEL_CONFIG = {
    whatsappNumber: "916645271000", // Digits only, with 91 country code
    email: "reservations@hotelgreennestjharsuguda.in",
    name: "Hotel Green Nest, Jharsuguda"
  };
  ```
- **Visible phone number, address & email**: Search across the `.html` files for:
  - `Hotel Green Nest`
  - `+91 6645 271 000`
  - `Sarbahal Road`
  - `reservations@hotelgreennestjharsuguda.in`
  Replace with your real details.

### 3. Update Room Prices & Menu Prices
- Room rates appear in `index.html`, `rooms.html`, and the dropdown inside `contact.html`.
- Restaurant & bar menu items and prices are all inside `dining.html`.

### 4. Change Colors or Fonts
Open `assets/css/style.css` and edit the `:root` block right at the top:
- `--bg-page`: main warm cream background (`#faf7f2`)
- `--accent`: terracotta brand accent (`#8c4a2f`)
- `--brass`: antique gold highlight (`#b08b4f`)
- `--bg-dark`: footer and bar section background (`#1f2421`)

### 5. Update the Map Location
In `contact.html`, replace the `src` URL inside the `<iframe class="map-frame">` with your exact Google Maps embed URL:
1. Open Google Maps and find your hotel pin.
2. Click **Share → Embed a map → Copy HTML**.
3. Paste the `src="..."` URL into `contact.html`.

---

## Placeholder Notice
Sample contact details, tariffs, menu prices, and guest reviews are realistic placeholders for **Jharsuguda, Odisha**. Replace them with your hotel's confirmed information before publishing live.
