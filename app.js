let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let clickSound = new Audio("sfx/click.mp3");
let winnerSound = new Audio("sfx/winner.mp3");
let drawSound = new Audio("sfx/draw.mp3");
let msgPara = document.querySelector("#msg");
let newBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");

let count = 0;
let turnO = true; //*if turnO===true then "player O" turn, else false then "player X" turn

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [3, 4, 5],
  [6, 7, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
];

const eachTurn = (box) => {
  if (turnO) {
    box.innerText = "O";
    box.style.color = "bisque";
    turnO = false;
  } else {
    box.innerText = "X";
    box.style.color = "#f3bba9";
    turnO = true;
  }
  box.disabled = true;
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    console.log("box was clicked");
    clickSound.currentTime = 0;
    clickSound.play().catch(() => {});
    eachTurn(box);
    checkWinner();
    updateDraw();
  });
});

const disableBoxes = () => {
  for (let btn1 of boxes) {
    btn1.disabled = true;
  }
};

const showWinner = (pos0Val) => {
  msgPara.innerText = `Winner is ${pos0Val}`;
  msgContainer.classList.remove("hide");
  disableBoxes();
};

const showDraw = () => {
  msgPara.innerText = "Game was Draw!";
  msgContainer.classList.remove("hide");
  drawSound.currentTime = 0;
  drawSound.play().catch(() => {});
};

const updateDraw = () => {
  count++;
  if (count >= 9) {
    showDraw();
    count = 0;
  }
};

const checkWinner = () => {
  for (let pattern of winPatterns) {
    let pos0Val = boxes[pattern[0]].innerText;
    let pos1Val = boxes[pattern[1]].innerText;
    let pos2Val = boxes[pattern[2]].innerText;

    if (pos0Val != "" && pos1Val != "" && pos2Val != "") {
      if (pos0Val === pos1Val && pos1Val === pos2Val) {
        showWinner(pos0Val);
        count = 0;
        console.log(`winner is ${pos0Val}`);
        winnerSound.currentTime = 0;
        winnerSound.play().catch(() => {});
      }
    }
  }
};

const enableBoxes = () => {
  for (let btn2 of boxes) {
    btn2.disabled = false;
    btn2.innerText = "";
  }
};

const restart = () => {
  turnO = true;
  count = 0;
  enableBoxes();
  msgContainer.classList.add("hide");
};

resetBtn.addEventListener("click", () => {
  resetBtn.style.color = "#548687";
  clickSound.currentTime = 0;
  clickSound.play().catch(() => {});
  newBtn.style.color = "black";
  restart();
});

newBtn.addEventListener("click", () => {
  newBtn.style.color = "#548687";
  clickSound.currentTime = 0;
  clickSound.play().catch(() => {});
  resetBtn.style.color = "black";
  restart();
});
