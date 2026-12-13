// ====================================
// 1. AUTOMATIC SLIDESHOW
// ====================================

let slideIndex = 0;

function showSlides() {

    // Get all elements with class name "slide"
    let slides = document.getElementsByClassName("slide");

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

    // Repeat slideshow after 3 seconds
    setTimeout(showSlides, 3000);
}

// Start slideshow
showSlides();


// ====================================
// 2. VOLUNTEER PROGRESS BAR
// ====================================

let progress = 0;

// Get HTML elements
const joinButton = document.getElementById("join");
const resetButton = document.getElementById("reset");
const bar = document.getElementById("bar");
const percentage = document.getElementById("percentage");
const message = document.getElementById("message");

// Join button event
joinButton.addEventListener("click", function () {

    if (progress < 100) {

        // Increase progress by 10
        progress += 10;

        // Update progress bar
        bar.style.width = progress + "%";

        // Display percentage
        percentage.textContent = progress + "%";

        // Check if registration is full
        if (progress === 100) {

            message.textContent = "Registration full!";

            // Disable Join button
            joinButton.disabled = true;
        }
    }
});


// Reset button event
resetButton.addEventListener("click", function () {

    // Reset progress
    progress = 0;

    // Reset progress bar width
    bar.style.width = "0%";

    // Reset percentage
    percentage.textContent = "0%";

    // Clear message
    message.textContent = "";

    // Enable Join button again
    joinButton.disabled = false;
});


// ====================================
// 3. FAQ COLLAPSIBLE SECTION
// ====================================

// Select all collapsible buttons
const collapsibles = document.querySelectorAll(".collapsible");

// Add click event to each button
collapsibles.forEach(function (btn) {

    btn.addEventListener("click", function () {

        // Get the content panel
        const panel = this.nextElementSibling;

        // Check whether the panel is open
        if (panel.style.display === "block") {

            panel.style.display = "none";

        } else {

            panel.style.display = "block";

        }
    });
});
