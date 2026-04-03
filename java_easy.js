const quiz = [
    {
        question: "What is the size of an int in Java?",
        options: ["4 bytes", "8 bytes", "2 bytes", "1 byte"],
        answer: 1
    },
    {
        question: "Which keyword is used to inherit a class in Java?",
        options: ["extends", "implements", "inherits", "super"],
        answer: 1
    },
    {
        question: "Which method is used to get the length of a string in Java?",
        options: ["length()", "size()", "getLength()", "count()"],
        answer: 1
    },
    {
        question: "What is the default value of a boolean variable in Java?",
        options: ["true", "false", "null", "0"],
        answer: 2
    },
    {
        question: "Which operator is used to concatenate strings in Java?",
        options: ["+", "&", ".", "*"],
        answer: 1
    },
    {
        question: "Which loop is guaranteed to execute at least once in Java?",
        options: ["while", "do-while", "for", "foreach"],
        answer: 2
    },
    {
        question: "Which keyword is used to prevent inheritance of a class in Java?",
        options: ["static", "final", "abstract", "protected"],
        answer: 2
    },
    {
        question: "What does the `break` statement do in a loop?",
        options: [
            "Skips the current iteration",
            "Terminates the loop",
            "Pauses the loop",
            "Continues with the next iteration"
        ],
        answer: 2
    },
    {
        question: "Which package contains the Scanner class?",
        options: ["java.io", "java.util", "java.net", "java.sql"],
        answer: 2
    },
    {
        question: "What is the use of the `super` keyword?",
        options: [
            "To call the parent class method",
            "To define a subclass",
            "To terminate a program",
            "To access a variable"
        ],
        answer: 1
    },
    {
        question: "What is encapsulation in Java?",
        options: [
            "Hiding implementation details",
            "Accessing parent class methods",
            "Performing polymorphism",
            "Overriding methods"
        ],
        answer: 1
    },
    {
        question: "Which exception is thrown when dividing a number by zero?",
        options: [
            "ArithmeticException",
            "NullPointerException",
            "IndexOutOfBoundsException",
            "IOException"
        ],
        answer: 1
    },
    {
        question: "Which of the following is not a Java primitive type?",
        options: ["byte", "float", "string", "boolean"],
        answer: 3
    },
    {
        question: "Which keyword is used to declare a constant in Java?",
        options: ["constant", "immutable", "final", "static"],
        answer: 3
    },
    {
        question: "What is the result of `5 % 2` in Java?",
        options: ["2", "1", "5", "0"],
        answer: 2
    },
    {
        question: "Which method is called automatically when an object is created?",
        options: ["start()", "build()", "constructor", "init()"],
        answer: 3
    },
    {
        question: "What is the range of `byte` in Java?",
        options: ["-128 to 127", "-255 to 255", "0 to 255", "-64 to 63"],
        answer: 1
    },
    {
        question: "Which keyword is used to handle exceptions in Java?",
        options: ["throw", "try", "catch", "finally"],
        answer: 2
    },
    {
        question: "What is the output of `System.out.println(10 + \"20\");`?",
        options: ["1020", "30", "Error", "10 20"],
        answer: 1
    },
    {
        question: "What is polymorphism in Java?",
        options: [
            "Hiding implementation details",
            "Performing a single task in different ways",
            "Using abstract classes",
            "Implementing multiple inheritance"
        ],
        answer: 2
    },
    {
        question: "Which data structure does `HashSet` implement internally?",
        options: ["HashMap", "ArrayList", "LinkedList", "TreeSet"],
        answer: 1
    },
    {
        question: "What is the default value of an integer array in Java?",
        options: ["0", "null", "undefined", "-1"],
        answer: 1
    },
    {
        question: "What is used to execute Java programs directly in the terminal?",
        options: ["JVM", "JDK", "Java Runtime", "javac"],
        answer: 1
    },
    {
        question: "Which keyword is used to exit from a method in Java?",
        options: ["stop", "exit", "return", "continue"],
        answer: 3
    },
    {
        question: "What is the purpose of the `toString()` method in Java?",
        options: [
            "Converting an object to a string",
            "Creating a new object",
            "Overloading methods",
            "Implementing interfaces"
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
