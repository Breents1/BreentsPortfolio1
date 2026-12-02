const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
  document.body.classList.add("lightMode");
  themeToggle.checked = false;
} else {
  document.body.classList.remove("lightMode");
  themeToggle.checked = true;
}

themeToggle.addEventListener("change", function () {
  if (themeToggle.checked) {
    document.body.classList.remove("lightMode");
    localStorage.setItem("theme", "dark");
  } else {
    document.body.classList.add("lightMode");
    localStorage.setItem("theme", "light");
  }
});