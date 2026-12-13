/* ====================================
   1. AUTOMATIC SLIDESHOW
==================================== */

let slideIndex = 0;

function showSlides() {

    // Get all slideshow images
    const slides = document.getElementsByClassName("slide");

    // Hide all slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    // Move to the next slide
    slideIndex++;

    // Return to the first slide
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    // Display current slide
    slides[slideIndex - 1].style.display = "block";

    // Repeat after 3 seconds
    setTimeout(showSlides, 3000);
}

// Start slideshow
showSlides();


/* ====================================
   2. FORM COMPLETION PROGRESS BAR
==================================== */

// Get form elements
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const countryInput = document.getElementById("country");
const destinationInput = document.getElementById("destination");

// Get progress elements
const bar = document.getElementById("bar");
const percentage = document.getElementById("percentage");
const message = document.getElementById("message");

// Store form fields in an array
const fields = [
    nameInput,
    emailInput,
    countryInput,
    destinationInput
];

// Function to update progress
function updateProgress() {

    let completed = 0;

    // Check completed fields
    fields.forEach(function(field) {

        if (field.value.trim() !== "") {
            completed++;
        }

    });

    // Calculate percentage
    let progress = (completed / fields.length) * 100;

    // Update progress bar
    bar.style.width = progress + "%";

    // Display percentage
    percentage.textContent = progress + "%";

    // Display message when completed
    if (progress === 100) {

        message.textContent = "Form completed! Ready to submit.";

    } else {

        message.textContent = "";

    }
}


/* ====================================
   3. FORM FIELD EVENTS
==================================== */

// Update progress when user enters information
fields.forEach(function(field) {

    field.addEventListener("input", updateProgress);

    field.addEventListener("change", updateProgress);

});


/* ====================================
   4. FORM SUBMISSION
==================================== */

const signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Display success message
    alert("Thank you for joining Travel Explorer!");

    // Reset form
    signupForm.reset();

    // Reset progress bar
    updateProgress();

});


/* ====================================
   5. COLLAPSIBLE SECTION
==================================== */

// Select all collapsible buttons
const collapsibles = document.querySelectorAll(".collapsible");

// Add click event to each button
collapsibles.forEach(function(btn) {

    btn.addEventListener("click", function() {

        // Get the content panel
        const panel = this.nextElementSibling;

        // Get the plus/minus symbol
        const symbol = this.querySelector("span");

        // Check whether the panel is open
        if (panel.style.display === "block") {

            panel.style.display = "none";
            symbol.textContent = "+";

        } else {

            panel.style.display = "block";
            symbol.textContent = "-";

        }

    });

});
