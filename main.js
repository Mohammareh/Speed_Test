const btn = [
  document.getElementById("btn1"),
  document.getElementById("btn2"),
  document.getElementById("btn3"),
  document.getElementById("btn4"),
];
const timerBtn = document.getElementById("timer");
const timer = document.getElementById("timer-label");
const scoreTxt = document.getElementById("score-text");
const restartBtn = document.getElementById("restart-btn");

let countDown = 3;
let currentRandomNumber;
let score = 0;
let millisecond = 1000;

function start() {
  timerBtn.remove();
  btn[0].style.visibility = "visible";
  btn[1].style.visibility = "visible";
  btn[2].style.visibility = "visible";
  btn[3].style.visibility = "visible";
  randomButtonFlash();
  timer.style.visibility = "visible";
  counter();
}

function restart() {
  timer.style.visibility = "hidden";
  restartBtn.style.visibility = "hidden";
  countDown = 3;
  timer.style.color = "green";
  timer.textContent = 3;
  score = 0;
  scoreTxt.textContent = score;
  start();
}

function updateScore() {
  score++;
  scoreTxt.textContent = score;
}

function counter() {
  const intervalId = setInterval(() => {
    //the game is running
    if (countDown > 0) {
      countDown--;
      timer.textContent = countDown;
    }
    // You Lost :)
    else {
      timer.style.color = "red";
      timer.textContent = "You Lost :)";
      btn[0].style.visibility = "hidden";
      btn[1].style.visibility = "hidden";
      btn[2].style.visibility = "hidden";
      btn[3].style.visibility = "hidden";
      restartBtn.style.visibility = "visible";
      btn[currentRandomNumber].classList.remove("click");
      btn[currentRandomNumber].textContent = "Button";
      clearInterval(intervalId);
    }
  }, 1000);
}

function randomNumberGenerator() {
  return Math.floor(Math.random() * 4);
}

function randomButtonFlash() {
  currentRandomNumber = randomNumberGenerator();
  btn[currentRandomNumber].classList.add("click");
  btn[currentRandomNumber].textContent = "Click Me";
  btn[currentRandomNumber].addEventListener("click", randomButtonClicked, {
    once: true,
  });
}

function randomButtonClicked() {
  timer.textContent = 3;
  countDown = 3;
  btn[currentRandomNumber].classList.remove("click");
  btn[currentRandomNumber].textContent = "Button";
  randomButtonFlash();
  updateScore();
}

timerBtn.addEventListener("click", start);
restartBtn.addEventListener("click", restart);

// let seconds = 3;

// let countdown = setInterval(() => {
//   if (seconds > 0) {
//     timer.textContent = seconds;
//     seconds--;
//   } else if (seconds <= 0) {
//     clearInterval(countdown);
//     timer.textContent = "Times out :)";
//     timer.style.color = "red";
//   }
// }, 1000);
