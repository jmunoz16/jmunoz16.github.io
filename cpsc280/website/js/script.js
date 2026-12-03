// =========================================================
// Juan Carlos Muñoz – Portfolio JavaScript
// 1) Dark / light mode   -> onclick="toggleTheme()" on the navbar button
// 2) Show / hide details -> onclick="toggleDetails(...)" on each project card
// 3) Contact form        -> shows a thank-you message (no email is really sent)
// =========================================================

// ---------- 1. Dark / light mode ----------
function toggleTheme() {
  // Add the class "dark-mode" to <body> if it isn't there, remove it if it is.
  // In style.css, body.dark-mode changes all the color variables.
  document.body.classList.toggle("dark-mode");

  var isDark = document.body.classList.contains("dark-mode");
  updateThemeButton(isDark);

  // Save the choice so the other page opens in the same mode.
  try {
    localStorage.setItem("theme", isDark ? "dark" : "light");
  } catch (error) {
    // Some browsers block saving for local files. The toggle still works.
  }
}

// Change the button text to match the current mode.
function updateThemeButton(isDark) {
  var button = document.getElementById("theme-btn");
  if (button) {
    button.textContent = isDark ? "☀️ Light mode" : "🌙 Dark mode";
  }
}

// Runs once when the page loads: if dark mode was saved, turn it on.
(function applySavedTheme() {
  var saved = null;
  try {
    saved = localStorage.getItem("theme");
  } catch (error) {}

  if (saved === "dark") {
    document.body.classList.add("dark-mode");
    updateThemeButton(true);
  }
})();

// ---------- 2. Show / hide project details ----------
function toggleDetails(detailsId, button) {
  var details = document.getElementById(detailsId);

  // The CSS class "show" changes display: none -> display: block.
  details.classList.toggle("show");

  if (details.classList.contains("show")) {
    button.textContent = "Hide details";
  } else {
    button.textContent = "Show details";
  }
}

// ---------- 3. Contact form ----------
function handleFormSubmit(event) {
  // Stop the browser from reloading the page.
  event.preventDefault();

  var name = document.getElementById("name").value.trim();
  var feedback = document.getElementById("form-feedback");

  feedback.textContent = "Thanks, " + name + "! Your message was received. I'll get back to you soon.";
  document.getElementById("contact-form").reset();
}
