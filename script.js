
document.addEventListener("DOMContentLoaded", () =>{
    const question = document.getElementById("q");
    const options = document.querySelectorAll(".opt");
    const submitButton = document.getElementById("submit");
    submitButton.disabled =true;
    const scoreDisp = document.getElementById("score");
    const nextbtn = document.getElementById("nxt");
    const questionTimer = document.getElementById("questiontime");
    const quizTimer = document.getElementById("quiztime");
    const result = document.querySelector(".showscore");
    const quizPage = document.querySelector(".page");
    const resultPage = document.querySelector(".resultpage");
    let hr = 0;
    let min = 0;
    let sec = 0;
    let time;
    let qTime =30;
    let correctAnswer;
    let score = 0;
    let currentQuestion = 0;
    let questionCounter = quizQuestions.length;
    let quizInterval;
    let selectedOptionValue = "";
    let selected;
    let hasRun = false;
  let qinterval;
    const finalTime = document.querySelector(".time");
    const finalScore = document.querySelector(".showscore");
    const finalMessage = document.querySelector(".message");


    function shuffleQuestions(x){
  for(let i = x.length - 1; i > 0; i--){
    let j = Math.floor(Math.random() * (i + 1));
    [x[i], x[j]] = [x[j], x[i]];
  }
}
  shuffleQuestions(quizQuestions);

    function showStats(){
  clearInterval(quizInterval);
  resultPage.parentElement.classList.remove("noDisplay")
  quizPage.classList.add("noDisplay");
  if(score>=3){
  finalScore.innerHTML = `🎉${score}/${questionCounter}🎉`;
  finalMessage.innerHTML = "WELL DONE!";
  }else{
     finalScore.innerHTML = `😭${score}/${questionCounter}😭`;
     finalMessage.innerHTML = "MAYBE GIVE IT ANOTHER TRY?!";
  }
   finalTime.innerHTML = `Quiz completed in: ${hr}:${min}:${sec}`;
}
    nextbtn.addEventListener("click", () => {
     if(currentQuestion < quizQuestions.length){
    generate();
  } else {
    showStats();
  }});

  function timerIncrement(){
  sec++;
  if(sec > 59){
    sec = 0;
    min++;
  }
  if(min > 59){
    min = 0;
    hr++;
  }
  time =  hr +" : " + min + " : " + sec;
}


function quizIncrement(){
  timerIncrement();
  quizTimer.innerHTML = time;
}

function startTimer() {
  quizInterval = setInterval(quizIncrement,1000);
}

    options.forEach(opt =>{
    opt.addEventListener("click", select);
    });
    nextbtn.addEventListener('click', () => {
  if (!hasRun) {
    startTimer();
    hasRun = true;
  }
});
    function generate(){
    clearInterval(qinterval);
    qinterval = setInterval(function qtimer(){
      if(qTime>0){
    qTime--;
    questionTimer.innerHTML=qTime;
      }else{
        clearInterval(qinterval);
        qTime = 30;
        questionTimer.innerHTML=qTime;
        alert("Question time up! go to next question.");
        nextbtn.disabled = false;
        submitButton.disabled = true;
        nextbtn.classList.remove("nohover");
        submitButton.classList.add("nohover");
        currentQuestion++;
      }
      },1000);
    selectedOptionValue = "";
    console.log(sec);
    options.forEach(opt => opt.classList.remove("selected","correct","incorrect"));
    question.textContent = quizQuestions[currentQuestion].question;
    correctAnswer = quizQuestions[currentQuestion].correctAnswer;
   
    options.forEach((opt,idx) =>{      
      opt.textContent = quizQuestions[currentQuestion].options[idx];
      opt.value = quizQuestions[currentQuestion].options[idx];
       })
      nextbtn.disabled = true;
      submitButton.disabled = false;
      submitButton.classList.remove("nohover");
      nextbtn.classList.add("nohover");
    }

    function select(e) {
      options.forEach(opt => opt.classList.remove("selected"));
      selectedOptionValue = e.target.value;
      selected = e.target;
      e.target.classList.add('selected');
    }

   submitButton.addEventListener("click", check);

function check(){
if(selectedOptionValue == ""){
    alert("Please select an option first");
    return;
  }
if(selectedOptionValue == correctAnswer){
    score++;
    scoreDisp.textContent = score;
    selected.classList.add("correct");
  } else{
    selected.classList.add("incorrect");
    
  }
console.log(score);
nextbtn.disabled = false;
submitButton.disabled = true;
nextbtn.classList.remove("nohover");
submitButton.classList.add("nohover");
currentQuestion++;
clearInterval(qinterval);
qTime = 30;
questionTimer.innerHTML = qTime;
}
});



