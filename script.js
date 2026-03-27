const questions = [
  { 
    question: "What is Joe's purpose?", 
    answer: "To serve the growth of our people, our clients, our country and our world through the greatness of creativity.",
    background: "images/Sad.jpg"
  },
  {
    question: "What are the Joe Values?",
    letters: ["G","R","O","W","T","H"],
    parts: ["Greatness","Respect","Ownership","Work","Trust","Honesty"],
    background: "images/Mars.jpeg"
  },
  { 
    question: "What does the Greatness value stand for?", 
    answer: "Be the best that I can be.",
    background: "images/Banana.jpg"
  },
  { 
    question: "What does the Respect value stand for?", 
    answer: "Hold myself and others in high regard.",
    background: "images/Basketball.jpeg"
  },
  { 
    question: "What does the Ownership value stand for?", 
    answer: "If it's to be, it's up to me.",
    background: "images/Pink.jpg"
  },
  { 
    question: "What does the Work value stand for?", 
    answer: "Stretch my mind to make magic.",
    background: "images/Birds.jpg"
  },
  { 
    question: "What does the Trust value stand for?", 
    answer: "Believe in the potential of every Joe.",
    background: "images/Guy.jpg"
  },
  { 
    question: "What does the Honesty value stand for?", 
    answer: "Great work is built on honesty.",
    background: "images/Girl.jpg"
  },
  { 
    question: "What is Joe's Vision?", 
    answer: "To create a communication group that is a shining example to the world.",
    background: "images/Grass.jpg"
  },
  {
    question: "What are the 4 pillars of Joe?",
    letters: ["1","2","3","4"],
    parts: ["Growth of our people","Diversity and Inclusion","Conscious Leadership","World-class product that grows brands"],
    background: "images/Touch.jpg"
  }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 60;
let timer;

const questionEl = document.getElementById("question");
const inputEl = document.getElementById("answerInput");
const multiContainer = document.getElementById("multiInputs");
const submitBtn = document.getElementById("submitBtn");
const backBtn = document.getElementById("backBtn");
const scoreEl = document.getElementById("score");
const highScoreEl = document.getElementById("highScore");
const timerEl = document.getElementById("timer");
const progressEl = document.getElementById("progress");
const quizContainer = document.querySelector('.quiz-container');

function loadQuestion(fade=true) {
  clearInterval(timer);
  const q = questions[currentQuestion];

  if(fade) quizContainer.style.opacity = 0;

  setTimeout(() => {
    document.body.style.background = `url('${q.background}') no-repeat center center`;
    document.body.style.backgroundSize = "cover";

    questionEl.textContent = q.question;
    progressEl.textContent = `Question ${currentQuestion+1}/${questions.length}`;

    if(q.letters){
      inputEl.style.display = "none";
      multiContainer.innerHTML = "";
      q.letters.forEach((letter,i)=>{
        const div = document.createElement("div");
        div.className = "vertical-stack";  // vertical
        const label = document.createElement("label");
        label.textContent = letter;
        const input = document.createElement("input");
        input.type="text";
        input.dataset.index=i;
        input.placeholder=""; // no ellipses
        div.appendChild(label);
        div.appendChild(input);
        multiContainer.appendChild(div);
      });
    } else {
      inputEl.style.display = "block";
      inputEl.value = "";
      multiContainer.innerHTML = "";
    }

    if(fade) quizContainer.style.opacity = 1;

    timeLeft = 60;
    updateTimerDisplay();
    timerEl.classList.remove("red");
    timer = setInterval(()=>{
      timeLeft--;
      updateTimerDisplay();
      if(timeLeft<=10) timerEl.classList.add("red");
      if(timeLeft===0){
        clearInterval(timer);
        goNextQuestion();
      }
    },1000);

    inputEl.focus();
  }, fade?400:0);
}

function updateTimerDisplay(){
  const minutes=Math.floor(timeLeft/60).toString().padStart(2,'0');
  const seconds=(timeLeft%60).toString().padStart(2,'0');
  timerEl.textContent=`${minutes}:${seconds}`;
}

function goNextQuestion(){
  currentQuestion++;
  if(currentQuestion<questions.length) loadQuestion(true);
  else showResults();
}

function goBackQuestion(){
  if(currentQuestion>0){
    currentQuestion--;
    loadQuestion(true);
  }
}

submitBtn.onclick = ()=>{
  clearInterval(timer);
  const q = questions[currentQuestion];

  if(q.parts){
    const inputs=document.querySelectorAll("#multiInputs input");
    const correct = Array.from(inputs).every((input,i)=>input.value.trim().toLowerCase()===q.parts[i].toLowerCase());
    if(correct) score++;
  } else {
    if(inputEl.value.trim().toLowerCase()===q.answer.toLowerCase()) score++;
  }
  goNextQuestion();
};

backBtn.onclick = ()=>goBackQuestion();

inputEl.addEventListener("keypress",(e)=>{if(e.key==="Enter") submitBtn.click();});
multiContainer.addEventListener("keypress",(e)=>{if(e.key==="Enter") submitBtn.click();});

function showResults(){
  questionEl.textContent="Quiz Finished!";
  inputEl.style.display="none";
  multiContainer.innerHTML="";
  submitBtn.style.display="none";
  backBtn.style.display="none";
  scoreEl.textContent=`Score: ${score}/${questions.length}`;
  let highScore=localStorage.getItem("highScore")||0;
  if(score>highScore){ localStorage.setItem("highScore",score); highScore=score; }
  highScoreEl.textContent=`High Score: ${highScore}`;
}

quizContainer.style.transition="opacity 0.7s ease";
loadQuestion(false);