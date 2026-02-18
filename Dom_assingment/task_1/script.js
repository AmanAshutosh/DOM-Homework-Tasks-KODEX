const para = document.querySelector("p");
const btn = document.querySelector(".btn");


btn.addEventListener("click", () => {
    if (para.innerText === "Hello") {
        para.innerText = "Welcome"
    } else {
        para.innerText = "Hello"
    }
});