const red = document.querySelector(".red");
const yellow = document.querySelector(".yellow");
const green = document.querySelector(".green");

const stopBtn = document.querySelector(".stop");
const readyBtn = document.querySelector(".ready");
const goBtn = document.querySelector(".go");

function turnOffAll() {
  red.style.backgroundColor = "#555";
  yellow.style.backgroundColor = "#555";
  green.style.backgroundColor = "#555";
}

stopBtn.addEventListener("click", () => {
  turnOffAll();
  red.style.backgroundColor = "red";
});

readyBtn.addEventListener("click", () => {
  turnOffAll();
  yellow.style.backgroundColor = "yellow";
});

goBtn.addEventListener("click", () => {
  turnOffAll();
  green.style.backgroundColor = "green";
});