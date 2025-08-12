let button = document.querySelector("button");

button.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    button.classList.add("sun");
    button.innerHTML = '<i class="fa-solid fa-circle"></i>';
  } else {
    button.classList.remove("sun");
    button.innerHTML = "<i class='fa-solid fa-moon'></i>";
  }
});
