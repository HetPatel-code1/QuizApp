const quiz = [
    {
        question: "What is the difference between `==` and `===` in JavaScript?",
        options: [
            "Both are the same",
            "`==` checks value equality and `===` checks strict equality",
            "`===` converts the types and compares values",
            "`==` checks reference equality"
        ],
        answer: 2
    },
    {
        question: "How do closures work in JavaScript?",
        options: [
            "They capture local variables for later use",
            "They execute functions in the global scope",
            "They block access to functions",
            "They remove variables from memory"
        ],
        answer: 1
    },
    {
        question: "What is a 'prototype' in JavaScript?",
        options: [
            "A design pattern",
            "A property used for inheritance",
            "A reserved keyword",
            "A built-in function"
        ],
        answer: 2
    },
    {
        question: "What does `Object.freeze()` do?",
        options: [
            "Makes an object and its properties immutable",
            "Deletes all keys in the object",
            "Creates a shallow copy of the object",
            "Changes the object’s type to 'frozen'"
        ],
        answer: 1
    },
    {
        question: "What are `Promises` used for in JavaScript?",
        options: [
            "To handle synchronous operations",
            "To handle asynchronous operations",
            "To create closures",
            "To handle prototype chaining"
        ],
        answer: 2
    },
    {
        question: "What is the use of `Symbol` in JavaScript?",
        options: [
            "To create a private variable",
            "To generate unique keys for object properties",
            "To add constants to an object",
            "To implement inheritance"
        ],
        answer: 2
    },
    {
        question: "Which method is used to call a function with a specific `this` context?",
        options: [
            "bind()",
            "apply()",
            "call()",
            "All of the above"
        ],
        answer: 4
    },
    {
        question: "How does destructuring work in JavaScript?",
        options: [
            "It copies an array or object",
            "It extracts values from arrays or properties from objects",
            "It destructs objects into strings",
            "It freezes the object"
        ],
        answer: 2
    },
    {
        question: "What is a generator function in JavaScript?",
        options: [
            "A function that pauses and resumes execution",
            "A function that always runs in parallel",
            "A pre-defined library function",
            "A function that returns a Promise"
        ],
        answer: 1
    },
    {
        question: "What is event delegation?",
        options: [
            "Assigning an event to a child element",
            "Using a single event listener on a parent element to manage child events",
            "Preventing default event behavior",
            "Stopping event propagation"
        ],
        answer: 2
    },
    {
        question: "What is the difference between `map()` and `forEach()`?",
        options: [
            "`map()` returns a new array, while `forEach()` does not",
            "`map()` is synchronous, while `forEach()` is asynchronous",
            "`forEach()` processes only strings, while `map()` works with arrays",
            "Both are used for string manipulation"
        ],
        answer: 1
    },
    {
        question: "What is hoisting in JavaScript?",
        options: [
            "Loading all variables and functions at the top of the code",
            "Automatically calling functions during runtime",
            "Reordering code statements",
            "Sharing variables across scripts"
        ],
        answer: 1
    },
    {
        question: "What is currying in JavaScript?",
        options: [
            "Breaking down a function into smaller functions",
            "Combining multiple functions into one",
            "Rewriting functions as synchronous",
            "Blocking the propagation of events"
        ],
        answer: 1
    },
    {
        question: "How does the `async` keyword work in JavaScript?",
        options: [
            "It creates closures automatically",
            "It defines a function that returns a Promise",
            "It pauses code execution indefinitely",
            "It works only with generators"
        ],
        answer: 2
    },
    {
        question: "What is the `Event Loop` in JavaScript?",
        options: [
            "A function that runs in a loop",
            "The mechanism that handles asynchronous operations",
            "An infinite loop to check events",
            "An external library for events"
        ],
        answer: 2
    },
    {
        question: "What is the main difference between shallow copy and deep copy in JavaScript?",
        options: [
            "Shallow copy clones nested objects, deep copy does not",
            "Deep copy duplicates nested objects, shallow copy does not",
            "Both perform the same operation",
            "Shallow copy does not exist in JavaScript"
        ],
        answer: 2
    },
    {
        question: "What does `Array.prototype.reduce()` do?",
        options: [
            "Applies a function to each element and reduces it to a single value",
            "Removes all duplicate values from an array",
            "Converts all elements to strings",
            "Combines all elements without any operations"
        ],
        answer: 1
    },
    {
        question: "What does the `typeof` operator do in JavaScript?",
        options: [
            "Checks the type of a value",
            "Checks the length of a string",
            "Converts a value into a string",
            "Compares data types"
        ],
        answer: 1
    },
    {
        question: "What are WeakMaps in JavaScript?",
        options: [
            "Maps with only primitive keys",
            "Collections of key-value pairs where keys are weakly referenced objects",
            "Maps that cannot store objects",
            "Built-in maps for encryption"
        ],
        answer: 2
    },
    {
        question: "What is a 'callback' in JavaScript?",
        options: [
            "A string passed to a function",
            "A function passed as an argument to another function",
            "A variable storing a function",
            "A library function for error handling"
        ],
        answer: 2
    },
    {
        question: "What is the purpose of `Promise.all()`?",
        options: [
            "To run promises sequentially",
            "To wait for all promises to resolve or any to reject",
            "To create a new Promise",
            "To catch rejected promises only"
        ],
        answer: 2
    },
    {
        question: "What is the purpose of `Object.assign()`?",
        options: [
            "To copy properties from one or more objects into a target object",
            "To overwrite object properties with default values",
            "To create immutable objects",
            "To assign data types to properties"
        ],
        answer: 1
    },
    {
        question: "What is the use of the `setTimeout` method?",
        options: [
            "To pause code execution indefinitely",
            "To execute a function after a specified delay",
            "To repeat a function at regular intervals",
            "To clear asynchronous events"
        ],
        answer: 2
    },
    {
        question: "What is the difference between synchronous and asynchronous code?",
        options: [
            "Synchronous code runs line by line, asynchronous code may not",
            "Asynchronous code runs faster than synchronous",
            "Synchronous is only for browsers, asynchronous for servers",
            "Asynchronous always creates threads"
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

// function previous() {
//     if (currentIndex > 0) {
//         currentIndex--;
//         loadQuestion();
//         showscore1();
//     }
// }

const timer = document.getElementById("time");
let timeInMinutes = quiz.length/2;
let timeInSeconds = timeInMinutes * 60;

function showscore1() {
    live_score.innerHTML = `Live Score: ${score} out of ${quiz.length}`;
}

loadQuestion();
showscore1(); 
