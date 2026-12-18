// Get the login and register form containers by their IDs
const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");

// Get the "Sign Up" and "Login" toggle links
const showRegisterLink = loginForm.querySelector(".toggle-register");
const showLoginLink = registerForm.querySelector(".toggle-login");

// Switch from Login form to Register form when "Sign Up" is clicked
showRegisterLink.addEventListener("click", (event) => {
    event.preventDefault(); // Prevent the page from jumping to "#"
    loginForm.classList.remove("active");
    registerForm.classList.add("active");
});

// Switch from Register form to Login form when "Login" is clicked
showLoginLink.addEventListener("click", (event) => {
    event.preventDefault(); // Prevent the page from jumping to "#"
    registerForm.classList.remove("active");
    loginForm.classList.add("active");
});
