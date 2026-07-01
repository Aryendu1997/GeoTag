// ==========================================
// GeoTag v1 Foundation
// Upload Module
// ==========================================

function initializeUpload() {

    const uploadBtn = document.getElementById("uploadBtn");
    const removeBtn = document.getElementById("removeBtn");
    const photoInput = document.getElementById("photoInput");

    const previewImage = document.getElementById("previewImage");
    const placeholder = document.getElementById("placeholder");
    const previewArea = document.getElementById("previewArea");
    const imageInfo = document.getElementById("imageInfo");

    // Upload button
    uploadBtn.addEventListener("click", () => {
        photoInput.click();
    });

    // File selected
    photoInput.addEventListener("change", (e) => {

        const file = e.target.files[0];

        if (!file) return;

        loadImage(file);

    });

    // Remove photo
    removeBtn.addEventListener("click", () => {

        previewImage.src = "";
        previewImage.hidden = true;

        placeholder.hidden = false;

        photoInput.value = "";

        imageInfo.innerHTML = "No image selected.";

    });

    // Drag Over
    previewArea.addEventListener("dragover", (e) => {

        e.preventDefault();

        previewArea.style.borderColor = "#1565C0";

    });

    // Drag Leave
    previewArea.addEventListener("dragleave", () => {

        previewArea.style.borderColor = "#C9D2E3";

    });

    // Drop
    previewArea.addEventListener("drop", (e) => {

        e.preventDefault();

        previewArea.style.borderColor = "#C9D2E3";

        const file = e.dataTransfer.files[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {

            alert("Please drop an image file.");

            return;

        }

        loadImage(file);

    });

}

// ==========================================
// Load Image
// ==========================================

function loadImage(file) {

    const previewImage = document.getElementById("previewImage");
    const placeholder = document.getElementById("placeholder");
    const imageInfo = document.getElementById("imageInfo");

    const reader = new FileReader();

    reader.onload = function (event) {

        previewImage.src = event.target.result;

        previewImage.hidden = false;

        placeholder.hidden = true;

        // Image Details
        const img = new Image();

        img.onload = function () {

            const sizeKB = (file.size / 1024).toFixed(2);

            imageInfo.innerHTML = `
                <b>Name:</b> ${file.name}<br>
                <b>Type:</b> ${file.type}<br>
                <b>Size:</b> ${sizeKB} KB<br>
                <b>Resolution:</b> ${img.width} × ${img.height}
            `;

        };

        img.src = event.target.result;

    };

    reader.readAsDataURL(file);

}