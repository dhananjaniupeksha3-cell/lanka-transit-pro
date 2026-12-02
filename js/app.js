function getCities() { return JSON.parse(localStorage.getItem("lt_cities")) || []; }
function getPlaces() { return JSON.parse(localStorage.getItem("lt_places")) || []; }
function getBookings() { return JSON.parse(localStorage.getItem("lt_bookings")) || []; }

// 1. HOME PAGE: Train vs Bus Comparator & Scenic Places Chart
let distanceChartInstance = null;

function initHomeComparator() {
    const fromSelect = document.getElementById("fromCity");
    const toSelect = document.getElementById("toCity");
    if (!fromSelect || !toSelect) return;

    const cities = getCities();
    cities.forEach((c, idx) => {
        fromSelect.innerHTML += `<option value="${c.name}" ${idx === 0 ? "selected" : ""}>${c.name}</option>`;
        toSelect.innerHTML += `<option value="${c.name}" ${idx === 6 ? "selected" : ""}>${c.name}</option>`;
    });

    compareRoute();
}

function compareRoute() {
    const fromName = document.getElementById("fromCity").value;
    const toName = document.getElementById("toCity").value;
    const resultDiv = document.getElementById("comparisonResult");

    if (fromName === toName) {
        resultDiv.innerHTML = `<div class="alert alert-warning">Please select two different stations or cities!</div>`;
        return;
    }

    const cities = getCities();
    const fromCity = cities.find(c => c.name === fromName);
    const toCity = cities.find(c => c.name === toName);
    const distanceKm = Math.abs(toCity.distFromColombo - fromCity.distFromColombo) || 25;

    const trainHours = (distanceKm / 45).toFixed(1);
    const trainFare = Math.round(distanceKm * 3.5);

    const isExpressway = (toName === "Galle" || toName === "Matara" || fromName === "Galle" || fromName === "Matara");
    const busSpeed = isExpressway ? 75 : 42;
    const busHours = (distanceKm / busSpeed).toFixed(1);
    const busFare = Math.round(distanceKm * (isExpressway ? 8.5 : 6.2));

    const trainWins = parseFloat(trainHours) <= parseFloat(busHours) || distanceKm > 130;

    resultDiv.innerHTML = `
        <div class="alert ${trainWins ? 'alert-success' : 'alert-primary'} fw-bold shadow-sm mb-4">
            💡 Smart Recommendation: ${trainWins 
                ? `Taking the <u>Train</u> is more economical (saves Rs. ${busFare - trainFare}) and avoids road traffic!` 
                : `Taking the <u>Bus (Expressway/Intercity)</u> is faster by ${(trainHours - busHours).toFixed(1)} hours!`}
        </div>
        <div class="row g-4">
            <div class="col-md-6">
                <div class="card card-modern p-4 h-100 ${trainWins ? 'winner-card' : ''}">
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <h4 class="fw-bold text-success mb-0">🚆 Train Option</h4>
                        ${trainWins ? '<span class="badge bg-success">BEST VALUE</span>' : ''}
                    </div>
                    <hr>
                    <p class="mb-2"><strong>📏 Distance:</strong> ${distanceKm} km</p>
                    <p class="mb-2"><strong>⏱️ Est. Travel Time:</strong> ~${trainHours} Hours</p>
                    <p class="mb-3"><strong>💳 Est. Ticket Fare:</strong> Rs. ${trainFare}.00</p>
                    <a href="train.html" class="btn btn-success w-100 fw-bold">Live Train Map & Book Ticket →</a>
                </div>
            </div>
            <div class="col-md-6">
                <div class="card card-modern p-4 h-100 ${!trainWins ? 'winner-card' : ''}">
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <h4 class="fw-bold text-primary mb-0">🚌 Bus Option</h4>
                        ${!trainWins ? '<span class="badge bg-primary">FASTEST</span>' : ''}
                    </div>
                    <hr>
                    <p class="mb-2"><strong>📏 Distance:</strong> ${distanceKm} km</p>
                    <p class="mb-2"><strong>⏱️ Est. Travel Time:</strong> ~${busHours} Hours ${isExpressway ? '(Highway)' : ''}</p>
                    <p class="mb-3"><strong>💳 Est. Ticket Fare:</strong> Rs. ${busFare}.00</p>
                    <a href="bus.html" class="btn btn-primary w-100 fw-bold">Live Bus Map & Book Seat →</a>
                </div>
            </div>
        </div>
    `;

    renderScenicChartAndCards(fromCity, toCity);
}

function renderScenicChartAndCards(fromCity, toCity) {
    const places = getPlaces();
    const cities = getCities();
    const minDist = Math.min(fromCity.distFromColombo, toCity.distFromColombo);
    const maxDist = Math.max(fromCity.distFromColombo, toCity.distFromColombo);

    let matchedPlaces = places.filter(p => {
        const c = cities.find(city => city.name === p.nearCity);
        return c && c.distFromColombo >= minDist && c.distFromColombo <= maxDist;
    });

    if (matchedPlaces.length === 0) matchedPlaces = places.slice(0, 3);

    const labels = matchedPlaces.map(p => p.name);
    const distancesFromOrigin = matchedPlaces.map(p => {
        const c = cities.find(city => city.name === p.nearCity);
        return Math.abs(c.distFromColombo - fromCity.distFromColombo) + p.distFromCityKm;
    });

    const ctx = document.getElementById("scenicDistanceChart");
    if (ctx) {
        if (distanceChartInstance) distanceChartInstance.destroy();
        distanceChartInstance = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: `Distance from ${fromCity.name} (km)`,
                    data: distancesFromOrigin,
                    backgroundColor: ['#0f766e', '#1e3a8a', '#f59e0b', '#10b981', '#6366f1'],
                    borderRadius: 8
                }]
            },
            options: {
                indexAxis: 'y',
                responsive: true,
                plugins: { legend: { display: true } }
            }
        });
    }

    const container = document.getElementById("scenicCardsContainer");
    if (container) {
        container.innerHTML = matchedPlaces.map((p, idx) => `
            <div class="col-md-4">
                <div class="card card-modern h-100">
                    <img src="${p.img}" class="place-img" alt="${p.name}">
                    <div class="card-body">
                        <span class="badge bg-warning text-dark mb-2">📍 ${p.nearCity} (${p.distFromCityKm} km from station)</span>
                        <h5 class="fw-bold">${p.name}</h5>
                        <p class="text-muted small mb-2">${p.desc}</p>
                        <div class="fw-bold text-primary small">Total Distance from ${fromCity.name}: ${distancesFromOrigin[idx]} km</div>
                    </div>
                </div>
            </div>
        `).join("");
    }
}

// 2. LIVE CROWDSOURCED MAP, 15-MIN AUTO-DECAY & TRUST VOTING
let mapInstance = null;
let markersLayer = null;

function initLiveTracker(transitType) {
    const mapDiv = document.getElementById("map");
    if (!mapDiv) return;

    const cities = getCities();
    const stopSelect = document.getElementById("reportStop");
    cities.forEach(c => {
        stopSelect.innerHTML += `<option value="${c.name}">${c.name}</option>`;
    });

    mapInstance = L.map('map').setView([7.8731, 80.7718], 8);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(mapInstance);

    markersLayer = L.layerGroup().addTo(mapInstance);

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(pos => {
            const { latitude, longitude } = pos.coords;
            L.circleMarker([latitude, longitude], {
                radius: 8,
                fillColor: "#2563eb",
                color: "#ffffff",
                weight: 2,
                fillOpacity: 1
            }).addTo(mapInstance).bindPopup("📍 <b>You are here</b> (Live GPS)");
        });
    }

    renderLiveReports(transitType);
    renderSchedulesTable(transitType);
    setInterval(() => renderLiveReports(transitType), 30000);
}

function getActiveReports(transitType) {
    const all = JSON.parse(localStorage.getItem("lt_reports")) || [];
    const now = Date.now();
    const valid = all.filter(r => r.expiresAt > now && r.trustScore >= 0);
    localStorage.setItem("lt_reports", JSON.stringify(valid));
    return valid.filter(r => r.type === transitType);
}

function renderLiveReports(transitType) {
    markersLayer.clearLayers();
    const reports = getActiveReports(transitType);
    const feedDiv = document.getElementById("liveFeedList");
    const votedIds = JSON.parse(localStorage.getItem("lt_voted")) || [];

    if (reports.length === 0) {
        feedDiv.innerHTML = `<p class="text-muted small">No active reports right now. Be the first passenger to post an update!</p>`;
        return;
    }

    feedDiv.innerHTML = "";
    reports.forEach(r => {
        const minsLeft = Math.max(1, Math.round((r.expiresAt - Date.now()) / 60000));
        const color = r.status === "On Time" ? "#10b981" : (r.status === "Delayed" ? "#f59e0b" : "#ef4444");
        const alreadyVoted = votedIds.includes(r.id);

        const marker = L.circleMarker([r.lat, r.lng], {
            radius: 12,
            fillColor: color,
            color: "#1e293b",
            weight: 2,
            fillOpacity: 0.9
        }).addTo(markersLayer);

        const popupHtml = `
            <div style="min-width:190px">
                <h6 class="fw-bold mb-1">${r.vehicle}</h6>
                <span class="badge" style="background:${color}">${r.status} ${r.delayMins > 0 ? `(${r.delayMins}m)` : ''}</span>
                <p class="small mb-1 mt-1">📍 Station: <b>${r.stop}</b></p>
                <p class="small text-muted mb-2">⏳ Expires in ${minsLeft} mins | Trust: <b>+${r.trustScore}</b></p>
                <div class="d-flex gap-1">
                    <button class="btn btn-sm btn-success w-50" ${alreadyVoted ? 'disabled' : ''} onclick="voteReport(${r.id}, 'confirm', '${transitType}')">👍 Confirm</button>
                    <button class="btn btn-sm btn-outline-danger w-50" ${alreadyVoted ? 'disabled' : ''} onclick="voteReport(${r.id}, 'flag', '${transitType}')">🚩 Fake</button>
                </div>
            </div>
        `;
        marker.bindPopup(popupHtml);

        feedDiv.innerHTML += `
            <div class="border rounded-3 p-2 mb-2 bg-light">
                <div class="d-flex justify-content-between">
                    <strong>${r.vehicle}</strong>
                    <span class="badge" style="background:${color}">${r.status}</span>
                </div>
                <div class="small text-muted">📍 ${r.stop} • Trust: +${r.trustScore} • ⏳ ${minsLeft}m left</div>
                <div class="mt-1">
                    <button class="btn btn-sm btn-outline-success py-0" ${alreadyVoted ? 'disabled' : ''} onclick="voteReport(${r.id}, 'confirm', '${transitType}')">👍 Confirm (+1)</button>
                    <button class="btn btn-sm btn-outline-danger py-0" ${alreadyVoted ? 'disabled' : ''} onclick="voteReport(${r.id}, 'flag', '${transitType}')">🚩 Flag (-1)</button>
                </div>
            </div>
        `;
    });
}

function submitLiveReport(event, transitType) {
    event.preventDefault();
    const vehicle = document.getElementById("reportVehicle").value;
    const stopName = document.getElementById("reportStop").value;
    const status = document.getElementById("reportStatus").value;
    const delayMins = parseInt(document.getElementById("reportDelay").value) || 0;

    const cityObj = getCities().find(c => c.name === stopName);
    const all = JSON.parse(localStorage.getItem("lt_reports")) || [];

    all.unshift({
        id: Date.now(),
        type: transitType,
        vehicle: vehicle,
        stop: stopName,
        lat: cityObj.lat + (Math.random() * 0.005),
        lng: cityObj.lng + (Math.random() * 0.005),
        status: status,
        delayMins: delayMins,
        trustScore: 1,
        expiresAt: Date.now() + (15 * 60 * 1000)
    });

    localStorage.setItem("lt_reports", JSON.stringify(all));
    event.target.reset();
    renderLiveReports(transitType);
    alert("✅ Live report submitted! Your pin will remain active on the map for 15 minutes.");
}

function voteReport(reportId, voteType, transitType) {
    const votedIds = JSON.parse(localStorage.getItem("lt_voted")) || [];
    if (votedIds.includes(reportId)) return;

    let all = JSON.parse(localStorage.getItem("lt_reports")) || [];
    all = all.map(r => {
        if (r.id === reportId) {
            if (voteType === "confirm") {
                r.trustScore += 1;
                r.expiresAt += (10 * 60 * 1000);
            } else {
                r.trustScore -= 1;
            }
        }
        return r;
    });

    votedIds.push(reportId);
    localStorage.setItem("lt_voted", JSON.stringify(votedIds));
    localStorage.setItem("lt_reports", JSON.stringify(all));
    renderLiveReports(transitType);
}

function renderSchedulesTable(transitType) {
    const tbody = document.getElementById("schedulesBody");
    if (!tbody) return;

    const list = DEFAULT_DATA.schedules.filter(s => s.type === transitType);
    tbody.innerHTML = list.map(s => `
        <tr>
            <td class="fw-bold">${s.name}</td>
            <td>${s.route}</td>
            <td><span class="badge bg-info text-dark">${s.dep}</span></td>
            <td>${s.arr}</td>
            <td><a href="booking.html?id=${s.id}" class="btn btn-sm btn-warning fw-bold">🎟️ Book Seat</a></td>
        </tr>
    `).join("");
}

// 3. SEAT BOOKING, PAYMENT & QR E-TICKET
let selectedSeats = [];
let currentSchedule = null;

function initBookingPage() {
    const params = new URLSearchParams(window.location.search);
    const schedId = params.get("id") || "TR-101";
    currentSchedule = DEFAULT_DATA.schedules.find(s => s.id === schedId) || DEFAULT_DATA.schedules[0];

    document.getElementById("bookingTitle").innerText = `${currentSchedule.type === 'Train' ? '🚆' : '🚌'} ${currentSchedule.name}`;
    document.getElementById("bookingRoute").innerText = `${currentSchedule.route} | Departure: ${currentSchedule.dep}`;

    const cities = getCities();
    const bFrom = document.getElementById("bookFrom");
    const bTo = document.getElementById("bookTo");
    cities.forEach((c, idx) => {
        bFrom.innerHTML += `<option value="${c.name}" ${idx === 0 ? 'selected' : ''}>${c.name}</option>`;
        bTo.innerHTML += `<option value="${c.name}" ${idx === 4 ? 'selected' : ''}>${c.name}</option>`;
    });

    document.getElementById("travelDate").valueAsDate = new Date();
    renderSeatGrid();
}

function renderSeatGrid() {
    const grid = document.getElementById("seatGrid");
    const bookedSample = ["A2", "B3", "C1", "D4", "E2"];
    const rows = ["A", "B", "C", "D", "E", "F"];
    grid.innerHTML = "";

    rows.forEach(row => {
        for (let col = 1; col <= 4; col++) {
            const seatId = `${row}${col}`;
            const isBooked = bookedSample.includes(seatId);
            grid.innerHTML += `
                <button type="button" class="seat-btn ${isBooked ? 'booked' : ''}" 
                    ${isBooked ? 'disabled' : ''} onclick="toggleSeat(this, '${seatId}')">
                    ${seatId}
                </button>
            `;
        }
    });
    updateTotalFare();
}

function toggleSeat(btn, seatId) {
    if (selectedSeats.includes(seatId)) {
        selectedSeats = selectedSeats.filter(s => s !== seatId);
        btn.classList.remove("selected");
    } else {
        selectedSeats.push(seatId);
        btn.classList.add("selected");
    }
    updateTotalFare();
}

function updateTotalFare() {
    const cities = getCities();
    const f = cities.find(c => c.name === document.getElementById("bookFrom").value);
    const t = cities.find(c => c.name === document.getElementById("bookTo").value);
    const dist = Math.abs(t.distFromColombo - f.distFromColombo) || 30;
    const seatPrice = Math.round(dist * currentSchedule.farePerKm);
    const total = seatPrice * selectedSeats.length;

    document.getElementById("selectedSeatsDisplay").innerText = selectedSeats.length ? selectedSeats.join(", ") : "None";
    document.getElementById("totalPriceDisplay").innerText = `Rs. ${total}.00`;
}

function completePayment(event) {
    event.preventDefault();
    if (selectedSeats.length === 0) {
        alert("⚠️ Please select at least one seat before proceeding!");
        return;
    }

    const bookingRef = "LKT-" + Math.floor(100000 + Math.random() * 900000);
    const newBooking = {
        ref: bookingRef,
        vehicle: currentSchedule.name,
        type: currentSchedule.type,
        passenger: document.getElementById("passengerName").value,
        phone: document.getElementById("passengerPhone").value,
        from: document.getElementById("bookFrom").value,
        to: document.getElementById("bookTo").value,
        date: document.getElementById("travelDate").value,
        seats: selectedSeats.join(", "),
        amount: document.getElementById("totalPriceDisplay").innerText,
        method: document.getElementById("paymentMethod").value
    };

    const bookings = getBookings();
    bookings.unshift(newBooking);
    localStorage.setItem("lt_bookings", JSON.stringify(bookings));

    alert(`🎉 Payment Successful! Ticket Reference: ${bookingRef}`);
    window.location.href = "my-tickets.html";
}

// 4. MY TICKETS & QR RENDERER (With Delete/Cancel Button)
function renderMyTickets() {
    const container = document.getElementById("ticketsContainer");
    if (!container) return;

    const bookings = getBookings();
    if (bookings.length === 0) {
        container.innerHTML = `<div class="alert alert-info">No tickets booked yet. Visit the <a href="index.html" class="fw-bold">Home page</a> to compare routes and book a ticket!</div>`;
        return;
    }

    container.innerHTML = bookings.map((b, i) => `
        <div class="ticket-stub p-4 mb-4">
            <div class="row align-items-center">
                <div class="col-md-8">
                    <span class="badge bg-success mb-2">PAID (${b.method})</span>
                    <h4 class="fw-bold text-primary">${b.type === 'Train' ? '🚆' : '🚌'} ${b.vehicle}</h4>
                    <p class="mb-1"><strong>Ref ID:</strong> ${b.ref} | <strong>Passenger:</strong> ${b.passenger} (${b.phone})</p>
                    <p class="mb-1"><strong>Route:</strong> ${b.from} ➔ ${b.to}</p>
                    <p class="mb-1"><strong>Date:</strong> ${b.date} | <strong>Seats:</strong> <span class="badge bg-warning text-dark">${b.seats}</span></p>
                    <h5 class="fw-bold text-success mt-2">Total Paid: ${b.amount}</h5>
                </div>
                <div class="col-md-4 text-center">
                    <div id="qr-${i}" class="d-inline-block p-2 border rounded bg-white"></div>
                    <div class="small text-muted mt-1">Scan at Station / Bus</div>
                    <div class="d-flex justify-content-center gap-2 mt-2">
                        <button class="btn btn-sm btn-outline-dark" onclick="window.print()">🖨️ Print</button>
                        <button class="btn btn-sm btn-outline-danger" onclick="deleteTicket(${i})">🗑️ Cancel</button>
                    </div>
                </div>
            </div>
        </div>
    `).join("");

    bookings.forEach((b, i) => {
        new QRCode(document.getElementById(`qr-${i}`), {
            text: `LANKA-TRANSIT|${b.ref}|${b.passenger}|${b.from}-${b.to}|SEATS:${b.seats}`,
            width: 110,
            height: 110
        });
    });
}

function deleteTicket(index) {
    if (!confirm("Are you sure you want to cancel and delete this ticket?")) return;
    const bookings = getBookings();
    bookings.splice(index, 1);
    localStorage.setItem("lt_bookings", JSON.stringify(bookings));
    renderMyTickets();
}

   

