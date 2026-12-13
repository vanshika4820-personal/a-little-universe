/* =================================
   A LITTLE QUIZ FOR YOU, BB ♡
================================= */

const quizQuestions = [
    {
        question: "What was the very first thing you texted me?",
        options: [
            "Hey, what's up?",
            "Hi, do I know you?",
            "Hello, fresher!",
            "Who are you?"
        ],
        answer: 1,
        feedback: "HAHA. AND THAT'S HOW THIS WHOLE THING STARTED. ♡"
    },
    {
        question: "What was I initially interested in when I approached you?",
        options: [
            "A music collaboration",
            "A college assignment",
            "VIT Harmony",
            "A guitar lesson"
        ],
        answer: 2,
        feedback: "LOOK WHERE THAT LITTLE CONVERSATION BROUGHT US. 🥹"
    },
    {
        question: "Where were you when I asked you to come meet me on September 11?",
        options: [
            "In your hostel room",
            "At the park with your guitar",
            "At the canteen",
            "In the music room"
        ],
        answer: 1,
        feedback: "YOU ACTUALLY SHOWED UP. YOU HAVE NO IDEA HOW MUCH THAT MEANT TO ME. ♡"
    },
    {
        question: "On what date did we officially become us?",
        options: [
            "11 September 2025",
            "1 October 2025",
            "22 September 2025",
            "19 December 2025"
        ],
        answer: 2,
        feedback: "22.09.2025. ONE OF MY FAVOURITE DATES, EVER. ❤️"
    },
    {
        question: "When did we share our first kiss?",
        options: [
            "22 September 2025",
            "1 October 2025",
            "11 September 2025",
            "19 October 2025"
        ],
        answer: 1,
        feedback: "01.10.2025. AND I WOULD RELIVE THAT MOMENT A THOUSAND TIMES. ♡"
    }
];

let currentQuestion = 0;
let quizScore = 0;
let answered = false;

const quizQuestion = document.getElementById("quiz-question");
const quizOptions = document.getElementById("quiz-options");
const quizProgress = document.getElementById("quiz-progress");
const quizProgressFill = document.getElementById("quiz-progress-fill");
const quizFeedback = document.getElementById("quiz-feedback");
const quizNext = document.getElementById("quiz-next");
const quizContent = document.getElementById("quiz-content");
const quizResult = document.getElementById("quiz-result");
const quizResultTitle = document.getElementById("quiz-result-title");
const quizResultMessage = document.getElementById("quiz-result-message");
const quizRestart = document.getElementById("quiz-restart");


function loadQuestion() {

    answered = false;

    const question = quizQuestions[currentQuestion];

    quizQuestion.textContent = question.question;

    quizOptions.innerHTML = "";
    quizFeedback.textContent = "";
    quizNext.hidden = true;

    quizProgress.textContent =
        `QUESTION ${String(currentQuestion + 1).padStart(2, "0")} / 05`;

    quizProgressFill.style.width =
        `${((currentQuestion + 1) / quizQuestions.length) * 100}%`;

    question.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "quiz-option";
        button.textContent = option;

        button.addEventListener("click", () => {
            selectAnswer(index, button);
        });

        quizOptions.appendChild(button);
    });
}


function selectAnswer(selectedIndex, selectedButton) {

    if (answered) return;

    answered = true;

    const question = quizQuestions[currentQuestion];
    const allOptions = document.querySelectorAll(".quiz-option");

    allOptions.forEach(button => {
        button.disabled = true;
    });

    if (selectedIndex === question.answer) {

        quizScore++;

        selectedButton.classList.add("correct");

        quizFeedback.textContent = question.feedback;

    } else {

        selectedButton.classList.add("wrong");

        allOptions[question.answer].classList.add("correct");

        quizFeedback.textContent =
            "NOT QUITE, BB. YOU'LL HAVE TO HEAR THIS STORY FROM ME AGAIN. 😭";
    }

    quizNext.hidden = false;
}


function showQuizResult() {

    quizContent.hidden = true;
    quizResult.hidden = false;

    quizResult.classList.remove("perfect-score");

    if (quizScore === 5) {

        quizResult.classList.add("perfect-score");

        quizResultTitle.textContent = "FIVE FOR FIVE. MY FAVOURITE PERSON.";

        quizResultMessage.innerHTML =
            `<span class="perfect-score-label">★ PERFECT SCORE ★</span>
            <br><br>
            You remember all the little details.
            The dates, the conversations, the beginnings.
            <br><br>
            But my favourite part isn't that you got every answer right.
            It's that all those little moments somehow led me to you.
            <br><br>
            And if I could go back and live this story all over again,
            I'd still want it to be you.
            <br><br>
            <span class="quiz-love-note">Happy 20th, my bbu. I love you. ♡</span>`;

    } else if (quizScore >= 3) {

        quizResultTitle.textContent = "YOU KNOW OUR STORY!";

        quizResultMessage.innerHTML =
            `Not bad at all, mister. ❤️
            <br><br>
            There are still little details to rediscover,
            and a whole lifetime of memories waiting for us.
            <br><br>
            I hope we keep making them together. ♡`;

    } else {

        quizResultTitle.textContent = "WE NEED A STORYTIME SESSION!";

        quizResultMessage.innerHTML =
            `Looks like someone needs a little revision. 😭
            <br><br>
            Luckily, I'm always happy to relive our favourite memories with you.
            <br><br>
            Don't worry. I love you anyway, silly. ♡`;
    }

    quizResultMessage.innerHTML +=
        `<br><br><strong>YOUR SCORE: ${quizScore} / 5</strong>`;
        localStorage.setItem("quizCompleted", "true");
        window.dispatchEvent(new Event("quizCompleted"));
}


quizNext.addEventListener("click", () => {

    currentQuestion++;

    if (currentQuestion < quizQuestions.length) {
        loadQuestion();
    } else {
        showQuizResult();
    }
});


quizRestart.addEventListener("click", () => {

    currentQuestion = 0;
    quizScore = 0;

    quizResult.hidden = true;
    quizContent.hidden = false;

    loadQuestion();
});


loadQuestion();