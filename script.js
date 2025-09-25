function goToFrontendQuiz() {
  document.getElementById("home-page").classList.add("hidden");
  document.getElementById("quiz-domains").classList.remove("hidden");
}

const htmlQuestions = [
  {
    question: "What does HTML stand for?",
    options: [
      "HyperText Markup Language",
      "HighText Machine Language",
      "HyperTool Multi Language",
      "Hyperlink and Text Markup Language"
    ],
    answer: 0, // index of correct option
    explanation: "HTML stands for HyperText Markup Language. It is the standard language for creating web pages."
  },
  {
    question: "Which tag is used to create a hyperlink?",
    options: ["<a>", "<link>", "<href>", "<hyper>"],
    answer: 0,
    explanation: "The <a> (anchor) tag is used to create hyperlinks."
  },
  {
    question: "Which HTML tag is used to define an internal stylesheet?",
    options: ["<script>", "<style>", "<link>", "<css>"],
    answer: 1,
    explanation: "The <style> tag is used to define style information (CSS) for an HTML document."
  },
  {
    question: "Which of the following is an empty HTML element?",
    options: ["<b>", "<br>", "<em>", "<i>"],
    answer: 1,
    explanation: " An empty element is an element that doesn't have an end tag. The <br> tag is used for line breaks."
  },
  {
    question: "How do you create an unordered list in HTML?",
    options: ["<ol>", "<list>", "<ul>", "<dl>"],
    answer: 2,
    explanation: "The <ul> tag is used to define an unordered (bulleted) list."
  },
  {
    question: "Which attribute is used to specify a unique identifier for an HTML element?",
    options: ["class", "id", "name", "style"],
    answer: 1,
    explanation: "The id attribute specifies a unique id for an HTML element, and it must be unique within a document."
  },
  {
    question: "Which HTML tag is used to define a table?",
    options: ["<table>", "<tr>", "<td>", "<th>"],
    answer: 0,
    explanation: "The <table> tag is used to create a table. Other tags like <tr> and <td> are used for rows and cells inside the table."
  },
  {
    question: "Which HTML element is the largest heading?",
    options: ["<h1>", "<h6>", "<head>", "<h2>"],
    answer: 0,
    explanation: "HTML headings are defined with the <h1> to <h6> tags. <h1> defines the most important heading."
  },
  {
    question: "What is the purpose of the DOCTYPE declaration?",
    options: [" To specify the document type of the page",
       "To define the HTML version being used", 
       "To define the character set", " To link to an external stylesheet"],
    answer: 0,
    explanation: "<!DOCTYPE html> tells the browser that the document is an HTML5 document."
  },
  {
    question: "Which HTML attribute is used for accessibility and provides alternative text for an image?",
    options: ["title", "src", "alt", "description"],
    answer: 2,
    explanation: " The alt attribute specifies an alternative text for an image if the image cannot be displayed."
  },
];

const cssQuestions = [
  {
    question : "What does CSS stand for?",
    options :["Cascading Style Sheets","Computer Style Sheets","Colorful Style Sheets","Creative Style sheets"],
    answer : 0,
    explanation : "CSS stands for Cascading Style Sheets, which is a stylesheet language used for describing the presentation of a document written in a markup language."
  },

  {
    question : "Which HTML attribute is used to define inline styles?",
    options : ["styles","style","class","Font"],
    answer : 1,
    explanation : "The `style` attribute is used to apply CSS properties directly to a single HTML element." 
  },

  {
    question :  "Which of the following is the correct syntax for a CSS comment?",
    options : [" ","//comment","/*Comment*/","#Comment"],
    answer : 2,
    explanation : "CSS comments begin with `/*` and end with `*/`, and can span multiple lines."
  },

  {
    question : " Which property is used to change the background color of an element?",
    options : ["bgcolor","color","background","background-color"],
    answer : 3,
    explanation : "The `background-color` property is the standard way to set the background color of an HTML element using CSS."
  },

  {
    question : " How do you select an element with the class 'header'?",
    options : ["*header",".header","#header","header"],
    answer: 1,
    explanation : "The `.` symbol is the correct CSS selector for targeting elements with a specific class."
  },

  {
    question : " Which property is used to change the font of an element?",
    options : ["text-font","font","font-name","font-family"],
    answer : 3,
    explanation :"The `font-family` property is used to specify the font or a list of fonts for an element."
  },
  {
    question : " Which CSS property controls the text size?",
    options : ["text-style","text-size","font-size","size"],
    answer : 2,
    explanation : "The `font-size` property is used to set the size of the text within an element."
  },
  {
    question : " What is the correct way to add a space between letters in CSS?",
    options : ["character-spacing","letter-spacing","text-indent","word-spacing"],
    answer : 1,
    explanation : "The `letter-spacing` property is used to specify the spacing behavior between characters."
  },
  {
    question : "Which of the following is the correct CSS syntax for making all `<h1>` elements' background color a light gray?",
    options : ["h1 {background-color: #D3D3D3;}",
        "h1 {bgcolor: #D3D3D3;}",
        ".h1 {background-color: #D3D3D3;}",
        "h1.background-color: #D3D3D3;"],
    answer : 0,
    explanation : "The correct syntax for applying a CSS property to a tag is to use the tag name as the selector, followed by curly braces containing the property-value pair. `background-color` is the correct property name, and `h1` is the correct selector for the heading tag."
  }
];

const jsQuestions = [
  {
    question : "Which keyword is used to declare a variable that cannot be reassigned after its initial declaration?",
    options: ["const","var","static","let"],
    answer : 0,
    explanation : "The `const` keyword is used to declare block-scoped variables that are constant and cannot be reassigned."
  },

  {
    question : " What will be the output of the following code snippet?`console.log(typeof null);`",
    options : ["null","an error","object","undefined"],
    answer : 2,
    explanation : "Due to a long-standing bug in JavaScript, `typeof null` returns 'object', which is a known anomaly."
  },

  {
    question : "Which method is used to add an element to the end of an array?",
    options : ["unshift()","push()","pop()","shift()"],
    answer : 1,
    explanation : "The `push()` method adds one or more elements to the end of an array and returns the new length of the array."
  },

  {
    question : " What is the correct way to write an `if` statement to check if a variable `x` is not equal to 10?",
    options : ["if(X != 10)","if x<>10","if x not_equal 10","if(x!==10)"],
    answer : 3,
    explanation : "The `!==` operator is the correct way to check for strict inequality (both value and type are not equal). This is generally the preferred method."
  },

  {
    question : "Which of the following is an example of a self-invoking function?",
    options : ["var x = function() {};","(function() {})();","const myFunc = () => {};","function myFunc() {}"],
    answer : 1,
    explanation : "This is an Immediately Invoked Function Expression (IIFE) which runs as soon as it is defined."
  },

  {
    question : "How do you find the number of elements in an array named `fruits`?",
    options : ["fruits.length","fruits.length()","fruits.size","fruits.count"],
    answer : 0,
    explanation : "The `length` property of an array returns the number of elements in the array."
  },

  {
    question : "Which operator is used for strict equality, checking both value and data type?",
    options : ["!==","!=","==","==="],
    answer : 3,
    explanation :"The `===` operator checks for strict equality, returning true only if both the value and the data type are the same."
  },

  {
    question : "Which loop is designed to iterate over the properties of an object?",
    options : ["for...in","for","for...of","while"],
    answer : 0,
    explanation : "The `for...in` loop is designed to iterate over the enumerable properties of an object."
  },

  {
    question : "What is the correct way to get a reference to an HTML element with the ID 'myElement'?",
    options : ["document.querySelector('#myElement')","document.getElementByTagName('myElement')","document.getElementById('myElement')","document.getElementsById('myElement')"],
    answer : 0,
    explanation : "The `querySelector()` method is a powerful and modern way to select the first element that matches a specified CSS selector, in this case, a selector for an ID."
  }

];

let currentQuestionIndex = 0;
let currentQuestions = [];
let timerInterval;
let timeLeft = 15;

function startQuiz(domain) {
  currentDomain = domain;
  if (domain === "html") currentQuestions = htmlQuestions;
  if (domain === "css") currentQuestions = cssQuestions;
  if (domain === "js") currentQuestions = jsQuestions;

  document.getElementById("quiz-domains").classList.add("hidden");
  document.getElementById("quiz-page").classList.remove("hidden");

  currentQuestionIndex = 0;
  loadQuestion();
}

function goBack() {
  clearInterval(timerInterval);
  document.getElementById("quiz-page").classList.add("hidden");
  document.getElementById("quiz-domains").classList.remove("hidden");
}

function loadQuestion() {
  clearInterval(timerInterval);
  timeLeft = 15;
  document.getElementById("timer").innerText = timeLeft + "s";

  const q = currentQuestions[currentQuestionIndex];
  document.getElementById("question-text").innerText = q.question;

  const optionsContainer = document.getElementById("options-container");
  optionsContainer.innerHTML = "";

  q.options.forEach((opt, index) => {
    const btn = document.createElement("button");
    btn.innerText = opt;
    btn.className = "option-btn";
    btn.onclick = () => checkAnswer(index);
    optionsContainer.appendChild(btn);
  });

  document.getElementById("explanation").classList.add("hidden");

  // Start timer
  timerInterval = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").innerText = timeLeft + "s";

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      checkAnswer(-1); // auto show correct answer
    }
  }, 1000);
}

function checkAnswer(selectedIndex) {
  clearInterval(timerInterval);
  const q = currentQuestions[currentQuestionIndex];
  const options = document.querySelectorAll(".option-btn");

  options.forEach((btn, index) => {
    if (index === q.answer) {
      btn.classList.add("correct");
    }
    if (index === selectedIndex && selectedIndex !== q.answer) {
      btn.classList.add("incorrect");
    }
    btn.disabled = true;
  });

  const explanation = document.getElementById("explanation");
  explanation.innerText = q.explanation;
  explanation.classList.remove("hidden");

  // Move to next question after 3s
  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < currentQuestions.length) {
      loadQuestion();
    } else {
      alert("Quiz finished 🎉");
      goBack();
    }
  }, 3000);
}


let userName = "";
let userScore = 0;

// Create popup dynamically
const namePopup = document.createElement("div");
namePopup.id = "name-popup";
namePopup.classList.add("hidden");
namePopup.innerHTML = `
  <div style="position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.6);display:flex;justify-content:center;align-items:center;z-index:999;">
    <div style="background:#fff;padding:20px;border-radius:12px;text-align:center;">
      <h2>Enter Your Name</h2>
      <input id="username-input" type="text" placeholder="Your name" style="padding:8px 12px;margin:10px 0;width:80%;">
      <br>
      <button id="submit-name-btn" style="padding:8px 20px;background:#77ac99;color:white;border:none;border-radius:8px;cursor:pointer;">Start Quiz</button>
    </div>
  </div>
`;
document.body.appendChild(namePopup);

const usernameInput = namePopup.querySelector("#username-input");
const submitNameBtn = namePopup.querySelector("#submit-name-btn");
const leaderboardPage = document.getElementById("leaderboard-page");
const leaderboardList = document.getElementById("leaderboard-list");
const toggleLeaderboardBtn = document.getElementById("toggle-leaderboard");
const closeLeaderboardBtn = document.getElementById("close-leaderboard");

// Show leaderboard page
toggleLeaderboardBtn.addEventListener("click", () => {
  renderLeaderboard();
  leaderboardPage.style.display = "flex";
});

// Hide leaderboard page
closeLeaderboardBtn.addEventListener("click", () => {
  leaderboardPage.style.display = "none";
});

// Render leaderboard with crown 👑
function renderLeaderboard() {
  const leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];
  leaderboardList.innerHTML = "";
  leaderboard.forEach((entry, index) => {
    const li = document.createElement("li");
    if (index === 0) li.classList.add("top-score"); // highlight
    li.innerHTML = `${index === 0 ? "👑 " : ""}${entry.name} : ${entry.score}`;
    leaderboardList.appendChild(li);
  });
}


// Override goToFrontendQuiz
const originalGoToFrontendQuiz = goToFrontendQuiz;
goToFrontendQuiz = function() {
  namePopup.classList.remove("hidden");
};

// Handle name submission
submitNameBtn.addEventListener("click", () => {
  const name = usernameInput.value.trim();
  if (!name) {
    alert("Please enter your name!");
    return;
  }
  userName = name;
  namePopup.classList.add("hidden");
  originalGoToFrontendQuiz();

  toggleLeaderboardBtn.style.display = "block";

  saveLeaderboard(); 
  renderLeaderboard();
});

// Leaderboard functions
function saveLeaderboard() {
  let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];
  const existing = leaderboard.find(entry => entry.name === userName);
  if (existing) {
    if (userScore > existing.score) existing.score = userScore;
  } else {
    leaderboard.push({ name: userName, score: userScore });
  }
  leaderboard.sort((a, b) => b.score - a.score);
  localStorage.setItem("leaderboard", JSON.stringify(leaderboard));
}


// Extend checkAnswer for scoring
const originalCheckAnswer = checkAnswer;
checkAnswer = function(selectedIndex) {
  const q = currentQuestions[currentQuestionIndex];
  if (selectedIndex === q.answer) userScore++;

  originalCheckAnswer(selectedIndex);

  if (currentQuestionIndex + 1 === currentQuestions.length) {
    setTimeout(() => {
      saveLeaderboard();
      renderLeaderboard();
      userScore = 0;
    }, 3200);
  }
};