const input = document.querySelector('.text-input');
const output = document.querySelector('.output');


input.addEventListener('input', function () {
  output.textContent = input.value;
});