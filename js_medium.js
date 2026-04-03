const quiz = [
    {
        question: "What is the difference between `let` and `var` in JavaScript?",
        options: [
            "`let` is block-scoped while `var` is function-scoped",
            "`let` can only be used inside loops",
            "`var` supports strict mode while `let` does not",
            "There is no difference"
        ],
        answer: 1
    },
    {
        question: "How can you create an array in JavaScript?",
        options: [
            "Using square brackets `[]`",
            "Using the `Array()` constructor",
            "Using the `new Array()` keyword",
            "All of the above"
        ],
        answer: 4
    },
    {
        question: "What is the purpose of the `Array.prototype.map()` method?",
        options: [
            "To filter elements in an array",
            "To transform each element and return a new array",
            "To add elements to an array",
            "To combine arrays into one"
        ],
        answer: 2
    },
    {
        question: "How do you check if a variable is an array in JavaScript?",
        options: [
            "Using the `typeof` operator",
            "Using `Array.isArray()`",
            "Using the `instanceof` operator",
            "Both `Array.isArray()` and `instanceof`"
        ],
        answer: 4
    },
    {
        question: "What does the `includes()` method do in JavaScript?",
        options: [
            "Checks if an array includes a certain value",
            "Finds the index of a value in an array",
            "Adds new values to an array",
            "Splits an array into smaller parts"
        ],
        answer: 1
    },
    {
        question: "What is the difference between `slice()` and `splice()`?",
        options: [
            "`slice()` modifies the original array, while `splice()` does not",
            "`splice()` modifies the array, while `slice()` creates a shallow copy",
            "Both modify the original array",
            "Both return a new array and keep the original intact"
        ],
        answer: 2
    },
    {
        question: "What does the `parseInt()` function do?",
        options: [
            "Converts a string to a floating-point number",
            "Parses a string and returns an integer",
            "Converts an integer to a string",
            "Rounds off a decimal number"
        ],
        answer: 2
    },
    {
        question: "What will the following code output? `console.log(typeof null);`",
        options: [
            "`null`",
            "`object`",
            "`undefined`",
            "`string`"
        ],
        answer: 2
    },
    {
        question: "What is the default value of the `this` keyword in the global scope?",
        options: [
            "The global object (`window` in browsers)",
            "`undefined`",
            "`null`",
            "An empty object"
        ],
        answer: 1
    },
    {
        question: "What does `Array.prototype.filter()` do?",
        options: [
            "Filters elements from an array based on a condition and returns a new array",
            "Sorts the array in ascending order",
            "Reverses the order of elements in an array",
            "Finds the index of elements in an array"
        ],
        answer: 1
    },
    {
        question: "What does the `isNaN()` function check for?",
        options: [
            "If a number is infinite",
            "If a value is NaN (Not-a-Number)",
            "If a number is an integer",
            "If a value is a string"
        ],
        answer: 2
    },
    {
        question: "What is the difference between a function declaration and a function expression?",
        options: [
            "Function declarations are hoisted, while function expressions are not",
            "Function expressions are hoisted, while function declarations are not",
            "Function declarations do not require a name, while function expressions do",
            "There is no difference"
        ],
        answer: 1
    },
    {
        question: "What does the `reduce()` method return if the array is empty and no initial value is provided?",
        options: [
            "0",
            "`undefined`",
            "An empty array",
            "An error"
        ],
        answer: 4
    },
    {
        question: "What is the `typeof` operator used for?",
        options: [
            "To check the data type of a variable",
            "To cast a variable to a different data type",
            "To create a new data type",
            "To compare two variables"
        ],
        answer: 1
    },
    {
        question: "What does the `every()` method do?",
        options: [
            "Checks if all elements in an array pass a test",
            "Returns the last element of an array",
            "Concatenates multiple arrays into one",
            "Creates a copy of the array"
        ],
        answer: 1
    },
    {
        question: "What is the use of the `bind()` method in JavaScript?",
        options: [
            "Creates a new function with a bound `this` value",
            "Executes a function immediately with a specific `this` value",
            "Applies a list of arguments to a function",
            "Returns an array of all function parameters"
        ],
        answer: 1
    },
    {
        question: "What does the `console.table()` method do?",
        options: [
            "Displays data in a table format in the console",
            "Logs data with a timestamp",
            "Sorts an array and logs the result",
            "Creates an empty table in the DOM"
        ],
        answer: 1
    },
    {
        question: "Which method is used to find the first index of a value in an array?",
        options: [
            "`includes()`",
            "`indexOf()`",
            "`findIndex()`",
            "`filter()`"
        ],
        answer: 2
    },
    {
        question: "What does the `spread operator (...)` do?",
        options: [
            "Copies elements from one array to another",
            "Expands an array or object into individual elements",
            "Filters elements from an array",
            "Converts an array into a string"
        ],
        answer: 2
    },
    {
        question: "What is the purpose of the `Object.keys()` method?",
        options: [
            "Returns an array of the keys of an object",
            "Returns an array of the values of an object",
            "Adds new properties to an object",
            "Deletes properties from an object"
        ],
        answer: 1
    },
    {
        question: "How can you prevent the default action of an event in JavaScript?",
        options: [
            "Using `stopPropagation()`",
            "Using `preventDefault()`",
            "Using `return false`",
            "Using `stopEvent()`"
        ],
        answer: 2
    },
    {
        question: "What is the purpose of `JSON.stringify()`?",
        options: [
            "To parse a JSON string into an object",
            "To convert a JavaScript object into a JSON string",
            "To validate a JSON string",
            "To extract keys from a JSON object"
        ],
        answer: 2
    },
    {
        question: "What does the `find()` method do in JavaScript?",
        options: [
            "Finds the first element in an array that satisfies a condition",
            "Returns all elements matching a condition",
            "Sorts elements in an array",
            "Creates a deep copy of an array"
        ],
        answer: 1
    },
    {
        question: "What does the `nullish coalescing operator (??)` do?",
        options: [
            "Checks if a variable is null or undefined",
            "Returns the right-hand operand if the left-hand operand is null or undefined",
            "Returns true if both operands are null",
            "Throws an error if a variable is undefined"
        ],
        answer: 2
    },
    {
        question: "What is the result of `0.1 + 0.2 === 0.3` in JavaScript?",
        options: [
            "`true`",
            "`false`",
            "`undefined`",
            "`NaN`"
        ],
        answer: 2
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
let timeInMinutes = quiz.length;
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
