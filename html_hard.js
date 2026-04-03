const quiz = [
    {
        question: "What does the '<!DOCTYPE>' declaration in HTML signify?",
        options: [
            "Defines a comment in HTML",
            "Specifies the version of HTML being used",
            "Indicates the end of an HTML document",
            "Links an external stylesheet"
        ],
        answer: 2
    },
    {
        question: "Which attribute specifies the URL of an image in an '<img>' tag?",
        options: ["src", "href", "alt", "link"],
        answer: 1
    },
    {
        question: "What is the purpose of the '<meta>' tag in HTML?",
        options: [
            "Adds metadata like keywords and descriptions",
            "Creates a hyperlink",
            "Includes multimedia elements",
            "Generates a table layout"
        ],
        answer: 1
    },
    {
        question: "Which HTML element is used for making text italic?",
        options: ["<italic>", "<em>", "<i>", "<style>"],
        answer: 3
    },
    {
        question: "What does the 'placeholder' attribute do in an input field?",
        options: [
            "Limits the input characters",
            "Shows a default text hint",
            "Applies a CSS style",
            "Validates input format"
        ],
        answer: 2
    },
    {
        question: "What happens if you use an '<a>' tag without the 'href' attribute?",
        options: [
            "Creates a non-functional link",
            "Generates a clickable button",
            "Throws a syntax error",
            "Triggers a pop-up"
        ],
        answer: 1
    },
    {
        question: "Which of the following is an example of a semantic HTML element?",
        options: ["<div>", "<section>", "<span>", "<b>"],
        answer: 2
    },
    {
        question: "What does the 'viewport' meta tag accomplish?",
        options: [
            "Optimizes websites for mobile screens",
            "Sets the browser default language",
            "Adds security policies to a page",
            "Defines the scrollable region of a page"
        ],
        answer: 1
    },
    {
        question: "What is the correct way to create a dropdown menu in HTML?",
        options: ["<select>", "<menu>", "<dropdown>", "<nav>"],
        answer: 1
    },
    {
        question: "Which tag is used to define an HTML5 video?",
        options: ["<media>", "<video>", "<source>", "<embed>"],
        answer: 2
    },
    {
        question: "How can you include external JavaScript in HTML?",
        options: [
            "With the '<style>' tag",
            "Using the '<link>' tag",
            "With the '<script>' tag",
            "By using the '<include>' tag"
        ],
        answer: 3
    },
    {
        question: "What is the default value of the 'position' property in HTML?",
        options: ["relative", "absolute", "static", "fixed"],
        answer: 3
    },
    {
        question: "What does the 'alt' attribute in an '<img>' tag specify?",
        options: [
            "The image's alignment",
            "An alternate text if the image can't load",
            "The file type of the image",
            "The path of the image"
        ],
        answer: 2
    },
    {
        question: "Which attribute is used to open a link in a new tab in HTML?",
        options: ["href", "target='_blank'", "link", "rel='external'"],
        answer: 2
    },
    {
        question: "What is the role of the '<canvas>' element in HTML?",
        options: [
            "Defines a container for text content",
            "Creates an area for dynamic graphics",
            "Structures multimedia content",
            "Renders a responsive layout"
        ],
        answer: 2
    },
    {
        question: "Which tag is used to define a table header in HTML?",
        options: ["<head>", "<th>", "<tr>", "<thead>"],
        answer: 2
    },
    {
        question: "What is the difference between '<ul>' and '<ul>' in HTML?",
        options: [
            "One is for styled lists, and the other is for plain lists",
            "Both are the same and interchangeable",
            "Unordered lists use '<ul>'; ordered lists use '<ol>'",
            "The '<ul>' is for links, and '<ol>' is for images"
        ],
        answer: 3
    },
    {
        question: "What attribute in the '<form>' tag specifies where data should be sent?",
        options: ["action", "method", "target", "input"],
        answer: 1
    },
    {
        question: "How do you specify a default value in a text input field?",
        options: ["placeholder", "value", "default", "hint"],
        answer: 2
    },
    {
        question: "What does the 'aria-label' attribute help with in HTML?",
        options: [
            "Changing the layout style",
            "Providing accessibility for screen readers",
            "Formatting numbers",
            "Linking to an external CSS file"
        ],
        answer: 2
    },
    {
        question: "Which HTML element is used to specify a footer for a document?",
        options: ["<footer>", "<bottom>", "<base>", "<section>"],
        answer: 1
    },
    {
        question: "What does '<wbr>' stand for in HTML?",
        options: [
            "Write a bold region",
            "Web-based representation",
            "Word break opportunity",
            "Wide border render"
        ],
        answer: 3
    },
    {
        question: "Which HTML element defines the most important heading?",
        options: ["<title>", "<h1>", "<header>", "<main>"],
        answer: 2
    },
    {
        question: "What is the purpose of the 'rel' attribute in an '<a>' tag?",
        options: [
            "Defines the relation between current and linked document",
            "Specifies the required URL",
            "Provides a CSS class for the link",
            "Adds JavaScript events"
        ],
        answer: 1
    },
    {
        question: "Which tag is used to embed an iframe in HTML?",
        options: ["<embed>", "<iframe>", "<object>", "<frame>"],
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
let timeInMinutes = quiz.length/2;
let timeInSeconds = timeInMinutes * 60;

function showscore1() {
    live_score.innerHTML = `Live Score: ${score} out of ${quiz.length}`;
}

loadQuestion();
showscore1(); 
