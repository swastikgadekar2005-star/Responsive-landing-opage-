const modal = document.getElementById("joinModal");
const openBtns = document.querySelectorAll(".join-trigger");
const closeBtn = document.querySelector(".close");

openBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    modal.style.display = "flex";
  });
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

modal.addEventListener("click", e => {
  if (e.target === modal) modal.style.display = "none";
});