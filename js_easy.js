const quiz = [
    {
        question: "What is the correct syntax to print something in JavaScript?",
        options: [
            "print('Hello');",
            "echo 'Hello';",
            "console.log('Hello');",
            "System.out.println('Hello');"
        ],
        answer: 3
    },
    {
        question: "Which company developed JavaScript?",
        options: [
            "Microsoft",
            "Netscape",
            "Google",
            "Mozilla"
        ],
        answer: 2
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: [
            "var",
            "int",
            "string",
            "letvar"
        ],
        answer: 1
    },
    {
        question: "How do you write comments in JavaScript?",
        options: [
            "/* This is a comment */",
            "// This is a comment",
            "` This is a comment",
            "# This is a comment"
        ],
        answer: 2
    },
    {
        question: "What does `NaN` stand for in JavaScript?",
        options: [
            "Not-a-Name",
            "Number-at-Null",
            "Number-as-Name",
            "Not-a-Number"
        ],
        answer: 4
    },
    {
        question: "Which symbol is used for assignment in JavaScript?",
        options: [
            "=",
            "==",
            "===",
            ":="
        ],
        answer: 1
    },
    {
        question: "What is the correct way to declare a function in JavaScript?",
        options: [
            "function myFunction() {}",
            "def myFunction() {}",
            "func myFunction() {}",
            "declare myFunction() {}"
        ],
        answer: 1
    },
    {
        question: "Which method is used to combine two arrays in JavaScript?",
        options: [
            "concat()",
            "combine()",
            "join()",
            "merge()"
        ],
        answer: 1
    },
    {
        question: "What will `typeof []` return?",
        options: [
            "`array`",
            "`object`",
            "`list`",
            "`undefined`"
        ],
        answer: 2
    },
    {
        question: "Which method is used to remove the last element of an array?",
        options: [
            "pop()",
            "push()",
            "shift()",
            "remove()"
        ],
        answer: 1
    },
    {
        question: "Which operator is used to compare both value and type?",
        options: [
            "==",
            "===",
            "<=",
            "<>"
        ],
        answer: 2
    },
    {
        question: "How do you call a function named `myFunction`?",
        options: [
            "`call myFunction;`",
            "`myFunction();`",
            "`myFunction;`",
            "`execute(myFunction);`"
        ],
        answer: 2
    },
    {
        question: "Which method converts a string to lowercase?",
        options: [
            "toLowerCase()",
            "toLower()",
            "makeLower()",
            "lower()"
        ],
        answer: 1
    },
    {
        question: "Which keyword is used to stop an infinite loop?",
        options: [
            "stop",
            "exit",
            "break",
            "return"
        ],
        answer: 3
    },
    {
        question: "Which symbol is used for comments in a single line?",
        options: [
            "`<!-- -->`",
            "`/* */`",
            "`//`",
            "`#`"
        ],
        answer: 3
    },
    {
        question: "What is the correct way to write an `if` statement in JavaScript?",
        options: [
            "if (x == 5)",
            "if x = 5:",
            "if x == 5 then",
            "if {x = 5}"
        ],
        answer: 1
    },
    {
        question: "What is the correct way to declare an array in JavaScript?",
        options: [
            "var arr = []",
            "array arr = []",
            "let arr = {}",
            "arr := []"
        ],
        answer: 1
    },
    {
        question: "Which method is used to add new elements to the end of an array?",
        options: [
            "append()",
            "push()",
            "add()",
            "extend()"
        ],
        answer: 2
    },
    {
        question: "What does `console.log()` do?",
        options: [
            "Creates a log file",
            "Executes external code",
            "Prints output to the console",
            "Saves data to local storage"
        ],
        answer: 3
    },
    {
        question: "What does `isFinite()` check for?",
        options: [
            "If a number is finite",
            "If a number is positive",
            "If a number is zero",
            "If a number is undefined"
        ],
        answer: 1
    },
    {
        question: "What is the purpose of the `Math.random()` method?",
        options: [
            "To generate a random number",
            "To calculate the square root of a number",
            "To round off numbers",
            "To get a random index in an array"
        ],
        answer: 1
    },
    {
        question: "What is `null` in JavaScript?",
        options: [
            "A string value",
            "A special object value meaning 'no value'",
            "A number value",
            "Undefined"
        ],
        answer: 2
    },
    {
        question: "What does `JSON.parse()` do?",
        options: [
            "Parses a JSON string into a JavaScript object",
            "Converts a JavaScript object into JSON",
            "Finds keys in a JSON object",
            "Creates JSON from a string"
        ],
        answer: 1
    },
    {
        question: "What will `console.log(2 + '2');` output?",
        options: [
            "`4`",
            "`22`",
            "`undefined`",
            "`NaN`"
        ],
        answer: 2
    },
    {
        question: "How do you create a constant variable in JavaScript?",
        options: [
            "const x = 10;",
            "constant x = 10;",
            "let x = 10;",
            "var x = 10;"
        ],
        answer: 1
    }
];


const question = document.getElementById("question");
const optionButtons = document.querySelectorAll(".ans");
const live_score = document.getElementById("score");
const clear = document.getElementById("answer-buttons");
const play = document.getElementById("next-btn");
let currentIndex = 0;
let score = 0;
let selectedAnswer = null;
//show the que and option
function loadQuestion() {
    if (currentIndex >= quiz.length) {
        //show final score
        clear.innerHTML = ``
        live_score.textContent = ``
        question.innerHTML = `Your Total Score is: ${score} out of ${quiz.length}`;
        play.innerHTML = `Play Again`
        play.addEventListener('click', () => {
            window.location.href = "select.html";
        });
        return;
    }
    //show the que with que no
    const currentQuestion = quiz[currentIndex];
    question.textContent = `${currentIndex + 1}. ` + currentQuestion.question;

    //show the option
    optionButtons.forEach((button, index) => {
        button.textContent = currentQuestion.options[index];
        button.classList.remove("selected", "correct", "incorrect");
        button.disabled = false;
        button.onclick = () => selectAnswer(index + 1, button);
    });

    // selectedAnswer = null;
}
function selectAnswer(index, button) {
    // if (selectedAnswer !== null) return;
    selectedAnswer = index;
    optionButtons.forEach(btn => btn.disabled = true);
    button.classList.add("selected");

    if (selectedAnswer === quiz[currentIndex].answer) {
        button.classList.add("correct");
        score++;
    } else {
        optionButtons[quiz[currentIndex].answer - 1].classList.add("correct");
        button.classList.add("incorrect");
    }
    //live score
    showscore1();
}
function next() {
    // if (selectedAnswer === null) {
    //     alert("Please choose an answer!");
    //     return;
    // }
    currentIndex++;
    loadQuestion();
    //score update to next que
    showscore1();
}

const timer = document.getElementById("time");
let timeInMinutes = quiz.length/2;
let timeInSeconds = timeInMinutes * 60;
let time_f = () => {
    if (timeInSeconds > 0) {
        let minutes = Math.floor(timeInSeconds / 60);
        let seconds = timeInSeconds % 60;
        timer.style.color = "green";
        timer.textContent = `Your time is ${minutes}:${seconds < 10 ? '0' + seconds : seconds}`;
        timeInSeconds--;
    }
    else {
        timer.textContent = `Time over`;
        timer.style.color = "red";
        clear.innerHTML = `Your quzi time is over. you start quzi again ! than click play again `
        optionButtons.forEach(btn => btn.disabled = true);
        play.innerHTML = `Play Again`
        question.innerHTML = `Your Total Score is: ${score} out of ${quiz.length}`;
        play.addEventListener('click', () => {
            window.location.href = "select.html"
        });
    }
};
setInterval(time_f, 1000);
function showscore1() {
    live_score.innerHTML = `Live Score: ${score} out of ${quiz.length}`;
}
loadQuestion();
showscore1(); 
