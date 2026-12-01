# 🇱🇰 LankaTransit Pro - Smart Transit & Live Crowdsourced Tracker

LankaTransit Pro is a modern, 100% serverless, client-side web application designed to solve real-world public transport challenges in Sri Lanka. It combines interactive mapping, crowdsourced real-time status tracking, smart route planning, and interactive seat booking with QR ticketing in a single, lightweight solution.

![LankaTransit Pro Banner](banner%20(2).jpg)

### 🚀 Live Demo
🌐 **[Launch LankaTransit Pro Web App](https://dhananjaniupeksha3-cell.github.io/lanka-transit-pro/)**

---

## ⭐ Key Features & Engineering Highlights

### 1. Intelligent Route Comparator & Recommendation Engine (`index.html`)
* **Train vs. Bus Analysis**: Instantly computes optimal travel options based on distance, estimated duration, expressway access, and ticket fares.
* **Smart Recommendations**: Highlights the most cost-effective or fastest transit option for any selected Sri Lankan corridor.
* **Scenic Attractions Distance Chart**: Integrated with **Chart.js** to visualize distances (km) to popular landmarks along the chosen route alongside photo cards.

### 2. Live Crowdsourced Mapping with Data-Decay & Trust Algorithm (`train.html` & `bus.html`)
* **15-Minute Auto-Decay Logic**: Passenger reports use expiring timestamps (`expiresAt: Date.now() + 15 * 60 * 1000`), automatically removing outdated status pins after 15 minutes.
* **Community Trust & Voting System**: Passengers can **👍 Confirm (+1)** active reports to extend their live duration by +10 minutes, or **🚩 Flag (-1)** false reports to automatically hide spam.
* **Live GPS Integration**: Built with **Leaflet.js + OpenStreetMap** and the HTML5 Geolocation API to display live user coordinates alongside color-coded transit pins.

### 3. Interactive Seat Selection, Payment Simulation & QR E-Tickets (`booking.html` & `my-tickets.html`)
* **24-Seat Interactive Grid**: Displays available, selected, and pre-booked seats with real-time fare calculation based on distance.
* **Multi-Method Payment Gateway**: Simulates Visa/MasterCard, LankaQR, and Dialog eZ Cash transactions.
* **Digital QR E-Tickets**: Generates scannable QR transit passes using **QRCode.js** with print support and persistent ticket history.

### 4. Admin Control Panel (`admin.html`)
* Dynamically add new railway stations, bus hubs (with coordinates and distances), and scenic attractions directly to the application.

---

## 🛠️ Tech Stack

* **Frontend**: HTML5, CSS3, ES6 JavaScript, Bootstrap 5
* **Maps & Geolocation**: Leaflet.js, OpenStreetMap API, HTML5 Geolocation API
* **Data Visualization**: Chart.js
* **QR Generation**: QRCode.js
* **Data Persistence**: Browser `localStorage`

---

## 📁 Project Structure

```text
lanka-transit-pro/
├── css/
│   └── style.css          # Custom styling, gradients, seat grid & card layouts
├── js/
│   ├── data.js            # Sri Lankan routes, stations, coordinates & seed data
│   └── app.js             # Comparator, Chart.js, decay/trust algorithm & booking logic
├── banner (2).jpg         # Project preview banner
├── index.html             # Home: Route Comparator & Scenic Places Chart
├── train.html             # Live Train Map, 15-Min Decay Reports & Schedules
├── bus.html               # Live Bus & Expressway Map & Schedules
├── booking.html           # Interactive Seat Selection & Payment Simulation
├── my-tickets.html        # Generated Digital QR E-Tickets
├── admin.html             # Admin Management Panel
└── README.md              # Project Documentation
