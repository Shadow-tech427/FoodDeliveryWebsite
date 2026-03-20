// tracking.js - Real-time GPS Tracking logic

// Get orderId from URL parameters
const urlParams = new URLSearchParams(window.location.search);
const ORDER_ID = urlParams.get('orderId') || '12345';

const BACKEND_URL = 'http://localhost:5000';

let map;
let deliveryMarker;
let userMarker;
let socket;
let simulationInterval;

let startCoords = [12.9716, 77.5946]; // Default start (Restaurant)
let destinationCoords = [12.9900, 77.6100]; // Default destination (Home)
let routePoints = []; // To store real road coordinates
let routeLine;

async function initTracking() {
    // 1. Get User's Real Current Location
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(async (position) => {
            destinationCoords = [position.coords.latitude, position.coords.longitude];
            
            // 2. Set a random start point (restaurant) nearby (approx 1-2km away)
            startCoords = [
                destinationCoords[0] - (Math.random() * 0.015 + 0.005), 
                destinationCoords[1] - (Math.random() * 0.015 + 0.005)
            ];

            // 3. Initialize Map
            setupMap();
            
            // 4. Fetch Real Road Route
            await fetchRealRoute();

            // 5. Connect and Start Simulation
            connectSocket();
            setTimeout(startSimulation, 1500); 
        }, (error) => {
            console.error("Error getting location:", error);
            setupMap();
            connectSocket();
        });
    } else {
        setupMap();
        connectSocket();
    }
}

async function fetchRealRoute() {
    try {
        // OSRM expects lng,lat format
        const url = `https://router.project-osrm.org/route/v1/driving/${startCoords[1]},${startCoords[0]};${destinationCoords[1]},${destinationCoords[0]}?overview=full&geometries=geojson`;
        const response = await fetch(url);
        const data = await response.json();

        if (data.code === 'Ok') {
            // OSRM returns coordinates as [lng, lat], Leaflet needs [lat, lng]
            routePoints = data.routes[0].geometry.coordinates.map(coord => [coord[1], coord[0]]);
            
            // Draw the highlighted route line
            if (routeLine) map.removeLayer(routeLine);
            routeLine = L.polyline(routePoints, {
                color: '#fc8019',
                weight: 5,
                opacity: 0.6,
                dashArray: '10, 10',
                lineJoin: 'round'
            }).addTo(map);

            // Adjust map to fit the route
            map.fitBounds(routeLine.getBounds(), { padding: [50, 50] });
            console.log("Real road route fetched and drawn.");
        }
    } catch (err) {
        console.error("Failed to fetch road route:", err);
        // Fallback: if OSRM fails, we'll just use the straight line start/end
        routePoints = [startCoords, destinationCoords];
    }
}

function setupMap() {
    // Update order ID on page
    const orderTitle = document.querySelector('.tracking-info h1');
    if (orderTitle) orderTitle.textContent = `Track your order #${ORDER_ID}`;

    // Initialize map
    if (map) map.remove();
    map = L.map('map').setView(startCoords, 14);

    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    // Delivery Partner Icon
    const deliveryIcon = L.divIcon({
        html: '<i class="fas fa-motorcycle" style="color: #fc8019; font-size: 24px; text-shadow: 2px 2px 2px rgba(0,0,0,0.3);"></i>',
        iconSize: [24, 24],
        className: 'delivery-icon'
    });

    // Destination Icon (Home)
    const destIcon = L.divIcon({
        html: '<i class="fas fa-home" style="color: #2e7d32; font-size: 28px; text-shadow: 2px 2px 2px rgba(0,0,0,0.2);"></i>',
        iconSize: [28, 28],
        className: 'dest-icon'
    });

    // Add Destination Marker (User's Real Home)
    L.marker(destinationCoords, { icon: destIcon }).addTo(map)
        .bindPopup('Your Location')
        .openPopup();

    // Add Delivery Marker (Starting at Restaurant)
    deliveryMarker = L.marker(startCoords, { icon: deliveryIcon }).addTo(map)
        .bindPopup('Delivery Partner (Ramesh)');

    // Fit map to show both markers
    const bounds = L.latLngBounds([startCoords, destinationCoords]);
    map.fitBounds(bounds, { padding: [70, 70] });
}

function connectSocket() {
    socket = io(BACKEND_URL);

    socket.on('connect', () => {
        console.log('Connected to tracking server');
        // Join the specific order room
        socket.emit('joinOrderRoom', ORDER_ID);
    });

    socket.on('locationUpdated', (data) => {
        console.log('Location update received:', data);
        if (data.orderId === ORDER_ID) {
            updateMarkerPosition(data.lat, data.lng);
        }
    });

    socket.on('disconnect', () => {
        console.log('Disconnected from tracking server');
    });
}

function updateMarkerPosition(lat, lng) {
    if (!deliveryMarker) return;
    
    const newPos = [lat, lng];
    deliveryMarker.setLatLng(newPos);
    
    // Keep the delivery partner in view
    // We can also use map.fitBounds if we want to keep both start and end in view
    const bounds = L.latLngBounds([newPos, destinationCoords]);
    map.fitBounds(bounds, { padding: [50, 50], maxZoom: 15 });
    
    console.log(`Marker moved to: ${lat}, ${lng}`);
}

// Simulation logic
function startSimulation() {
    if (simulationInterval) clearInterval(simulationInterval);

    // If no real route was fetched, just do a fallback
    if (!routePoints || routePoints.length < 2) {
        console.warn("No route points found. Falling back to straight line.");
        routePoints = [startCoords, destinationCoords];
    }

    console.log('Starting real-road delivery simulation...');

    let step = 0;
    const intervalTime = 1200; // Time between each point on the road

    simulationInterval = setInterval(() => {
        if (step >= routePoints.length) {
            clearInterval(simulationInterval);
            simulationInterval = null;
            console.log('Delivery complete!');
            if (deliveryMarker) {
                deliveryMarker.setLatLng(destinationCoords);
                deliveryMarker.bindPopup('<b>Arrived!</b>').openPopup();
                deliveryMarker.getElement().style.transform += ' scale(1.2)';
            }
            return;
        }

        const point = routePoints[step];
        const lat = point[0];
        const lng = point[1];

        // Update the marker and broadcast via socket
        if (socket && socket.connected) {
            socket.emit('updateLocation', {
                orderId: ORDER_ID,
                lat: lat,
                lng: lng
            });
        } else {
            // Fallback for UI if socket is not connected
            updateMarkerPosition(lat, lng);
        }

        step++;
    }, intervalTime); 
}

document.addEventListener('DOMContentLoaded', () => {
    initTracking();
});
