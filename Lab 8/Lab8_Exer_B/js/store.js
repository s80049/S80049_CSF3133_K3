// Shopping Cart Array
let cart = [];

// Cart Counter
let cartCount = 0;

// Cart Total
let cartTotal = 0;

// Update Footer Year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Select Add to Cart Buttons
const addButtons = document.querySelectorAll(".add-cart");

// Add Event Listener to Every Button
addButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Get Product Details
        const productName = this.dataset.name;
        const productPrice = Number(this.dataset.price);

        // Add Product to Cart
        cart.push({
            name: productName,
            price: productPrice
        });

        // Update Counter
        cartCount++;

        document.getElementById("cartCount").textContent =
            cartCount;

        // Update Total
        cartTotal += productPrice;

        // Update Cart Modal
        updateCart();

        // Show Toast Message
        document.getElementById("toastMessage").textContent =
            productName + " added to cart!";

        const toastElement =
            document.getElementById("cartToast");

        const toast = new bootstrap.Toast(toastElement);

        toast.show();

    });

});

// Function to Update Shopping Cart
function updateCart() {

    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    cart.forEach(function(item) {

        const li = document.createElement("li");

        li.className = "list-group-item d-flex justify-content-between";

        li.textContent = item.name + " - RM " +
            item.price.toFixed(2);

        cartItems.appendChild(li);

    });

    // Update Total Price
    document.getElementById("cartTotal").textContent =
        cartTotal.toFixed(2);

}

// Contact Form
document.getElementById("contactForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        alert("Thank you! Your message has been submitted.");

        this.reset();

    });

// Close Mobile Navigation After Clicking
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        const menu = document.getElementById("menu");

        if (menu.classList.contains("show")) {

            bootstrap.Collapse.getOrCreateInstance(menu).hide();

        }

    });

});
