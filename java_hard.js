const quiz = [
    {
        question: "What is the difference between an abstract class and an interface in Java?",
        options: [
            "An abstract class can have constructors, but an interface cannot",
            "An interface can have private methods, but an abstract class cannot",
            "An abstract class supports multiple inheritance, but an interface does not",
            "An interface can have state (instance variables), but an abstract class cannot"
        ],
        answer: 1
    },
    {
        question: "What is the purpose of the 'transient' keyword in Java?",
        options: [
            "To prevent a variable from being serialized",
            "To make a variable constant",
            "To synchronize access to a variable",
            "To make a variable accessible from different threads"
        ],
        answer: 1
    },
    {
        question: "How does the 'final' keyword work in Java?",
        options: [
            "It marks a variable as immutable",
            "It prevents a method from being overridden",
            "It prevents a class from being extended",
            "All of the above"
        ],
        answer: 4
    },
    {
        question: "What is the default value of a local variable in Java?",
        options: ["null", "0", "false", "None of the above"],
        answer: 4
    },
    {
        question: "What is the difference between '== operator' and '.equals()' in Java?",
        options: [
            "'==' compares memory addresses, '.equals()' compares values",
            "'==' compares values, '.equals()' compares memory addresses",
            "Both are identical in functionality",
            "'.equals()' checks for null, but '==' does not"
        ],
        answer: 1
    },
    {
        question: "Which of these is a valid declaration for a main method in Java?",
        options: [
            "public static void main(String[] args)",
            "static public void main(String args[])",
            "Both 1 and 2",
            "void main(String args[])"
        ],
        answer: 3
    },
    {
        question: "How is a checked exception different from an unchecked exception?",
        options: [
            "Checked exceptions must be declared in the method signature",
            "Unchecked exceptions occur at compile time",
            "Checked exceptions cannot be caught using try-catch",
            "Unchecked exceptions are explicitly handled by the programmer"
        ],
        answer: 1
    },
    {
        question: "What is the purpose of the 'volatile' keyword in Java?",
        options: [
            "To make a variable thread-safe",
            "To prevent a variable from being serialized",
            "To increase the speed of the program",
            "To enable variable shadowing"
        ],
        answer: 1
    },
    {
        question: "What is the role of the Garbage Collector in Java?",
        options: [
            "To manage memory by reclaiming unused objects",
            "To remove syntax errors",
            "To optimize CPU usage",
            "To run at compile time"
        ],
        answer: 1
    },
    {
        question: "What is the difference between a HashMap and a TreeMap in Java?",
        options: [
            "HashMap maintains the insertion order, but TreeMap does not",
            "HashMap does not maintain any order, TreeMap sorts keys in natural order",
            "TreeMap allows duplicate keys, but HashMap does not",
            "TreeMap is not thread-safe, while HashMap is"
        ],
        answer: 2
    },
    {
        question: "What is the use of the 'instanceof' keyword in Java?",
        options: [
            "To check if an object belongs to a specific class or subclass",
            "To create an instance of a class",
            "To compare two objects",
            "To override a method"
        ],
        answer: 1
    },
    {
        question: "What is the function of the 'synchronized' keyword in Java?",
        options: [
            "To enable multiple threads to access a resource simultaneously",
            "To prevent thread interference and ensure mutual exclusion",
            "To convert a method into a static method",
            "To improve the performance of a program"
        ],
        answer: 2
    },
    {
        question: "What does 'System.out.println()' mean in Java?",
        options: [
            "'System' is a package, 'out' is a method, 'println()' prints the output",
            "'System' is a class, 'out' is a method, 'println()' prints the output",
            "'System' is a class, 'out' is an object, 'println()' is a method",
            "'System' is a method, 'out' is a variable, 'println()' is an object"
        ],
        answer: 3
    },
    {
        question: "What is the difference between 'String', 'StringBuilder', and 'StringBuffer' in Java?",
        options: [
            "String is immutable, StringBuilder and StringBuffer are mutable",
            "StringBuilder is thread-safe, StringBuffer is not",
            "StringBuffer is faster than StringBuilder",
            "All of the above"
        ],
        answer: 1
    },
    {
        question: "What is the purpose of the 'try-with-resources' statement in Java?",
        options: [
            "To automatically close resources after use",
            "To handle syntax errors",
            "To enhance readability of the code",
            "To reduce compile time"
        ],
        answer: 1
    },
    {
        question: "Which of these is NOT a type of inner class in Java?",
        options: ["Static nested class", "Local inner class", "Anonymous inner class", "Concurrent inner class"],
        answer: 4
    },
    {
        question: "What is a Lambda expression in Java?",
        options: [
            "A concise way to represent an anonymous function",
            "A new data type in Java",
            "A syntax for defining objects",
            "None of the above"
        ],
        answer: 1
    },
    {
        question: "What does the 'super' keyword do in Java?",
        options: [
            "Accesses members of the superclass",
            "Overrides the superclass's constructor",
            "Creates an instance of the superclass",
            "All of the above"
        ],
        answer: 1
    },
    {
        question: "What is the significance of the 'Serializable' interface in Java?",
        options: [
            "Allows objects to be written to streams",
            "Enables objects to be compared",
            "Improves runtime performance",
            "Provides thread-safety"
        ],
        answer: 1
    },
    {
        question: "What is the purpose of the 'ForkJoinPool' in Java?",
        options: [
            "To handle recursive tasks efficiently",
            "To manage multithreaded programs",
            "To optimize CPU usage",
            "All of the above"
        ],
        answer: 4
    },
    {
        question: "How is exception handling implemented in Java?",
        options: [
            "Using 'throw', 'throws', and 'catch'",
            "Using 'try', 'catch', and 'finally'",
            "Using 'throw', 'try', and 'finally'",
            "Using 'catch', 'throws', and 'finally'"
        ],
        answer: 2
    },
    {
        question: "What is the purpose of the 'static' keyword in Java?",
        options: [
            "To define class-level variables and methods",
            "To create objects of a class",
            "To make variables final",
            "None of the above"
        ],
        answer: 1
    },
    {
        question: "What is the purpose of the 'default' keyword in Java interfaces?",
        options: [
            "To provide a default implementation for interface methods",
            "To create a default constructor",
            "To enable multiple inheritance",
            "None of the above"
        ],
        answer: 1
    },
    {
        question: "What is the difference between 'ArrayList' and 'LinkedList' in Java?",
        options: [
            "ArrayList is better for frequent access, LinkedList is better for frequent insertions/deletions",
            "LinkedList is faster for all operations",
            "ArrayList is thread-safe, LinkedList is not",
            "None of the above"
        ],
        answer: 1
    },
    {
        question: "What does the 'native' keyword indicate in Java?",
        options: [
            "Marks a method as implemented in platform-specific code",
            "Makes a class available globally",
            "Denotes a class as immutable",
            "Specifies a method as private"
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
