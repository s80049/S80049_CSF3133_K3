// ====================================
// 1. FORM PROGRESS BAR
// ====================================

// Get HTML elements
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const activityInput = document.getElementById("activity");

const bar = document.getElementById("bar");
const percentage = document.getElementById("percentage");
const message = document.getElementById("message");

// Store all form fields in an array
const fields = [
    nameInput,
    emailInput,
    phoneInput,
    activityInput
];

// Function to update progress
function updateProgress() {

    let completed = 0;

    // Check each field
    fields.forEach(function(field) {

        if (field.value.trim() !== "") {
            completed++;
        }

    });

    // Calculate progress percentage
    let progress = (completed / fields.length) * 100;

    // Update progress bar width
    bar.style.width = progress + "%";

    // Display percentage
    percentage.textContent = progress + "%";

    // Display message at 100%
    if (progress === 100) {

        message.textContent = "Ready to submit!";

    } else {

        message.textContent = "";

    }
}


// ====================================
// 2. FORM FIELD EVENTS
// ====================================

// Update progress when user types or changes selection
fields.forEach(function(field) {

    field.addEventListener("input", updateProgress);

    field.addEventListener("change", updateProgress);

});


// ====================================
// 3. FORM SUBMISSION
// ====================================

const membershipForm = document.getElementById("membershipForm");

membershipForm.addEventListener("submit", function(event) {

    // Prevent page from refreshing
    event.preventDefault();

    // Display success message
    alert("Thank you for joining KampusFit Club!");

    // Reset form
    membershipForm.reset();

    // Reset progress bar
    updateProgress();

});
