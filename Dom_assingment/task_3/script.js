const box = document.querySelector(".box")
const btn = document.querySelector(".btn")


btn.addEventListener("click", () => {
    if (box.style.display === "none") {
        box.style.display = "flex";
    } else {
        box.style.display = "none"
    }
});