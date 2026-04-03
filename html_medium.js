const quiz = [
    {
        question: "What is the purpose of the '<article>' element in HTML5?",
        options: [
            "Defines content related to advertisements",
            "Defines independent, self-contained content",
            "Defines footer content for a document",
            "Defines navigation links"
        ],
        answer: 2
    },
    {
        question: "Which attribute is used to specify the character encoding in an HTML document?",
        options: ["lang", "encoding", "meta charset", "doctype"],
        answer: 3
    },
    {
        question: "What does the '<aside>' element represent in HTML?",
        options: [
            "A sidebar containing additional content",
            "A container for navigation links",
            "A footer for a document",
            "A header for a document"
        ],
        answer: 1
    },
    {
        question: "What is the purpose of the 'defer' attribute in the '<script>' tag?",
        options: [
            "It ensures the script executes immediately when encountered",
            "It makes the script load after the page finishes parsing",
            "It pauses script execution until user interaction",
            "It delays the script loading until another script finishes"
        ],
        answer: 2
    },
    {
        question: "How can you group multiple table rows in HTML?",
        options: ["<tbody>", "<tr>", "<thead>", "<tgroup>"],
        answer: 1
    },
    {
        question: "Which attribute is required in the '<iframe>' tag to improve security?",
        options: ["title", "sandbox", "style", "allowfullscreen"],
        answer: 2
    },
    {
        question: "What is the purpose of the 'aria-hidden' attribute in HTML?",
        options: [
            "It hides elements from screen readers",
            "It defines an element's visual display",
            "It applies animations to hidden elements",
            "It hides an element from view but still makes it accessible"
        ],
        answer: 1
    },
    {
        question: "What does the '<datalist>' element do?",
        options: [
            "Creates a dropdown list of options for an input",
            "Defines a predefined set of styles",
            "Links CSS with HTML",
            "Stores metadata for the web page"
        ],
        answer: 1
    },
    {
        question: "How do you specify that an input field must be filled out before submitting?",
        options: ["required", "validate", "placeholder", "checked"],
        answer: 1
    },
    {
        question: "What is the purpose of the '<mark>' element?",
        options: [
            "Highlights text in the document",
            "Marks the end of the document",
            "Specifies metadata for SEO",
            "Creates an anchor link"
        ],
        answer: 1
    },
    {
        question: "Which element is used to define a caption for a table?",
        options: ["<thead>", "<tfoot>", "<table-caption>", "<caption>"],
        answer: 4
    },
    {
        question: "What is the purpose of the 'contenteditable' attribute in HTML?",
        options: [
            "To make content inside an element editable",
            "To validate content for accessibility",
            "To edit a document's source code",
            "To lock content from modification"
        ],
        answer: 1
    },
    {
        question: "Which tag is used to define a group of form controls in HTML?",
        options: ["<fieldset>", "<legend>", "<form-group>", "<controls>"],
        answer: 1
    },
    {
        question: "What does the 'download' attribute in the '<a>' tag do?",
        options: [
            "Sets an HTML element to downloadable",
            "Forces the browser to download the linked file",
            "Generates a download link dynamically",
            "Creates a backup of the document"
        ],
        answer: 2
    },
    {
        question: "Which attribute is used in forms to group related options together?",
        options: ["name", "optgroup", "group", "fieldset"],
        answer: 2
    },
    {
        question: "Which element is used for rendering mathematical notations in HTML5?",
        options: ["<svg>", "<math>", "<formula>", "<calc>"],
        answer: 2
    },
    {
        question: "How do you specify a progress bar in HTML5?",
        options: ["<progress>", "<bar>", "<loader>", "<indicator>"],
        answer: 1
    },
    {
        question: "What is the role of the '<noscript>' tag in HTML?",
        options: [
            "Defines fallback content if JavaScript is disabled",
            "Hides JavaScript code from the browser",
            "Marks a section to execute as a script",
            "Displays an error for broken scripts"
        ],
        answer: 1
    },
    {
        question: "What does the 'srcset' attribute in the '<img>' tag specify?",
        options: [
            "Alternative text for the image",
            "A list of image sources for different screen sizes",
            "The size of the image file",
            "The security settings for the image"
        ],
        answer: 2
    },
    {
        question: "How do you create a text box for multiple lines of input?",
        options: ["<input type='textarea'>", "<textarea>", "<textbox>", "<multiline>"],
        answer: 2
    },
    {
        question: "What is the purpose of the 'autofocus' attribute?",
        options: [
            "Focuses on an input element automatically on page load",
            "Creates automatic validation for inputs",
            "Applies animations to focused elements",
            "Shows a placeholder for focused elements"
        ],
        answer: 1
    },
    {
        question: "Which tag is used to define a menu in HTML5?",
        options: ["<menu>", "<ul>", "<nav>", "<dir>"],
        answer: 1
    },
    {
        question: "What does the 'draggable' attribute do in HTML?",
        options: [
            "Specifies whether an element can be dragged",
            "Applies dragging behavior to the web page",
            "Changes the cursor to a drag icon",
            "Ensures content adjusts when dragged"
        ],
        answer: 1
    },
    {
        question: "Which element is used for embedding audio content in HTML5?",
        options: ["<mp3>", "<audio>", "<sound>", "<play>"],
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
