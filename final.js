/* =================================
   THE LAST PAGE — ENVELOPE REVEAL
================================= */

const finalLocked = document.getElementById("final-locked");
const finalLetter = document.getElementById("final-letter");

let finalUnlocked = false;

function checkFinalUnlock() {

    const quizCompleted =
        localStorage.getItem("quizCompleted") === "true";

    const cakeWishMade =
        localStorage.getItem("cakeWishMade") === "true";

    if (quizCompleted && cakeWishMade && !finalUnlocked) {

        finalUnlocked = true;

        // Start envelope animation
        finalLocked.classList.add("unlocking");

        // Open the letter after the envelope animation
        setTimeout(() => {

            finalLocked.hidden = true;
            finalLetter.hidden = false;

            finalLetter.classList.add("opening");

            finalLetter.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }, 1500);
    }
}

window.addEventListener("quizCompleted", checkFinalUnlock);
window.addEventListener("cakeWishMade", checkFinalUnlock);

checkFinalUnlock();