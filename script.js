let myName = "Arian";
console.log(myName);
const age = 19;
console.log(age);
function updateClock() {
    const now = new Date();
    document.getElementById("clock").textContent =
        now.toLocaleTimeString("fa-IR");

    document.getElementById("date").textContent =
        now.toLocaleDateString("fa-IR", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        });}
updateClock();
setInterval(updateClock, 1000);
function closeWelcome() {
    document.querySelector(".welcome-overlay").style.display = "none";
    document.body.style.overflow = "auto";
    localStorage.setItem("visited", "yes");}
if (localStorage.getItem("visited") === "yes") {
    document.querySelector(".welcome-overlay").style.display = "none";
    document.body.style.overflow = "auto";}
// تنظیم حالت ذخیره‌شده
const themeButton = document.getElementById("theme-button");
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    themeButton.querySelector(".switch-circle").textContent = "☀️";}
// تغییر حالت با کلیک
themeButton.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    this.querySelector(".switch-circle").textContent = isDark ? "☀️" : "🌙";});