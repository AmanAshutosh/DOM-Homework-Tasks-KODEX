const number1 = document.querySelector('.number');
const plusBtn = document.querySelector('.plus');
const minusBtn = document.querySelector('.minus');



let count = 0;

plusBtn.addEventListener('click', () => {
  count++;
  number1.textContent = count;
});


minusBtn.addEventListener('click', () => {
  if (count > 0){
    count--;
    number1.textContent = count;
  }
});
