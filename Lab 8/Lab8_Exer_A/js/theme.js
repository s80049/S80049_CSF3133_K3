// 1. Automatically update footer year
document.getElementById("year").textContent =
    new Date().getFullYear();

// 2. Booking form validation
const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!bookingForm.checkValidity()) {
        event.stopPropagation();
        bookingForm.classList.add("was-validated");
    } else {

        document.getElementById("successAlert")
            .classList.remove("d-none");

        const toastElement =
            document.getElementById("bookingToast");

        const toast = new bootstrap.Toast(toastElement);
        toast.show();

        bookingForm.reset();
        bookingForm.classList.remove("was-validated");
    }
});

// 3. Close mobile navigation after clicking a link
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        const menu = document.getElementById("navbarMenu");

        if (menu.classList.contains("show")) {
            const collapse = bootstrap.Collapse.getOrCreateInstance(menu);
            collapse.hide();
        }

    });

});

// 4. Highlight navigation link when clicked
navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});
