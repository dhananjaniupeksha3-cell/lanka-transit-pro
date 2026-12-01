const DEFAULT_DATA = {
    cities: [
        { name: "Colombo Fort", distFromColombo: 0, lat: 6.9344, lng: 79.8428 },
        { name: "Ragama", distFromColombo: 15, lat: 7.0279, lng: 79.9220 },
        { name: "Gampaha", distFromColombo: 27, lat: 7.0917, lng: 79.9942 },
        { name: "Polgahawela", distFromColombo: 73, lat: 7.3347, lng: 80.3000 },
        { name: "Kandy", distFromColombo: 120, lat: 7.2906, lng: 80.6337 },
        { name: "Nanu Oya (Nuwara Eliya)", distFromColombo: 206, lat: 6.9422, lng: 80.7422 },
        { name: "Ella", distFromColombo: 271, lat: 6.8667, lng: 81.0466 },
        { name: "Badulla", distFromColombo: 292, lat: 6.9934, lng: 81.0550 },
        { name: "Kalutara", distFromColombo: 43, lat: 6.5854, lng: 79.9607 },
        { name: "Galle", distFromColombo: 116, lat: 6.0535, lng: 80.2210 },
        { name: "Matara", distFromColombo: 160, lat: 5.9549, lng: 80.5550 },
        { name: "Anuradhapura", distFromColombo: 205, lat: 8.3114, lng: 80.4037 }
    ],

    scenicPlaces: [
        {
            name: "Ambuluwawa Tower",
            nearCity: "Kandy",
            distFromCityKm: 18,
            desc: "360-degree mountain view spire tower in Gampola near Kandy.",
            img: "https://images.unsplash.com/photo-1588598198321-9735fd52455b?auto=format&fit=crop&w=600&q=80"
        },
        {
            name: "Temple of the Sacred Tooth Relic",
            nearCity: "Kandy",
            distFromCityKm: 1.5,
            desc: "Historic UNESCO World Heritage Buddhist temple in Kandy city.",
            img: "https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=600&q=80"
        },
        {
            name: "Ramboda Falls & Tea Estates",
            nearCity: "Nanu Oya (Nuwara Eliya)",
            distFromCityKm: 14,
            desc: "109m tall cascading waterfall surrounded by lush green tea plantations.",
            img: "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=600&q=80"
        },
        {
            name: "Nine Arch Bridge",
            nearCity: "Ella",
            distFromCityKm: 2.2,
            desc: "Iconic colonial-era stone viaduct bridge surrounded by dense jungle.",
            img: "https://images.unsplash.com/photo-1566296314736-6eaac1ca0cb9?auto=format&fit=crop&w=600&q=80"
        },
        {
            name: "Galle Dutch Fort",
            nearCity: "Galle",
            distFromCityKm: 0.8,
            desc: "16th-century fortified historic seafront town and lighthouse.",
            img: "https://images.unsplash.com/photo-1578507065211-1c4e99a5fd24?auto=format&fit=crop&w=600&q=80"
        },
        {
            name: "Ruwanwelisaya Stupa",
            nearCity: "Anuradhapura",
            distFromCityKm: 2.5,
            desc: "Ancient hemispherical stupa built by King Dutugemunu in the Sacred City.",
            img: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=600&q=80"
        }
    ],

    schedules: [
        { id: "TR-101", type: "Train", name: "Udarata Menike (Express)", route: "Colombo Fort - Kandy - Ella - Badulla", dep: "08:30 AM", arr: "04:45 PM", farePerKm: 3.5 },
        { id: "TR-102", type: "Train", name: "Podi Menike", route: "Colombo Fort - Kandy - Nanu Oya", dep: "05:55 AM", arr: "12:30 PM", farePerKm: 3.2 },
        { id: "TR-103", type: "Train", name: "Ruhunu Kumari (Coastal)", route: "Colombo Fort - Galle - Matara", dep: "03:40 PM", arr: "06:35 PM", farePerKm: 3.0 },
        { id: "TR-104", type: "Train", name: "Rajarata Rajina", route: "Colombo Fort - Polgahawela - Anuradhapura", dep: "01:45 PM", arr: "06:15 PM", farePerKm: 3.2 },
        { id: "BS-201", type: "Bus", name: "EX-01 Southern Expressway Luxury", route: "Colombo Fort - Galle - Matara", dep: "07:00 AM", arr: "09:15 AM", farePerKm: 8.5 },
        { id: "BS-202", type: "Bus", name: "Route 01 Intercity A/C", route: "Colombo Fort - Polgahawela - Kandy", dep: "09:00 AM", arr: "12:30 PM", farePerKm: 6.5 },
        { id: "BS-203", type: "Bus", name: "Route 99 Superline Semi-Luxury", route: "Colombo Fort - Ella - Badulla", dep: "08:00 PM", arr: "03:30 AM", farePerKm: 6.0 },
        { id: "BS-204", type: "Bus", name: "Route 15 North-Central Express", route: "Colombo Fort - Anuradhapura", dep: "06:30 AM", arr: "11:45 AM", farePerKm: 5.8 }
    ]
};

function initStorage() {
    if (!localStorage.getItem("lt_cities")) {
        localStorage.setItem("lt_cities", JSON.stringify(DEFAULT_DATA.cities));
    }
    if (!localStorage.getItem("lt_places")) {
        localStorage.setItem("lt_places", JSON.stringify(DEFAULT_DATA.scenicPlaces));
    }
    if (!localStorage.getItem("lt_reports")) {
        const now = Date.now();
        const initialReports = [
            {
                id: 1001,
                type: "Train",
                vehicle: "Udarata Menike",
                stop: "Polgahawela",
                lat: 7.3347,
                lng: 80.3000,
                status: "Delayed",
                delayMins: 15,
                trustScore: 4,
                expiresAt: now + (15 * 60 * 1000)
            },
            {
                id: 1002,
                type: "Train",
                vehicle: "Ruhunu Kumari",
                stop: "Kalutara",
                lat: 6.5854,
                lng: 79.9607,
                status: "On Time",
                delayMins: 0,
                trustScore: 3,
                expiresAt: now + (15 * 60 * 1000)
            },
            {
                id: 1003,
                type: "Bus",
                vehicle: "EX-01 Southern Expressway",
                stop: "Galle",
                lat: 6.0535,
                lng: 80.2210,
                status: "On Time",
                delayMins: 0,
                trustScore: 5,
                expiresAt: now + (15 * 60 * 1000)
            }
        ];
        localStorage.setItem("lt_reports", JSON.stringify(initialReports));
    }
    if (!localStorage.getItem("lt_bookings")) {
        localStorage.setItem("lt_bookings", JSON.stringify([]));
    }
}

initStorage();
