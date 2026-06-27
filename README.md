# CineBook 

> A movie review & ticket booking website with seat selection, Razorpay test payments, QR-coded e-tickets, and a personal bookings dashboard.

Built with **vanilla HTML, CSS & JavaScript** (no frameworks) as a clean, responsive single-brand cinema booking experience.

**[Live Demo -> rindhyasree.github.io/cinebook-movie-booking](https://rindhyasree.github.io/cinebook-movie-booking/)**

---

## Features

- **Movie listings** — Now Showing & Coming Soon, filterable by language (Tamil, Hindi, Telugu, English)
- **Auto-rotating hero slider** with dedicated wide banner images
- **Movie detail pages** — cast, rating, synopsis, showtimes and theaters
- **Live search** across movie titles and actors
- **End-to-end booking flow** — pick date -> theater & showtime -> interactive seat map (Recliner / Premium / Normal tiers)
- **Razorpay payment integration** (test mode) with proper **success** and **failure** handling
- **QR-coded e-tickets** that are **downloadable as an image** (and printable)
- **My Bookings** page — all tickets saved locally, with download/cancel/clear

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Markup | HTML5 |
| Styling | CSS3 (custom properties, responsive grid/flex) |
| Logic | Vanilla JavaScript (ES5-friendly) |
| Payments | Razorpay Checkout (test mode) |
| QR codes | qrserver.com API |
| Ticket download | html2canvas |
| Icons | Font Awesome |
| Storage | Browser localStorage (bookings) |

---

## Project Structure

```
.
├── index.html          # Home page (hero, filters, movie rows)
├── movie.html          # Movie detail page
├── booking.html        # Booking flow (date/theater/seats/pay)
├── bookings.html       # My Bookings dashboard
├── app.js              # Movie data + home/detail rendering
├── booking.js          # Booking flow, payment, ticket + QR
├── bookings.js         # My Bookings rendering
├── style.css           # All styles
├── movie posters/      # Portrait poster images
├── hero section/       # Wide hero banner images
└── banners/            # Optional additional banners
```

---

## Run Locally

This is a static site, but it should be served over HTTP (not opened with `file://`) so that payments and image fetching behave correctly.

**Option A - VS Code Live Server (easiest)**
1. Install the *Live Server* extension
2. Right-click `index.html` -> **Open with Live Server**

**Option B - Node.js**
```bash
npx serve -l 8080
```
Then open <http://localhost:8080>.

**Option C - Python**
```bash
python -m http.server 8080
```

---

## Test Payment Cards

Payments run in **Razorpay test mode** - no real money is charged.

| Outcome | Card | Notes |
|---------|------|-------|
| Success | `4100 2800 0000 1007` | Any future expiry & CVV, then click **Success** on Razorpay's page |
| Failure | `4000 0000 0000 0002` | (built-in fallback form) shows the Payment Failed screen |

On a successful payment a QR-coded e-ticket is generated, saved to **My Bookings**, and can be downloaded.

---

## Notes

- Bookings are stored in the browser via `localStorage` (no backend/database).
- A QR code and ticket download require an internet connection (external QR API + html2canvas).
- Razorpay secret keys are **not** included in this repository.

---

## Author

**Rindhya Sree** — built as a frontend web project.

