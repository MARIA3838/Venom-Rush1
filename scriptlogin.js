// ---------------------------
// Login & Register Toggle UI
// ---------------------------
const container = document.querySelector('.container');
const registerBtn = document.querySelector('.register-btn');
const loginBtn = document.querySelector('.login-btn');

registerBtn.addEventListener('click', () => {
    container.classList.add('active');
});
loginBtn.addEventListener('click', () => {
    container.classList.remove('active');
});

// ---------------------------
// Actual Auth System
// ---------------------------
const registerForm = document.querySelector('.form-box.register form');
const loginForm = document.querySelector('.form-box.login form');

// 🔹 REGISTER: Save user data
registerForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const username = registerForm.querySelector('input[placeholder="Username"]').value.trim();
    const email = registerForm.querySelector('input[placeholder="Email"]').value.trim();
    const password = registerForm.querySelector('input[placeholder="Password"]').value.trim();

    if (!username || !email || !password) {
        alert("Please fill in all fields.");
        return;
    }

    // Save in localStorage
    const userData = { username, email, password };
    localStorage.setItem("venomrush_user", JSON.stringify(userData));

    alert("Registration successful! You can now log in.");
    container.classList.remove('active'); // Go back to login form
});

// 🔹 LOGIN: Check user data
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const username = loginForm.querySelector('input[placeholder="Username"]').value.trim();
    const password = loginForm.querySelector('input[placeholder="Password"]').value.trim();

    const storedUser = JSON.parse(localStorage.getItem("venomrush_user"));

    if (!storedUser) {
        alert("No user found. Please register first.");
        return;
    }

    if (storedUser.username === username && storedUser.password === password) {
        alert(`Welcome back, ${storedUser.username}!`);
        localStorage.setItem("venomrush_logged_in", "true");
        window.location.href = "index.html";
    } else {
        alert("Incorrect username or password!");
    }
});
