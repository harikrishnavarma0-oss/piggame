"use strict";
// selectiing elements
const player1 = document.querySelector(".player-1");
const player2 = document.querySelector(".player-2");
const playerscore1 = document.querySelector(".player-score-1");
const playerscore2 = document.querySelector(".player-score-2");
const dice = document.querySelector(".dice-img");
const currentscore1 = document.querySelector(".current-score-1");
const currentscore2 = document.querySelector(".current-score-2");
const newgame = document.querySelector(".new-game");
const rolldice = document.querySelector(".roll-dice");
const hold = document.querySelector(".hold");
const win = document.querySelector(".win");
const win2 = document.querySelector(".win-2");


const scores = [0, 0];
let currentScore = 0;
let activePlayer = 0;
let playing = true;
let p1 = 0;
let p2 = 0;
// color.classList.add("hidden");

playerscore1.textContent = 0;
playerscore2.textContent = 0;
dice.classList.add("hidden");
win.classList.add("hidden");
win2.classList.add("hidden");

function switchplayer() {
  document.querySelector(`.current-score-${activePlayer + 1}`).textContent = 0;
  currentScore = 0;
  activePlayer = activePlayer === 0 ? 1 : 0;
}

rolldice.addEventListener("click", function () {
    if (!playing) return;
  // genarate 1-6 random numbers
  const diceel = Math.trunc(Math.random() * 6) + 1;

  // display dice
  dice.classList.remove("hidden");
  dice.src = `dice-${diceel}.png`;

  // check for rolled 1

  if (diceel !== 1) {
    currentScore = currentScore + diceel;
    document.querySelector(`.current-score-${activePlayer + 1}`).textContent =
      currentScore;
  } else {
    // // rolled a 1 -> reset current score display, reset currentScore and switch player
    switchplayer();
  }
});

hold.addEventListener("click", function () {
  if (!playing) return;
  if (activePlayer === 0) {
    p1 += currentScore;
    document.querySelector(`.player-score-${activePlayer + 1}`).textContent =
      p1;
  }
   else {
    p2 += currentScore;
    document.querySelector(`.player-score-${activePlayer + 1}`).textContent =
      p2;
  }
  if (p1 >= 100) {
    win.classList.remove("hidden");
    playing = false; // <-- stop game
    return;
  }
  if (p2 >= 100) {
    win2.classList.remove("hidden");
    playing = false; // <-- stop game
    return;
    
  }
  currentScore = 0;
  document.querySelector(`.current-score-${activePlayer + 1}`).textContent = 0;
  switchplayer();
});
newgame.addEventListener("click", function () {

 activePlayer = 0;
 playing = true;
 p1 = 0;
 p2 = 0;
  currentScore=0;

 playerscore1.textContent = 0;
playerscore2.textContent = 0;
dice.classList.add("hidden");
win.classList.add("hidden");
win2.classList.add("hidden");
// setActivePlayerUI();

});
function setActivePlayerUI() {
  document.querySelector(".player-1").classList.remove("active-turn");
  document.querySelector(".player-2").classList.remove("active-turn");

  document
    .querySelector(`.player-${activePlayer + 1}`)
    .classList.add("active-turn");
}
function switchplayer() {
  document.querySelector(`.current-score-${activePlayer + 1}`).textContent = 0;
  currentScore = 0;
  activePlayer = activePlayer === 0 ? 1 : 0;
  setActivePlayerUI(); // update text color
}
 // Player 1 starts red
