// index.js
const loginBox = document.getElementById("login-box");
const signupBox = document.getElementById("signup-box");
const authPage = document.getElementById("auth-page");
const dashboardPage = document.getElementById("dashboard-page");

function toggleSignup() {
  loginBox.classList.toggle("form-hidden");
  signupBox.classList.toggle("form-hidden");
}

function showDashboard() {
  authPage.style.display = "none";
  dashboardPage.style.display = "flex";
}

function logout() {
  dashboardPage.style.display = "none";
  authPage.style.display = "flex";
  signupBox.classList.add("form-hidden");
  loginBox.classList.remove("form-hidden");
}

// optional: prevent form submits if you later use <form>
document.addEventListener("DOMContentLoaded", () => {
  // If you ever wrap inputs in <form>, this prevents page reload
  document.querySelectorAll("form").forEach(f => {
    f.addEventListener("submit", (e) => e.preventDefault());
  });
});
