# 🇱🇰 LankaTransit Pro - Smart Transit & Live Tracker

LankaTransit Pro is a modern, 100% serverless, client-side web application designed to solve real-world public transport challenges in Sri Lanka. It combines interactive mapping, crowdsourced real-time status tracking, smart route planning, and interactive booking with QR ticketing in a single, lightweight, and offline-first solution.

![LankaTransit Pro Banner](images/banner.png)

### 🚀 Live Demo
🌐 **[LankaTransit Pro Web App](https://dhananjaniupeksha3-cell.github.io/lanka-transit-pro/)**
*(Host/Server setup is not required; client-side storage is used for simulations).*

---

## ⭐ Advanced Features & Engineering Highlights

### 1. Intelligent Route Comparator & Recommendation Engine (`index.html`)
* **Comparative Algorithm**: Instantly computes optimal options between Train vs. Bus based on distance, live road conditions, expressway usage, and price.
* **Economic Breakdown**: Estimates precise distance from Colombo using real-world node mapping, dynamic fare multipliers, and exact Sri Lankan transit schedules.
* **Distance Decay Charting**: Integration with **Chart.js** to map and display distances to key scenic landmarks on the route.

### 2. Live Crowdsourced Mapping with "Data-Decay & Trust" (`train.html` & `bus.html`)
* **15-Minute Data-Decay Algorithm**: Custom JavaScript algorithms apply expiring timestamps (`expiresAt: Date.now() + 15 * 60 * 1000`). Reports expire and auto-fade from the map after 15 minutes unless upvoted.
* **Voter Trust Rating**: Features a community-driven Upvote/Downvote (👍 Confirm / 🚩 Fake) system, preventing spam and dynamically extending the lifespan of true reports (+10 mins on upvote) or hiding reports if trust falls below threshold.
* **Device Geolocation (Maps)**: Leverages HTML5 Geolocation API with **Leaflet.js + OpenStreetMap (OSM)** (without API keys or tracking) to mark user location alongside real-time train & bus updates.

### 3. Seat Selection Grid, E-Pass Booking & Payments (`booking.html`)
* **Interactive 40-Seat Grid**: Renders real-time availability of reservations. Handles selections, locks out pre-booked seats, and dynamically calculates fares.
* **Omnichannel Sim-Payment**: Simulates credit cards, LankaQR codes, and eZ Cash options.
* **QR-Ticketing Engine**: Utilizing **QRCode.js** to generate client-side encrypted scannable transit passes upon payment with persistent receipts.

---

## 🛠️ Built With

* **Frontend**: HTML5, CSS3, ES6 JavaScript, Bootstrap 5 (CSS Framework)
* **Map & GPS Integration**: Leaflet.js, OpenStreetMap API
* **Charts & Data**: Chart.js (Data visualization)
* **Utilities**: QRCode.js (QR Passport Generator)
* **Data Persistence**: HTML5 `localStorage` (Offline/State Preservation)

---

## 📁 Repository Structure

```text
lanka-transit-pro/
├── css/
│   └── style.css          # Color scheme, Seat grid, UI styling
├── js/
│   ├── data.js            # Initialized database (Routes, stops, coordinates, scenic landmarks)
│   └── app.js             # Algorithms, dynamic components, and tracking behaviors
├── images/
│   └── banner.png         # Project Banner
├── index.html             # Smart Route Comparator & Tourism Map
├── train.html             # Live Train Map, Real-time Reporting & Schedules
├── bus.html               # Live Bus Map & Schedules
├── booking.html           # 2D Seat Matrix, Booking Form & Simulated Payments
├── my-tickets.html        # Scannable QR-Tickets
├── admin.html             # Administrative Management Center
└── README.md              # Project Documentation (This File)
