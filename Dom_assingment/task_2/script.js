const box = document.querySelector(".box");
const btn = document.querySelector('.btn');


let currentColor = 'red';

btn.addEventListener('click', () => {
  if (currentColor === 'red') {
    box.style.backgroundColor = "green";
    currentColor = "green";
  }
  else if (currentColor === 'green') {
    box.style.backgroundColor = 'blue';
    currentColor = 'blue';
  }
  else {
    box.style.backgroundColor = 'red';
    currentColor = 'red';
  }
});