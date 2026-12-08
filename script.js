// Keep track of the cart items and their total price.
let cartCount = 0;
let cartTotal = 0;

// Add a photo to the cart when its button is clicked.
const addButtons = document.querySelectorAll(".add-button");

addButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const photoPrice = Number(button.dataset.price);
    cartCount = cartCount + 1;
    cartTotal = cartTotal + photoPrice;

    document.getElementById("cart-count").textContent = cartCount;
    document.getElementById("cart-total").textContent = "रु " + cartTotal.toLocaleString("en-IN");
  });
});

// Show a simple demo message when Buy now is clicked.
const buyButtons = document.querySelectorAll(".buy-button");

buyButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const photoCard = button.closest(".photo-card");
    const photoName = photoCard.querySelector("h3").textContent;
    const photoPrice = Number(button.dataset.price).toLocaleString("en-IN");

    alert(photoName + " is selected for रु " + photoPrice + ". This is a demo, so no payment was made.");
  });
});

// Open a larger version of a photo when its image is clicked.
const photos = document.querySelectorAll(".photo-frame img");
const photoModal = document.getElementById("photo-modal");
const fullPhoto = document.getElementById("full-photo");
const closePhotoButton = document.getElementById("close-photo");

photos.forEach(function (photo) {
  photo.addEventListener("click", function () {
    if (photo.classList.contains("missing")) {
      return;
    }

    fullPhoto.src = photo.src;
    fullPhoto.alt = photo.alt;
    photoModal.classList.add("open");
    photoModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  });

  // Keep the placeholder visible if a photo file is missing.
  photo.addEventListener("error", function () {
    photo.classList.add("missing");
  });
});

// Close the large photo with the X button or by clicking the dark background.
function closePhoto() {
  photoModal.classList.remove("open");
  photoModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  fullPhoto.src = "";
}

closePhotoButton.addEventListener("click", closePhoto);

photoModal.addEventListener("click", function (event) {
  if (event.target === photoModal) {
    closePhoto();
  }
});

// Escape also closes the large photo.
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closePhoto();
  }
});
