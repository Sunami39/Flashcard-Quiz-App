
const flashcards = [
    {
        question: "What is HTML?",
        answer: "HTML stands for HyperText Markup Language. It is used to create web page structure."
    },
    {
        question: "What is CSS?",
        answer: "CSS stands for Cascading Style Sheets. It is used to style web pages."
    },
    {
        question: "What is JavaScript?",
        answer: "JavaScript is a programming language used to make websites interactive."
    },
    {
        question: "What is an Array?",
        answer: "An Array is a data structure used to store multiple values in a single variable."
    },
    {
        question: "What is a Function?",
        answer: "A Function is a reusable block of code that performs a specific task."
    }
];

let currentCard = 0;
let score = 0;
let answeredCards = [];

const question = document.getElementById("question");
const answer = document.getElementById("answer");
const cardNumber = document.getElementById("cardNumber");
const scoreDisplay = document.getElementById("score");
const flipBtn = document.getElementById("flipBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const correctBtn = document.getElementById("correctBtn");
const message = document.getElementById("message");

function displayCard() {
    question.textContent = flashcards[currentCard].question;
    answer.textContent = flashcards[currentCard].answer;

    answer.classList.add("hidden");
    flipBtn.textContent = "Show Answer";

    cardNumber.textContent =
        `Card ${currentCard + 1} of ${flashcards.length}`;

    scoreDisplay.textContent = `Score: ${score}`;
    message.textContent = "";
}

flipBtn.addEventListener("click", function () {
    answer.classList.toggle("hidden");

    if (answer.classList.contains("hidden")) {
        flipBtn.textContent = "Show Answer";
    } else {
        flipBtn.textContent = "Hide Answer";
    }
});

nextBtn.addEventListener("click", function () {
    if (currentCard < flashcards.length - 1) {
        currentCard++;
        displayCard();
    } else {
        message.textContent = "You have reached the last card!";
    }
});

prevBtn.addEventListener("click", function () {
    if (currentCard > 0) {
        currentCard--;
        displayCard();
    } else {
        message.textContent = "This is the first card!";
    }
});

correctBtn.addEventListener("click", function () {
    if (!answeredCards.includes(currentCard)) {
        score++;
        answeredCards.push(currentCard);
        scoreDisplay.textContent = `Score: ${score}`;
        message.textContent = "Correct! Great job!";
    } else {
        message.textContent = "You already scored on this card!";
    }
});

displayCard();
