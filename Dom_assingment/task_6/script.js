const btn = document.querySelector('.mode-btn');

let isDark = false;

btn.addEventListener('click', () => {
  if (isDark === false) {
    document.body.style.backgroundColor = 'black';
    
    isDark = true;
  } else {
    document.body.style.backgroundColor = 'white';
    
    isDark = false;
  }
});