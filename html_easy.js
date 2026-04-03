const quiz = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperloop Machine Language",
            "Hyper Tool Markup Language"
        ],
        answer: 1
    },
    {
        question: "Which tag is used for the largest heading in HTML?",
        options: ["<h1>", "<heading>", "<head>", "<h6>"],
        answer: 1
    },
    {
        question: "Which tag is used to create a hyperlink?",
        options: ["<a>", "<link>", "<href>", "<hyperlink>"],
        answer: 1
    },
    {
        question: "Which attribute specifies an image's source in the <img> tag?",
        options: ["src", "alt", "link", "path"],
        answer: 1
    },
    {
        question: "What is the correct syntax for adding a background color in HTML?",
        options: [
            "style='background: blue;'",
            "bgcolor='blue'",
            "background='blue'",
            "color='blue'"
        ],
        answer: 1
    },
    {
        question: "Which element is used to create an ordered list?",
        options: ["<ul>", "<ol>", "<li>", "<list>"],
        answer: 2
    },
    {
        question: "What does the <br> tag do in HTML?",
        options: [
            "Creates a break in the text",
            "Boldens the text",
            "Changes the background color",
            "Adds a border"
        ],
        answer: 1
    },
    {
        question: "Which tag is used to create a text input field?",
        options: ["<input>", "<text>", "<textfield>", "<textarea>"],
        answer: 1
    },
    {
        question: "Which HTML tag is used to display a numbered list?",
        options: ["<ul>", "<ol>", "<li>", "<list>"],
        answer: 2
    },
    {
        question: "What is the purpose of the <title> tag in HTML?",
        options: [
            "Sets the webpage title in the browser tab",
            "Adds a header to the page",
            "Defines the page content",
            "Styles the text"
        ],
        answer: 1
    },
    {
        question: "Which attribute is used to merge table cells horizontally?",
        options: ["colspan", "merge", "rowspan", "cellspan"],
        answer: 1
    },
    {
        question: "Which element is used to define a paragraph in HTML?",
        options: ["<para>", "<p>", "<paragraph>", "<pg>"],
        answer: 2
    },
    {
        question: "What does the <i> tag do?",
        options: [
            "Makes text italic",
            "Inserts an image",
            "Makes text bold",
            "Creates a hyperlink"
        ],
        answer: 1
    },
    {
        question: "How can you add a comment in HTML?",
        options: [
            "<!-- This is a comment -->",
            "// This is a comment",
            "# This is a comment",
            "/* This is a comment */"
        ],
        answer: 1
    },
    {
        question: "What is the correct HTML tag for inserting a line break?",
        options: ["<break>", "<lb>", "<br>", "<nl>"],
        answer: 3
    },
    {
        question: "Which attribute adds alternate text for an image?",
        options: ["alt", "src", "text", "desc"],
        answer: 1
    },
    {
        question: "Which element is used to define a table row?",
        options: ["<td>", "<tr>", "<th>", "<table>"],
        answer: 2
    },
    {
        question: "Which tag is used to define a table header cell?",
        options: ["<th>", "<thead>", "<h>", "<hdr>"],
        answer: 1
    },
    {
        question: "How do you specify a title for an HTML document?",
        options: ["<head>", "<meta>", "<title>", "<header>"],
        answer: 3
    },
    {
        question: "Which attribute sets the width of an image?",
        options: ["width", "size", "img-width", "length"],
        answer: 1
    },
    {
        question: "What is the default type of the <ul> element?",
        options: ["Circle", "Square", "Bullet", "Numbered"],
        answer: 3
    },
    {
        question: "Which HTML tag is used to define a hyperlink's destination?",
        options: ["href", "link", "url", "path"],
        answer: 1
    },
    {
        question: "What does the <strong> tag do in HTML?",
        options: [
            "Displays text in bold",
            "Adds emphasis to text",
            "Underlines the text",
            "Highlights the text"
        ],
        answer: 1
    },
    {
        question: "What is the correct HTML element for adding a clickable button?",
        options: ["<button>", "<click>", "<btn>", "<input>"],
        answer: 1
    },
    {
        question: "How do you specify an email link in HTML?",
        options: [
            "<a href='mailto:example@example.com'>",
            "<a href='email:example@example.com'>",
            "<a href='sendto:example@example.com'>",
            "<a mail='example@example.com'>"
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
