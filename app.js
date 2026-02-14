let currentProblem = null;
let score = 0;
let total = 0;

// Disable submit on page load
window.onload = function () {
    document.getElementById("submitBtn").disabled = true;
};

// Enable/disable submit button based on input
document.getElementById("answer").addEventListener("input", function () {
    const submitBtn = document.getElementById("submitBtn");
    submitBtn.disabled = this.value.trim() === "";
});

function generateNumber(level) {
    if (level == 1) return Math.floor(Math.random() * 10);        // 0–9
    if (level == 2) return Math.floor(Math.random() * 100);       // 0–99
    if (level == 3) return Math.floor(Math.random() * 1000);      // 0–999
}


function generateProblem() {
    const level = parseInt(document.getElementById("level").value);
    const a = generateNumber(level);
    const b = generateNumber(level);
    const ops = ["+", "-", "*"];
    const op = ops[Math.floor(Math.random() * ops.length)];

    return {
        a,
        b,
        op,
        question: `${a} ${op} ${b}`,
        answer: eval(`${a} ${op} ${b}`)
    };
}

function nextProblem() {
    currentProblem = generateProblem();
    document.getElementById("problem").innerText = currentProblem.question;
    document.getElementById("feedback").innerText = "";
    document.getElementById("answer").value = "";
    document.getElementById("submitBtn").disabled = true;
}

function submitAnswer() {
    if (!currentProblem) return;

    const userAnswer = parseInt(document.getElementById("answer").value);
    total++;

    const scoreBox = document.getElementById("score");

    if (userAnswer === currentProblem.answer) {
        score++;
        document.getElementById("feedback").innerText = "Correct!";
        document.getElementById("feedback").style.color = "green";

        // Add green fade
        scoreBox.classList.add("score-correct");
        setTimeout(() => scoreBox.classList.remove("score-correct"), 3000);

    } else {
        document.getElementById("feedback").innerText =
            `Wrong. Correct answer: ${currentProblem.answer}`;
        document.getElementById("feedback").style.color = "red";

        // Add red fade
        scoreBox.classList.add("score-wrong");
        setTimeout(() => scoreBox.classList.remove("score-wrong"), 3000);
    }

    scoreBox.innerText = `Score: ${score} / ${total}`;
    nextProblem();
}