# Bakers Café & Grill - Digital Menu

A beautiful, responsive, mobile-first digital restaurant menu designed for seamless scanning and browsing. Built using HTML5, vanilla CSS (with a custom glassmorphism dark-theme design system), and JavaScript.

👉 **[Live Demo](https://coderulerno1.github.io/Digital-Menu/)**

---

## Features

- **Obsidian Glass Theme:** Premium, high-contrast visual design system optimized for mobile screens.
- **Dietary Filter System:** Quick toggles for **All**, **Veg Only**, and **Non-Veg** items with standard regulatory icons.
- **Split-Pricing Support:** Automatically displays both Veg and Non-Veg pricing side-by-side for dual-option dishes (e.g. Pastas, Soups, and Starters), adapting dynamically to the selected diet filter.
- **Pizza Size Matrix:** Displays Medium and Large pricing columns cleanly for pizzas.
- **Instant Search:** Fuzzy search filter for items, descriptions, and categories.
- **Category Navigation Scroll-Spy:** Sticky categories horizontal bar that highlights your active category as you scroll down the page.

---

## File Structure

- `index.html` - Semantic HTML structure containing search, category nav wrappers, and the menu layout grid.
- `styles.css` - Custom styling parameters (colors, fonts, sizes, responsiveness) and glassmorphic card configurations.
- `app.js` - Dynamic UI rendering, search logic, scroll-tracking logic, and the self-contained menu database.
- `extracted_text/` - Output directory containing raw OCR text extractions and structured formats (`menu.json` and `menu.csv`).

---

## Running Locally

1. Clone this repository to your local system.
2. Serve it using a local HTTP server to avoid CORS blockages on custom scripts:
   ```bash
   python3 -m http.server 8181
   ```
3. Open `http://localhost:8181/index.html` in your browser.
