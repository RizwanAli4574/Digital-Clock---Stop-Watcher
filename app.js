// Time Function 

function showTime() {
  let now = new Date()
  let hour = now.getHours()

  let ampm = "AM"
  if (hour >= 12) ampm = "PM"
  if (hour === 0) hour = 12
  else if (hour > 12) hour -= 12

  hour = String(hour).padStart(2, "0")
  let min = String(now.getMinutes()).padStart(2, "0")
  let sec = String(now.getSeconds()).padStart(2, "0")

  document.querySelector(".time").textContent = `${hour}:${min}:${sec} ${ampm}`
}

setInterval(showTime, 1000)
showTime()

// Date Function 

 function showDate() {
      let currentDate = new Date().toDateString();   
      document.getElementById("date").innerText = currentDate;
    }

showDate()


// Stop Watch Function 
let timerInterval;
let remainingTime = 0;
let isRunning = false ;

const display = document.getElementById("stopwatch-display");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");

// statBtn
startBtn.addEventListener("click" , () => {
if (remainingTime === 0) {
  let userInput = prompt("Kitne seconds ka timer chalana hai? ")
 remainingTime = userInput

if (isNaN(remainingTime ) || remainingTime <= 0){
     alert("Valid seconds enter karo!")
     return
}} 


isRunning = true

timerInterval = setInterval( () => {
  if (timerInterval <=0 ){
    clearInterval(timerInterval)
    isRunning = false
    display.innerText = "Time's Up ⏰"
  } else {
    updateDisplay(remainingTime);
    remainingTime--;
  }
}, 1000);

})

// stopBtn
stopBtn.addEventListener("click" , () => {
 clearInterval(timerInterval)
 isRunning = flase
})

// resetBtn
resetBtn.addEventListener("click" , () => {
  clearInterval(timerInterval)
  remainingTime = 0;
  isRunning = false ;
  display.innerText = "00:00:00";
})

// Displau Update
function updateDisplay(seconds) {
  let hrs = Math.floor(seconds / 3600);
  let mins = Math.floor(seconds % 3600 / 60);
  let secs = Math.floor(seconds % 60)

  let h = String(hrs).padStart(2, "0")
  let m = String(mins).padStart(2, "0")
  let s = String(secs).padStart(2, "0")

  display.innerText = `${h}:${m}:${s}`;
}