const categoryFilter = document.getElementById("category-filter");
const products = Array.from(document.querySelectorAll("[data-category]"));

function filterProducts() {
    const selectedCategory = categoryFilter.value;

    products.forEach(function(product) {
        if (selectedCategory === "all" ||
            product.dataset.category === selectedCategory) {
            product.style.display = "";
        } else {
            product.style.display = "none";
        }
    });

    localStorage.setItem("bakeryCategory", selectedCategory);
}

if (categoryFilter) {
    const savedCategory = localStorage.getItem("bakeryCategory");

    if (savedCategory) {
        categoryFilter.value = savedCategory;
    }

    filterProducts();

    categoryFilter.addEventListener("change", filterProducts);
}
// Product favorites
const favoriteButtons = document.querySelectorAll(".favorite-btn");
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

function updateFavoriteButtons() {
    favoriteButtons.forEach(function(button) {
        const product = button.dataset.product;

        if (favorites.includes(product)) {
            button.textContent = "Remove from Favorites";
        } else {
            button.textContent = "Add to Favorites";
        }
    });
}

function toggleFavorite(product) {
    if (favorites.includes(product)) {
        favorites = favorites.filter(function(item) {
            return item !== product;
        });
    } else {
        favorites.push(product);
    }

    localStorage.setItem("favorites", JSON.stringify(favorites));
    updateFavoriteButtons();
}

favoriteButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        toggleFavorite(button.dataset.product);
        displayFavorites();
    });
});

updateFavoriteButtons();

function displayFavorites() {
    const favoritesList = document.getElementById("favorites-list");
    const favoritesMessage = document.getElementById("favorites-message");

    if (!favoritesList || !favoritesMessage) {
        return;
    }

    favoritesList.textContent = "";

    favoritesMessage.textContent = favorites.length === 0
        ? "No favorites saved yet."
        : "Saved favorites: " + favorites.length;

    favorites.forEach(function(product) {
        const listItem = document.createElement("li");
        listItem.textContent = product;
        favoritesList.appendChild(listItem);
    });
}

displayFavorites();

// Contact form validation
const contactForm = document.getElementById("contact-form");

function showError(field, message) {
    document.getElementById(field + "-error").textContent = message;
    document.getElementById(field).setAttribute("aria-invalid", "true");
}

function clearErrors() {
    const errors = document.querySelectorAll(".error-message");

    errors.forEach(function(error) {
        error.textContent = "";
    });

    contactForm.querySelectorAll("[aria-invalid]").forEach(function(field) {
        field.removeAttribute("aria-invalid");
    });

    document.getElementById("form-message").textContent = "";
}

function validateContactForm(event) {
    event.preventDefault();
    clearErrors();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const request = document.getElementById("request").value;
    const pickup = document.getElementById("pickup").value;
    const details = document.getElementById("details").value.trim();

    let isValid = true;

    if (name === "") {
        showError("name", "Please enter your full name.");
        isValid = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showError("email", "Please enter a valid email address.");
        isValid = false;
    }

    if (request === "") {
        showError("request", "Please select a request type.");
        isValid = false;
    }

    if (request === "preorder" && pickup === "") {
        showError("pickup", "Please select a pickup date.");
        isValid = false;
    }

    if (details === "") {
        showError("details", "Please enter your order details or question.");
        isValid = false;
    }

    if (isValid) {
        document.getElementById("form-message").textContent =
            "Thank you! Your request has passed validation.";
    }
}

if (contactForm) {
    contactForm.addEventListener("submit", validateContactForm);
}