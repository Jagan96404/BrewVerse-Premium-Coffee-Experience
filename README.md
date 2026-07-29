# ☕ BrewVerse – Premium Coffee Brand Experience

**BrewVerse** is an ultra-luxury digital brand experience designed for coffee connoisseurs. Combining high-end visual aesthetics, glassmorphism, fluid motion dynamics, dark/light theme switching, and interactive e-commerce preview features.

---

## 🌟 Key Features

- **Cinematic Hero Experience**: Animated text reveals, parallax media overlay, scroll progress indicator, and custom magnetic cursor.
- **Interactive AI Coffee Sommelier**: A quiz engine providing personalized drink matches based on roast preference, temperature, and flavor profiles.
- **Dynamic Shopping Cart Drawer**: Real-time item additions, quantity management, price calculations, and subtotal persistence.
- **Interactive Menu**: Live search query matching, filter tabs (Hot, Cold, Tea, Desserts, Vegan), calorie counts, and roast metrics.
- **Table Reservation System**: Customized booking form with instant confirmation modal dialogs.
- **Dark / Light Theme Toggle**: Persistent user preference saved via `localStorage`.
- **Masonry Photo Gallery**: High-resolution photorealistic imagery with full-screen Lightbox modal viewer.
- **Frequently Asked Questions**: Interactive accordion with smooth CSS transitions.

---

## 🎨 Color Palette

| Name | Hex Code | Purpose |
| --- | --- | --- |
| Espresso | `#3E2723` | Dark Roasted Base |
| Coffee Brown | `#6F4E37` | Secondary Accent |
| Cream | `#F8F4EC` | Light Theme Background & Text |
| Gold Accent | `#C8A165` | Metallic Highlights & Buttons |
| Charcoal | `#1A1A1A` | Dark Surface Elements |
| White | `#FFFFFF` | Card Surfaces |

---

## 📂 Project Structure

```text
brewverse/
│
├── index.html           # Main Landing Page (13 Core Sections)
├── menu.html            # Interactive Menu with Filtering & Search
├── about.html           # Brand Story & Sustainability Metrics
├── gallery.html         # Masonry Gallery & Lightbox Viewer
├── reservation.html     # Table Booking Experience
├── contact.html         # Location Map, Hours & FAQ Accordion
│
├── css/
│   ├── variables.css    # Design System & Theme Tokens
│   ├── style.css        # Base Layout & Component Styles
│   ├── responsive.css   # Breakpoint Media Queries
│   └── animations.css   # Motion Keyframes & Reveal Observer
│
├── js/
│   ├── main.js          # Magnetic Cursor, Sommelier & Lightbox
│   ├── cart.js          # Shopping Cart Drawer State Manager
│   ├── darkmode.js      # Theme Toggle Manager
│   ├── reservation.js   # Table Booking Handler
│   └── slider.js        # Swiper Carousel Initializer
│
└── assets/
    └── images/          # High-resolution Generated Assets
```

---

## 🚀 How to Run Locally

You can preview the website by launching a local HTTP web server in the `brewverse` directory:

```bash
cd C:\Users\JAGAN\.gemini\antigravity-ide\scratch\brewverse
python -m http.server 8080
```

Then open `http://localhost:8080` in your web browser.
