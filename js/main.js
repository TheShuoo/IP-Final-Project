const themeButton = document.getElementById("theme");

let savedTheme = "dark";

try {
  savedTheme = localStorage.getItem("portfolioTheme") || "dark";
} catch (error) {}

function setTheme(theme) {
  document.documentElement.classList.toggle("light", theme === "light");

  themeButton.textContent = theme === "light" ? "☾" : "☀";

  themeButton.title =
    theme === "light" ? "Switch to dark mode" : "Switch to light mode";

  try {
    localStorage.setItem("portfolioTheme", theme);
  } catch (error) {}
}

setTheme(savedTheme);

themeButton.addEventListener("click", () =>
  setTheme(
    document.documentElement.classList.contains("light") ? "dark" : "light",
  ),
);

document.getElementById("menu").addEventListener("click", () => {
  const open = document.getElementById("nav").classList.toggle("open");

  document.getElementById("menu").setAttribute("aria-expanded", String(open));
});

const greeting = document.getElementById("greeting");

if (greeting) {
  const hour = new Date().getHours();

  if (hour < 12) {
    greeting.textContent = "Good morning — welcome to my portfolio";
  } else if (hour < 18) {
    greeting.textContent = "Good afternoon — welcome to my portfolio";
  } else {
    greeting.textContent = "Good evening — welcome to my portfolio";
  }
}

const more = document.getElementById("more");

if (more) {
  more.addEventListener("click", () => {
    const content = document.getElementById("more-info");

    content.hidden = !content.hidden;

    more.textContent = content.hidden ? "Read more" : "Read less";

    more.setAttribute("aria-expanded", String(!content.hidden));
  });
}
