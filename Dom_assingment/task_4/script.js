const box = document.querySelector(".box");
const btnright = document.querySelector(".right");
const btnleft = document.querySelector(".left");

let angle = 0;

btnright.addEventListener("click", () => {
  angle += 45;
  box.style.transform = `rotate(${angle}deg)`;
});

btnleft.addEventListener("click", () => {
  angle -= 45;
  box.style.transform = `rotate(${angle}deg)`;
});
