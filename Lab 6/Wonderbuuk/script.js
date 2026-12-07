const questions = [
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Transfer Markup Language", "Home Tool Markup Language"],
        answer: 0
    },
    {
        question: "Which language is used to style a web page?",
        options: ["HTML", "CSS", "Java", "SQL"],
        answer: 1
    },
    {
        question: "Which keyword declares a block-scoped variable that can be reassigned?",
        options: ["const", "function", "let", "return"],
        answer: 2
    },
    {
        question: "Which HTML tag creates a hyperlink?",
        options: ["<p>", "<div>", "<img>", "<a>"],
        answer: 3
    },
    {
        question: "Which function displays an alert box?",
        options: ["alert()", "print()", "write()", "display()"],
        answer: 0
    }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timer;
let answered = false;

function shuffleQuestions() {
    for (let i = questions.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        let temp = questions[i];
        questions[i] = questions[j];
        questions[j] = temp;
    }
}

function startTimer() {
    clearInterval(timer);
    timeLeft = 15;
    document.getElementById("timer").textContent = timeLeft + " seconds";
    timer = setInterval(function () {
        timeLeft--;
        document.getElementById("timer").textContent = timeLeft + " seconds";
        if (timeLeft === 0) {
            checkAnswer(true);
        }
    }, 1000);
}

function displayQuestion() {
    answered = false;
    let q = questions[currentQuestion];
    document.getElementById("progress").textContent = "Question " + (currentQuestion + 1) + " of " + questions.length;
    document.getElementById("question").textContent = q.question;
    let options = document.getElementById("options");
    options.innerHTML = "";

    for (let i = 0; i < q.options.length; i++) {
        let label = document.createElement("label");
        label.className = "option";
        let radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "answer";
        radio.value = i;
        label.appendChild(radio);
        label.appendChild(document.createTextNode(" " + q.options[i]));
        options.appendChild(label);
    }

    document.getElementById("feedback").textContent = "";
    document.getElementById("submit").hidden = false;
    document.getElementById("next").hidden = true;
}

function checkAnswer(timedOut = false) {
    if (answered) return;
    let selected = document.querySelector('input[name="answer"]:checked');
    let feedback = document.getElementById("feedback");
    let q = questions[currentQuestion];

    if (!selected && !timedOut) {
        feedback.textContent = "Please select an answer.";
        feedback.style.color = "#dc2626";
        return;
    }

    clearInterval(timer);
    answered = true;

    if (timedOut) {
        feedback.textContent = "Time is up! Correct answer: " + q.options[q.answer];
        feedback.style.color = "#dc2626";
    } else if (Number(selected.value) === q.answer) {
        score++;
        feedback.textContent = "Correct!";
        feedback.style.color = "green";
    } else {
        feedback.textContent = "Incorrect! Correct answer: " + q.options[q.answer];
        feedback.style.color = "#dc2626";
    }

    document.querySelectorAll('input[name="answer"]').forEach(function (radio) {
        radio.disabled = true;
    });
    document.getElementById("score").textContent = "Score: " + score + " / " + questions.length;
    document.getElementById("submit").hidden = true;
    document.getElementById("next").hidden = false;
    document.getElementById("next").textContent = currentQuestion === questions.length - 1 ? "Finish Quiz" : "Next Question";
}

function nextQuestion() {
    if (!answered) return;
    currentQuestion++;
    if (currentQuestion < questions.length) {
        displayQuestion();
        startTimer();
    } else {
        clearInterval(timer);
        document.getElementById("quiz").hidden = true;
        document.getElementById("score").textContent = "Quiz completed! Final score: " + score + " / " + questions.length;
        document.getElementById("restart").hidden = false;
    }
}

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    shuffleQuestions();
    document.getElementById("quiz").hidden = false;
    document.getElementById("restart").hidden = true;
    document.getElementById("score").textContent = "Score: 0 / " + questions.length;
    displayQuestion();
    startTimer();
}

startQuiz();
