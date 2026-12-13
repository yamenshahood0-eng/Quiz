const startScreen = document.getElementById("startScreen");
const startBtn = document.getElementById("startBtn");
const quizScreen = document.getElementById("quizScreen");
const currentNumber = document.getElementById("currentNumber");
const Score = document.getElementById("liveScore");
const nextBtn = document.getElementById("nextBtn");
const resultScreen = document.getElementById("resultScreen");
const restartBtn = document.getElementById("restartBtn");
const questionText = document.getElementById("questionText");
const optionone = document.getElementById("optionone");
const optiontow = document.getElementById("optiontow");
const optionthree = document.getElementById("optionthree");
const optionfour = document.getElementById("optionfour");
const option = document.querySelectorAll(".option")
const finalScore = document.getElementById("finalScore");
const result__message = document.getElementById("resultMessage");
const progressBar = document.getElementById("progressBar");
const Time = document.getElementById("Time");
const toast = document.getElementById("toast");
const question = [
    {
        question: "ما هو الكوكب الاكبر في المجموعة الشمسية",
        option: ["الارض", "المريخ", "المشتري", "زحل"],
        answer: "المشتري"
    },
    {
        question: "ما هي عاصمة اليابان",
        option: ["بكين", "طوكيو", "سيول", "بانكوك"],
        answer: "طوكيو"
    },
    {
        question: "كم عدد قارات العالم",
        option: ["خمسة", "ستة", "سبعة", "ثمانية"],
        answer: "سبعة"
    },
    {
        question: "من مؤلف رواية البؤساء",
        option: ["هوغو", "شكسبير", "تولستوي", "ديكنز"],
        answer: "هوغو"
    },
    {
        question: "أفضل لاعب في العالم",
        option: ["نيمار", "رونالدينهو", "مارادونا", "ميسي"],
        answer: "ميسي"
    }
]
function rest() {
    optionone.style.background = "#fff"
    optiontow.style.background = "#fff"
    optionthree.style.background = "#fff"
    optionfour.style.background = "#fff"
    optionone.style.color = "black";
    optiontow.style.color = "black";
    optionthree.style.color = "black";
    optionfour.style.color = "black";
    option.forEach(btn => {
        btn.disabled = false;
    })
    nextBtn.disabled = true;

}
function c() {
    if (count == 1) {
        progressBar.style.width = "40%";
    }
    if (count == 2) {
        progressBar.style.width = "60%";
    }
    if (count == 3) {
        progressBar.style.width = "80%";
    }
    if (count == 4) {
        progressBar.style.width = "100%";
    }

}
let score = 0;
let count = 1;
let time = 15;
let counttime = 15;
function resultmessage() {
    if (score <= 1) {
        result__message.textContent = "فاشل";
    }
    else if (score == 2) { result__message.textContent = "شد حالك"; }
    else if (score == 3) { result__message.textContent = "بيطلع احسن"; }
    else if (score == 4) { result__message.textContent = "عفية"; }
    else if (score == 5) { result__message.textContent = "خاتمها"; }
    return;
}
nextBtn.addEventListener("click", () => {
    toast.style.display = "none";
    c();
    if (count == 5) {
        currentNumber.textContent = 5;
        quizScreen.classList.add("hidden");
        resultScreen.classList.remove("hidden");
        finalScore.textContent = score;
        resultmessage();
    }
    if (count == 4) {
        nextBtn.textContent = "Result";
    }
    count += 1;
    currentNumber.textContent = count;
    questionText.textContent = question[count - 1].question;
    optionone.textContent = question[count - 1].option[0];
    optiontow.textContent = question[count - 1].option[1];
    optionthree.textContent = question[count - 1].option[2];
    optionfour.textContent = question[count - 1].option[3];
    rest();


})
function win() {
    score++;
    Score.textContent = score
    event.currentTarget.style.background = "green";
    event.currentTarget.style.color = "#fff";
    option.forEach(btn => {
        btn.disabled = true;
    })
    toast.textContent = "برافووو";
    toast.style.display = "flex";
    toast.style.background = "#1f9d6b";
    toast.style.border = "#1f9d6b";
    setTimeout(() => {
        toast.style.display = "none";
    }, 600)

}
function lose() {
    event.currentTarget.style.background = "red";
    event.currentTarget.style.color = "#fff";
    if (count == 1) {
        optionthree.style.background = "green";
        optionthree.style.color = "#fff";
    }
    else if (count == 2) {
        optiontow.style.background = "green";
        optiontow.style.color = "#fff";
    }
    else if (count == 3) {
        optionthree.style.background = "green";
        optionthree.style.color = "#fff";
    }
    else if (count == 4) {
        optionone.style.background = "green";
        optionone.style.color = "#fff";
    }
    else if (count == 5) {
        optionfour.style.background = "green";
        optionfour.style.color = "#fff";
    }
    option.forEach(btn => {
        btn.disabled = true;
    })
    toast.textContent = "!oops";
    toast.style.background = "#d64545";
    toast.style.display = "flex";
    setTimeout(() => {
        toast.style.display = "none";
    }, 600)
}

option.forEach((btn) => {
    btn.addEventListener("click", (event) => {
        nextBtn.disabled = false;
        if (count == 1) {
            if (event.currentTarget.textContent == question[0].answer) {
                win();
            }
            else {
                lose();
            }
        }
        else if (count == 2) {
            if (event.currentTarget.textContent == question[1].answer) {
                win();
            }
            else {
                lose();

            }
        }
        else if (count == 3) {
            if (event.currentTarget.textContent == question[2].answer) {
                win();
            }
            else {
                lose();
            }
        }
        else if (count == 4) {
            if (event.currentTarget.textContent == question[3].answer) {
                win();
            }
            else {
                lose();
            }
        }
        else if (count == 5) {
            if (event.currentTarget.textContent == question[4].answer) {
                win();
            }
            else {
                lose();
            }
        }

    })
})
startBtn.addEventListener("click", () => {

    startScreen.style.display = "none";
    quizScreen.classList.remove("hidden");
    questionText.textContent = question[0].question;
    optionone.textContent = question[0].option[0];
    optiontow.textContent = question[0].option[1];
    optionthree.textContent = question[0].option[2];
    optionfour.textContent = question[0].option[3];


    for (let i = 1; i <= 15; i++) {
        setTimeout(() => {
            counttime = 15 - i;
            time--;
            Time.textContent = time;

            if (counttime == 0) {
                finalScore.textContent = score;
                resultmessage();
                resultScreen.classList.remove("hidden");
                quizScreen.classList.add("hidden");
            }
        }, i * 1000)

    }




})
restartBtn.addEventListener("click", () => {
    nextBtn.textContent = "السؤال التالي";
    startScreen.style.display = "flex";
    resultScreen.classList.add("hidden");
    currentNumber.textContent = 1;
    score = 0;
    count = 1;
    rest();
    Score.textContent = "0";
    progressBar.style.width = "20%";
    time = 15;
    Time.textContent = 15;

})