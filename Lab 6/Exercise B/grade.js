// Error 1 (grade.html, Line 9): Missing return in onsubmit.
// Error 2 (grade.html, Line 17): Incorrect function name showtable().
// Error 3 (grade.html, Line 19): Incorrect JavaScript file name.
// Error 4 (grade.js, Line 5): Assignment operator used instead of comparison.
// Error 5 (grade.js, Line 9): Incorrect spelling of isNaN().
// Error 6 (grade.js, Line 14): Incorrect logical operator && instead of ||.
// Error 7 (grade.js, Line 28): Incorrect spelling of getElementById().
// Error 8 (grade.js, Line 30): Incorrect CSS property colour instead of color.
// Error 9 (grade.js, Line 31): return true causes the page to reload.
// Error 10 (grade.js, Line 38): Loop starts at 1 instead of 0.
// Error 11 (grade.js, Line 42): Incorrect spelling of innerHTML.

function checkMark() {

    let name = document.forms["gradeForm"]["name"].value.trim();
    let mark = document.forms["gradeForm"]["mark"].value.trim();

    if (name === "") {
        alert("Name must be filled out.");
        return false;
    }

    // Check whether the mark field is empty
    if (mark === "") {
        alert("Mark field cannot be empty.");
        return false;
    }

    if (isNaN(mark)) {
        alert("Please enter a valid numeric value.");
        return false;
    }

    mark = Number(mark);

    if (mark < 0 || mark > 100) {
        alert("Mark must be between 0 and 100.");
        return false;
    }

    let grade;

    if (mark >= 80) {
        grade = "A";
    } else if (mark >= 65) {
        grade = "B";
    } else if (mark >= 50) {
        grade = "C";
    } else {
        grade = "F";
    }

    let result = document.getElementById("result");

    result.textContent = name + " got grade " + grade;

    // Change the result colour according to the grade
    if (grade === "A" || grade === "B") {
        result.style.color = "green";
    } else if (grade === "C") {
        result.style.color = "orange";
    } else {
        result.style.color = "red";
    }

    // Display the date and time the grade was checked
    document.getElementById("checkedTime").textContent =
        "Checked on: " + Date();

    return false;
}

// Generate a random whole number from 0 to 100
function randomMark() {

    let random = Math.floor(Math.random() * 101);

    document.getElementById("mark").value = random;
}

// Display all grades and their mark ranges
function showTable() {

    let grades = ["A", "B", "C", "F"];
    let ranges = ["80-100", "65-79", "50-64", "0-49"];

    let tableHTML = "<table>";

    // Add the table header
    tableHTML += "<tr><th>Grade</th><th>Mark range</th></tr>";

    for (let i = 0; i < grades.length; i++) {

        tableHTML += "<tr><td>" + grades[i] +
                     "</td><td>" + ranges[i] +
                     "</td></tr>";
    }

    tableHTML += "</table>";

    document.getElementById("tableContainer").innerHTML =
        tableHTML;
}
