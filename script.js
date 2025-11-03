console.log("Welcome to Tic Tac Toe");

// Audio objects (files are in same folder)
let music = new Audio("music.mp3");
let audioTurn = new Audio("ting.mp3");
let gameover = new Audio("gameover.mp3");

let turn = "X";
let isgameover = false;
let musicStarted = false; // to avoid trying autoplay before user interacts

// Function to change the turn
const changeTurn = () => {
  return turn === "X" ? "0" : "X";
};

// Function to check for a win
const checkWin = () => {
  let boxtext = document.getElementsByClassName("boxtext");
  let wins = [
    [0, 1, 2, 5, 5, 0],
    [3, 4, 5, 5, 15, 0],
    [6, 7, 8, 5, 25, 0],
    [0, 3, 6, -5, 15, 90],
    [1, 4, 7, 5, 15, 90],
    [2, 5, 8, 15, 15, 90],
    [0, 4, 8, 5, 15, 45],
    [2, 4, 6, 5, 15, 135],
  ];

  wins.forEach((e) => {
    if (
      boxtext[e[0]].innerText === boxtext[e[1]].innerText &&
      boxtext[e[2]].innerText === boxtext[e[1]].innerText &&
      boxtext[e[0]].innerText !== ""
    ) {
      document.querySelector(".info").innerText = boxtext[e[0]].innerText + " Won";
      isgameover = true;

      // play gameover sound (make sure file exists and name is exact)
      try {
        gameover.currentTime = 0;
        gameover.play().catch((err) => console.warn("gameover.play() blocked:", err));
      } catch (err) {
        console.error("gameover play error:", err);
      }

      // optional: pause background music on game over
      try {
        if (!music.paused) music.pause();
      } catch (err) {
        console.warn("music pause error:", err);
      }

      document.querySelector(".imgbox").getElementsByTagName("img")[0].style.width = "200px";
      document.querySelector(".line").style.transform = `translate(${e[3]}vw, ${e[4]}vw) rotate(${e[5]}deg)`;
      document.querySelector(".line").style.width = "20vw";
    }
  });
};

// Start music on first user interaction (to avoid autoplay-block)
const startMusicOnUserGesture = () => {
  if (!musicStarted) {
    musicStarted = true;
    music.loop = true; // background music loops
    music.volume = 0.5; // adjust default volume (0.0 - 1.0)
    music.currentTime = 0;
    music.play().catch((err) => {
      // if browser blocks autoplay, just log it (music will remain paused)
      console.warn("Background music playback blocked by browser:", err);
    });
  }
};

// Game Logic
let boxes = document.getElementsByClassName("box");
Array.from(boxes).forEach((element) => {
  let boxtext = element.querySelector(".boxtext");

  // Also start music on the very first click anywhere on a box
  element.addEventListener("click", (e) => {
    startMusicOnUserGesture();

    if (boxtext.innerText === "" && !isgameover) {
      boxtext.innerText = turn;
      turn = changeTurn();

      // play the click/turn sound
      try {
        audioTurn.currentTime = 0;
        audioTurn.play().catch((err) => console.warn("audioTurn.play() blocked:", err));
      } catch (err) {
        console.error("audioTurn play error:", err);
      }

      checkWin();
      if (!isgameover) {
        document.getElementsByClassName("info")[0].innerText = "Turn for " + turn;
      }
    }
  });
});

// Reset button handling
const resetBtn = document.getElementById("reset") || window.reset;
if (!resetBtn) console.warn("Reset button not found: ensure an element with id='reset' exists");

if (resetBtn) {
  resetBtn.addEventListener("click", () => {
    let boxtexts = document.querySelectorAll(".boxtext");
    Array.from(boxtexts).forEach((element) => {
      element.innerText = "";
    });
    turn = "X";
    isgameover = false;
    document.querySelector(".line").style.width = "0vw";
    document.getElementsByClassName("info")[0].innerText = "Turn for " + turn;
    document.querySelector(".imgbox").getElementsByTagName("img")[0].style.width = "0px";

    // stop gameover sound and reset its time so it can play again later
    try {
      gameover.pause();
      gameover.currentTime = 0;
    } catch (err) {
      console.warn("Error resetting gameover audio:", err);
    }

    // resume or restart background music if it was playing earlier
    try {
      if (musicStarted) {
        music.currentTime = 0;
        music.play().catch((err) => console.warn("music.play() on reset blocked:", err));
      }
    } catch (err) {
      console.warn("music restart error:", err);
    }
  });
}

// Optional: start music when the user first taps/clicks anywhere on the document
document.addEventListener("click", startMusicOnUserGesture, { once: true });

// Debug: check that audio files are reachable (case sensitive)
music.addEventListener("error", () => console.error("Failed to load music.mp3 — check filename and path (case-sensitive)"));
gameover.addEventListener("error", () => console.error("Failed to load gameover.mp3 — check filename and path (case-sensitive)"));
audioTurn.addEventListener("error", () => console.error("Failed to load ting.mp3 — check filename and path (case-sensitive)"));

