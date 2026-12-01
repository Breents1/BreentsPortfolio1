const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
  document.body.classList.add("lightMode");
  themeToggle.checked = true;
}

themeToggle.addEventListener("change", function () {
  document.body.classList.toggle("lightMode");

  if (document.body.classList.contains("lightMode")) {
    localStorage.setItem("theme", "light");
  } else {
    localStorage.setItem("theme", "dark");
  }
});
