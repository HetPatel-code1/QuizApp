const quiz = [
    {
        question: "What is the difference between an Array and an ArrayList in Java?",
        options: [
            "Arrays are dynamic in size, ArrayLists are fixed in size",
            "Arrays are fixed in size, ArrayLists are dynamic in size",
            "ArrayLists store primitive types directly, Arrays do not",
            "ArrayLists do not allow duplicate elements, Arrays do"
        ],
        answer: 2
    },
    {
        question: "What does the 'static' keyword mean when applied to a method in Java?",
        options: [
            "The method belongs to the object, not the class",
            "The method belongs to the class, not the object",
            "The method cannot be overridden",
            "The method cannot access other static members"
        ],
        answer: 2
    },
    {
        question: "Which access modifier allows a variable or method to be accessed within the same package and subclasses?",
        options: ["public", "protected", "private", "default"],
        answer: 2
    },
    {
        question: "What is the default value of a static variable in Java?",
        options: ["null", "0", "false", "Depends on the data type"],
        answer: 4
    },
    {
        question: "What is the purpose of the Java Virtual Machine (JVM)?",
        options: [
            "To convert bytecode into machine code",
            "To compile Java source code into bytecode",
            "To optimize runtime performance",
            "To handle Garbage Collection"
        ],
        answer: 1
    },
    {
        question: "Which method in Java is used to compare two strings lexicographically?",
        options: ["equals()", "compareTo()", "hashCode()", "substring()"],
        answer: 2
    },
    {
        question: "How does the 'break' keyword work in Java?",
        options: [
            "Terminates the program",
            "Terminates the current loop or switch statement",
            "Exits the current function",
            "Skips the current iteration of a loop"
        ],
        answer: 2
    },
    {
        question: "Which of these is a valid way to create a thread in Java?",
        options: [
            "Extending the Runnable interface",
            "Implementing the Thread class",
            "Extending the Thread class or implementing Runnable interface",
            "None of the above"
        ],
        answer: 3
    },
    {
        question: "What is the difference between 'public', 'protected', and 'private' in Java?",
        options: [
            "They are keywords for method overloading",
            "They define different levels of access control",
            "They are used to define class constructors",
            "They are equivalent to default access level"
        ],
        answer: 2
    },
    {
        question: "What is the significance of the 'main' method in Java?",
        options: [
            "It is the entry point of a Java program",
            "It initializes all instance variables",
            "It is used only in applets",
            "None of the above"
        ],
        answer: 1
    },
    {
        question: "What does the 'finally' block do in Java exception handling?",
        options: [
            "Executes only if an exception occurs",
            "Executes only if no exception occurs",
            "Always executes, regardless of whether an exception occurs",
            "Throws an exception if not handled"
        ],
        answer: 3
    },
    {
        question: "What is the purpose of the 'super()' method in Java constructors?",
        options: [
            "Invokes the current class constructor",
            "Invokes the immediate superclass constructor",
            "Terminates the current constructor",
            "Overrides a superclass method"
        ],
        answer: 2
    },
    {
        question: "What is the main purpose of encapsulation in Java?",
        options: [
            "To improve runtime performance",
            "To achieve polymorphism",
            "To hide implementation details and protect the integrity of data",
            "To manage memory allocation efficiently"
        ],
        answer: 3
    },
    {
        question: "What is a marker interface in Java?",
        options: [
            "An interface with only default methods",
            "An interface with no methods or fields",
            "An interface used for testing",
            "An interface used to override methods"
        ],
        answer: 2
    },
    {
        question: "How does the 'hashCode()' method work in Java?",
        options: [
            "Generates a unique hash code for every object",
            "Generates the memory address of an object",
            "Returns an integer hash code based on the object's data",
            "Overrides the 'equals()' method"
        ],
        answer: 3
    },
    {
        question: "What is a lambda expression in Java?",
        options: [
            "A special type of variable",
            "A way to define an anonymous function",
            "A type of loop in Java",
            "None of the above"
        ],
        answer: 2
    },
    {
        question: "What is the purpose of the 'transient' keyword in Java?",
        options: [
            "Prevents a variable from being serialized",
            "Marks a variable as read-only",
            "Optimizes variable access in threads",
            "Declares a volatile variable"
        ],
        answer: 1
    },
    {
        question: "What is an enum in Java?",
        options: [
            "A type of class that defines a group of constants",
            "A special type of interface",
            "A way to manage threads",
            "An array of unique values"
        ],
        answer: 1
    },
    {
        question: "What is the output of dividing an integer by zero in Java?",
        options: [
            "0",
            "An exception is thrown",
            "Infinity",
            "NaN"
        ],
        answer: 2
    },
    {
        question: "Which collection type in Java does NOT allow duplicate elements?",
        options: ["ArrayList", "HashSet", "LinkedList", "PriorityQueue"],
        answer: 2
    },
    {
        question: "How do you create an immutable class in Java?",
        options: [
            "Make all fields private and final, and do not provide setters",
            "Use the 'synchronized' keyword on methods",
            "Override the 'equals()' and 'hashCode()' methods",
            "None of the above"
        ],
        answer: 1
    },
    {
        question: "What is the purpose of the 'instanceof' keyword in Java?",
        options: [
            "To check if an object implements an interface",
            "To check if an object is an instance of a specific class or subclass",
            "To create an instance of a class",
            "To compare two objects"
        ],
        answer: 2
    },
    {
        question: "How is the 'finally' block used in exception handling?",
        options: [
            "To close resources after try/catch blocks",
            "To catch specific exceptions",
            "To break out of a loop",
            "None of the above"
        ],
        answer: 1
    },
    {
        question: "What is the purpose of the 'default' keyword in Java interfaces?",
        options: [
            "Allows methods to have a default implementation",
            "Creates a default constructor",
            "Defines a default visibility for variables",
            "None of the above"
        ],
        answer: 1
    },
    {
        question: "What is the purpose of the 'volatile' keyword in Java?",
        options: [
            "Ensures visibility of changes to variables across threads",
            "Locks variables for thread safety",
            "Disables garbage collection",
            "None of the above"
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
