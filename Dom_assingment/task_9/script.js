const btn = document.querySelector('.btn');
const msg = document.querySelector('.msg');


btn.addEventListener('click', function () {
  msg.textContent = 'button Clicked';
  btn.disabled = true;
});