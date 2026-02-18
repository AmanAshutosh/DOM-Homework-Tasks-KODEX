const box = document.querySelector('.box');

box.addEventListener("mouseenter", function () {
  box.style.backgroundColor = 'tomato';
});


box.addEventListener('mouseleave', function () {
  box.style.backgroundColor = "blue";
});