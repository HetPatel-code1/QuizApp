const quiz = [
    {
        question: "What does JVM stand for?",
        options: ["Java Virtual Machine", "Java Visual Model", "Just Visual Method", "Java Versatile Machine"],
        answer: 1
    },
    {
        question: "Which keyword is used to define a class in Java?",
        options: ["class", "Class", "def", "struct"],
        answer: 1
    },
    {
        question: "Which symbol is used for single-line comments in Java?",
        options: ["//", "/* */", "#", "--"],
        answer: 1
    },
    {
        question: "Which keyword is used to create an object in Java?",
        options: ["create", "build", "new", "object"],
        answer: 3
    },
    {
        question: "What is the entry point for a Java program?",
        options: ["main()", "start()", "begin()", "init()"],
        answer: 1
    },
    // {
    //     question: "Which of the following is not a Java data type?",
    //     options: ["int", "float", "double", "real"],
    //     answer: 4
    // },
    // {
    //     question: "What does JDK stand for?",
    //     options: ["Java Development Kit", "Java Data Kernel", "Just Development Kit", "Java Disk Kernel"],
    //     answer: 1
    // },
    // {
    //     question: "What is the default value of a boolean variable in Java?",
    //     options: ["true", "false", "0", "null"],
    //     answer: 2
    // },
    // {
    //     question: "Which method is used to get input from the user in Java?",
    //     options: ["System.out.print", "System.in.read", "Scanner.nextLine()", "System.readLine()"],
    //     answer: 3
    // },
    // {
    //     question: "Which keyword is used to inherit a class in Java?",
    //     options: ["extend", "inherits", "extends", "inherit"],
    //     answer: 3
    // },
    // {
    //     question: "Which package contains the Random class in Java?",
    //     options: ["java.io", "java.util", "java.lang", "java.math"],
    //     answer: 2
    // },
    // {
    //     question: "What does JRE stand for?",
    //     options: ["Java Runtime Environment", "Java Real Engine", "Just Runtime Environment", "Java Read Engine"],
    //     answer: 1
    // },
    // {
    //     question: "Which access modifier is the most restrictive in Java?",
    //     options: ["public", "protected", "private", "default"],
    //     answer: 3
    // },
    // {
    //     question: "Which keyword is used to terminate a loop in Java?",
    //     options: ["terminate", "exit", "break", "stop"],
    //     answer: 3
    // },
    // {
    //     question: "Which method is used to convert a string to an integer in Java?",
    //     options: ["Integer.parseInt()", "Integer.toString()", "String.parseInt()", "String.toInteger()"],
    //     answer: 1
    // },
    // {
    //     question: "Which operator is used to concatenate two strings in Java?",
    //     options: ["+", "&", "||", "&&"],
    //     answer: 1
    // },
    // {
    //     question: "Which exception is thrown when an array is accessed out of its bounds?",
    //     options: ["ArrayIndexOutOfBoundsException", "IndexOutOfBoundsException", "ArrayException", "BoundaryException"],
    //     answer: 1
    // },
    // {
    //     question: "Which method is used to start a thread in Java?",
    //     options: ["run()", "start()", "begin()", "init()"],
    //     answer: 2
    // },
    // {
    //     question: "Which interface is used to sort a collection in Java?",
    //     options: ["Comparator", "Sort", "Comparable", "Sorter"],
    //     answer: 1
    // },
    // {
    //     question: "Which keyword is used to handle exceptions in Java?",
    //     options: ["catch", "try", "finally", "throw"],
    //     answer: 2
    // },
    // {
    //     question: "Which method is used to find the length of a string in Java?",
    //     options: ["length()", "size()", "getSize()", "getLength()"],
    //     answer: 1
    // },
    // {
    //     question: "Which keyword is used to return a value from a method in Java?",
    //     options: ["return", "exit", "break", "stop"],
    //     answer: 1
    // },
    // {
    //     question: "What is the default value of an integer variable in Java?",
    //     options: ["0", "1", "-1", "null"],
    //     answer: 1
    // },
    // {
    //     question: "Which class is the superclass of all classes in Java?",
    //     options: ["Object", "Class", "Superclass", "Base"],
    //     answer: 1
    // },
    // {
    //     question: "Which keyword is used to create an abstract class in Java?",
    //     options: ["abstract", "interface", "implements", "extends"],
    //     answer: 1
    // }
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
let timeInMinutes = 1;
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
