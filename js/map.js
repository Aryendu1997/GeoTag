// ==========================================
// GeoTag v1 Foundation
// Map Module
// ==========================================

let map;
let marker;

function initializeMap() {

    const mapContainer = document.getElementById("map");

    if (!mapContainer) {
        console.error("Map container not found.");
        return;
    }

    // Default Location (Bhubaneswar)
    const defaultLat = 20.2961;
    const defaultLng = 85.8245;

    map = L.map("map").setView([defaultLat, defaultLng], 13);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19
    }).addTo(map);

    marker = L.marker([defaultLat, defaultLng], {
        draggable: true
    }).addTo(map);

    // Fill default coordinates
    updateCoordinates(defaultLat, defaultLng);

    // Click on map
    map.on("click", function (e) {

        const lat = e.latlng.lat;
        const lng = e.latlng.lng;

        marker.setLatLng([lat, lng]);

        updateCoordinates(lat, lng);

    });

    // Drag marker
    marker.on("dragend", function () {

        const pos = marker.getLatLng();

        updateCoordinates(pos.lat, pos.lng);

    });

}

function updateCoordinates(lat, lng) {

    document.getElementById("latitude").value = lat.toFixed(6);

    document.getElementById("longitude").value = lng.toFixed(6);

}