let currentQuestion = 0;
let score = 0;
let selectedOption = "";

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const resultEl = document.getElementById("result");

function loadQuestion() {
    let currentQuiz = quizData[currentQuestion];

    questionEl.innerText = currentQuiz.question;
    optionsEl.innerHTML = "";

    currentQuiz.options.forEach(option => {
        const div = document.createElement("div");
        div.innerText = option;
        div.classList.add("option");

        div.addEventListener("click", () => {
            document.querySelectorAll(".option").forEach(opt =>
                opt.classList.remove("selected")
            );

            div.classList.add("selected");
            selectedOption = option;
        });

        optionsEl.appendChild(div);
    });
}

nextBtn.addEventListener("click", () => {
    if (selectedOption === quizData[currentQuestion].answer) {
        score++;
    }

    selectedOption = "";
    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        document.getElementById("quiz").style.display = "none";
        resultEl.innerHTML = `Your Exam Completed! <br> Score: ${score}/${quizData.length}`;
    }
});

loadQuestion();