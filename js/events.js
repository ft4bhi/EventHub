
const themeToggle = document.getElementById("themeToggle");

// Load saved theme (Dark by default)
let savedTheme = localStorage.getItem("theme") || "dark";

// Apply saved theme
document.body.classList.toggle("light-mode", savedTheme === "light");

function updateButton() {
    if (savedTheme === "dark") {
        themeToggle.textContent = "☀️ Light";
    } else {
        themeToggle.textContent = "🌙 Dark";
    }
}

updateButton();

// Toggle theme
themeToggle.addEventListener("click", () => {

    if (savedTheme === "dark") {
        savedTheme = "light";
    } else {
        savedTheme = "dark";
    }

    localStorage.setItem("theme", savedTheme);

    document.body.classList.toggle("light-mode", savedTheme === "light");

    updateButton();
});
