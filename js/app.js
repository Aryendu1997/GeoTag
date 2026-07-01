// ==========================================
// GeoTag v1 Foundation
// Main Application
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("GeoTag Started");

    // Initialize modules
    initializeUpload();
    initializeMap();

    // Auto-fill today's date
    const dateInput = document.getElementById("date");
    if (dateInput) {
        const today = new Date();
        dateInput.value = today.toISOString().split("T")[0];
    }

    // Auto-fill current time
    const timeInput = document.getElementById("time");
    if (timeInput) {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, "0");
        const minutes = String(now.getMinutes()).padStart(2, "0");
        timeInput.value = `${hours}:${minutes}`;
    }

});