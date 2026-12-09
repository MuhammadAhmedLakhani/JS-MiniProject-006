
// questions data

var quizQuestions = [
    {
        id: 1,
        question: "HTML stands for?",
        options: [
            "Hyper Text Markup Language",
            "Hyper Text Programming Language",
            "Hyper Text Styling Language",
            "Hyper Text Scripting Language"
        ],
        answer: "Hyper Text Markup Language"
    },
    {
        id: 2,
        question: "Which HTML tag is used to create a hyperlink?",
        options: [
            "a",
            "link",
            "href",
            "hyperlink"
        ],
        answer: "a"
    },
    {
        id: 3,
        question: "Which CSS property is used to change the text color?",
        options: [
            "font-color",
            "text-color",
            "color",
            "background-color"
        ],
        answer: "color"
    },
    {
        id: 4,
        question: "Which CSS property controls the size of text?",
        options: [
            "text-style",
            "font-size",
            "text-size",
            "font-style"
        ],
        answer: "font-size"
    },
    {
        id: 5,
        question: "Inside which HTML element do we put JavaScript?",
        options: [
            "javascript",
            "js",
            "script",
            "code"
        ],
        answer: "script"
    },
    {
        id: 6,
        question: "Which symbol is used for single-line comments in JavaScript?",
        options: [
            "//",
            "/* */",
            "#",
        ],
        answer: "//"
    },
    {
        id: 7,
        question: "Which JavaScript keyword is used to declare a variable?",
        options: [
            "var",
            "int",
            "string",
            "declare"
        ],
        answer: "var"
    },
    {
        id: 8,
        question: "Which CSS property is used to make a website responsive?",
        options: [
            "flex",
            "media-query",
            "@media",
            "responsive"
        ],
        answer: "@media"
    },
    {
        id: 9,
        question: "Which method is used to select an element by its ID in JavaScript?",
        options: [
            "getElementByClass()",
            "getElementById()",
            "querySelectorAll()",
            "selectById()"
        ],
        answer: "getElementById()"
    },
    {
        id: 10,
        question: "Which HTML attribute is used to define inline styles?",
        options: [
            "class",
            "styles",
            "style",
            "font"
        ],
        answer: "style"
    }
];

//getting elements

const questionUI = document.querySelector(".question");
const optionsListUI = document.querySelector(".optionsList");
const nextBtnUI = document.querySelector(".next-btn");
const qCount = document.querySelector(".q-count");
const mainUI = document.querySelector(".main");
const scoreScreenUI = document.querySelector(".score-screen");
const scoreUI = document.querySelector(".score");
const correctUI = document.querySelector(".correct-score");
const wrongUI = document.querySelector(".wrong-score");
const timerUI = document.querySelector(".timer");
//setting initial index
let quizIndex = 0;

//setting score
let score = 0;
//setting correct score
let correctScore = 0;
//setting wrong score
let wrongScore = 0;
let count = 0;

//timer function 
const quizTimer = () => {
    let second = 0;
    let timerID = setInterval(() => {
        second++
        timerUI.innerHTML = `${second}`;
        if (second === 40) {
            console.log("inside if")
            clearInterval(timerID);
            nextBtnUI.disabled = false;
            nextBtnUI.click();
        }
    }, 1000)
    console.log("inside timer --> timer id", timerID)
    return timerID;
}



const quizRender = () => {
   
    //adding Question dynamic
    questionUI.textContent = quizQuestions[quizIndex].question;

    //adding Options dynamic
    let options = quizQuestions[quizIndex].options;

    //disabling next button 

    nextBtnUI.disabled = true;

    //start timer

    let id = quizTimer();


    //adding qCount

    qCount.innerHTML = `${quizIndex + 1}/${quizQuestions.length} `

    //unsetting the pointerEvents
    optionsListUI.style.pointerEvents = "all"


    options.forEach(elem => {
        optionsListUI.innerHTML += `<li>${elem}</li>`
    });


    //finding options
    let quizOptions = optionsListUI.children;

    // setting event on each options
    for (let i = 0; i < quizOptions.length; i++) {
        quizOptions[i].addEventListener("click", (e) => {
            //getting clicked option
            const userResponse = e.target;

            //enabling next button

            nextBtnUI.disabled = false;

            //disabling timer

            clearInterval(id);


            //stopping multiple clicks

            optionsListUI.style.pointerEvents = "none"

            //finding answer
            let quizAnswer = quizQuestions[quizIndex].answer;
            //deciding score
            if (quizAnswer === userResponse.innerHTML) {

                //icnrement  score
                score++
                //icnrement correct score
                correctScore++
                scoreUI.innerHTML = `${score}`
                correctUI.innerHTML = `${correctScore}`
                //changing color
                userResponse.style.backgroundColor = "green";
                userResponse.style.color = "white";
            } else {
                //icnrement wrong score
                wrongScore++
                wrongUI.innerHTML = `${wrongScore}`
                //changing color
                userResponse.style.backgroundColor = "red";
                userResponse.style.color = "white";
            }

        });
    }


}
//initializing rendering states
quizRender()

const nextQuiz = () => {

    //INCREMENTING 
    count++
    quizIndex++

    if (quizIndex < quizQuestions.length) {
        optionsListUI.innerHTML = ""
        quizRender()
    }
    else {

        mainUI.style.display = "none";
        scoreScreenUI.style.display = "block";
    }
}

//setting event on next button
nextBtnUI.addEventListener("click", nextQuiz)











