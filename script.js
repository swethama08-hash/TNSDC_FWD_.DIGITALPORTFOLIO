const dreamBtn = document.getElementById("dream-btn");
const dreamText = document.getElementById("dream-text");

dreamBtn.addEventListener("click", () => {
  dreamText.classList.toggle("show");
});