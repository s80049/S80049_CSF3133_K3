// ========================================
// FUTURETECH SOLUTIONS
// CUSTOM JAVASCRIPT
// ========================================

// 1. AUTOMATICALLY UPDATE FOOTER YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// 2. CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Check whether all required fields are valid
    if (!contactForm.checkValidity()) {

        event.stopPropagation();

        contactForm.classList.add("was-validated");

    } else {

        // Display success message
        const successMessage =
            document.getElementById("successMessage");

        successMessage.classList.remove("d-none");

        // Reset form fields
        contactForm.reset();

        // Remove validation styling
        contactForm.classList.remove("was-validated");

    }

});


// 3. CLOSE MOBILE NAVIGATION AFTER CLICKING A LINK

const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        const navbarMenu = document.getElementById("navbarMenu");

        if (navbarMenu.classList.contains("show")) {

            const collapse =
                bootstrap.Collapse.getOrCreateInstance(navbarMenu);

            collapse.hide();

        }

    });

});


// 4. HIGHLIGHT ACTIVE NAVIGATION LINK

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.forEach(function(item) {

            item.classList.remove("active");

        });

        this.classList.add("active");

    });

});
