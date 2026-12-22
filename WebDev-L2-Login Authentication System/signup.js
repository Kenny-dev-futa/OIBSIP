// REGISTRATION PAGE

const signupForm = document.getElementById("signupForm");

const usernameInput = document.getElementById("username");
const emailInput = document.getElementById("signupEmail");
const passwordInput = document.getElementById("signupPassword");
const confirmPasswordInput = document.getElementById("confirmPassword");

const signupMessage = document.getElementById("signupMessage");
const passwordMatchMessage = document.getElementById("passwordMatchMessage");

// Already logged in? Go straight to the dashboard.
if (getSession()) {
    window.location.replace(DASHBOARD_PAGE);
}

// Live check: tell the user while typing whether both passwords match
function checkPasswordMatch() {
    if (!confirmPasswordInput.value) {
        clearMessage(passwordMatchMessage);
        confirmPasswordInput.removeAttribute("aria-invalid");
        return;
    }

    if (passwordInput.value === confirmPasswordInput.value) {
        showMessage(passwordMatchMessage, "Passwords match.", "success");
        confirmPasswordInput.setAttribute("aria-invalid", "false");
    } else {
        showMessage(passwordMatchMessage, "Passwords do not match.", "error");
        confirmPasswordInput.setAttribute("aria-invalid", "true");
    }
}

passwordInput.addEventListener("input", checkPasswordMatch);
confirmPasswordInput.addEventListener("input", checkPasswordMatch);

async function handleSubmit(event) {
    event.preventDefault();

    const username = usernameInput.value.trim();
    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    // 1. No empty fields
    if (!username || !email || !password || !confirmPassword) {
        showMessage(signupMessage, "Please fill in all fields.", "error");
        return;
    }

    // 2. Valid email format
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showMessage(signupMessage, "Please enter a valid email address.", "error");
        return;
    }

    // 3. Password: at least 8 characters
    if (password.length < 8) {
        showMessage(signupMessage, "Password must contain at least 8 characters.", "error");
        return;
    }

    // 4. Password: at least one number
    if (!/\d/.test(password)) {
        showMessage(signupMessage, "Password must contain at least one number.", "error");
        return;
    }

    // 5. Passwords must match
    if (password !== confirmPassword) {
        showMessage(signupMessage, "Passwords do not match.", "error");
        confirmPasswordInput.focus();
        return;
    }

    // 6. Duplicate username / email
    const users = getUsers();

    const alreadyExists = users.some(user =>
        user.username.toLowerCase() === username.toLowerCase() ||
        user.email === email
    );

    if (alreadyExists) {
        showMessage(signupMessage, "Username or email already exists.", "error");
        return;
    }

    // 7. Hashing needs a secure context (localhost or HTTPS)
    if (!window.crypto || !window.crypto.subtle) {
        showMessage(signupMessage, "Secure password hashing is unavailable. Use localhost or HTTPS.", "error");
        return;
    }

    const submitButton = signupForm.querySelector(".auth-button");
    submitButton.disabled = true;
    submitButton.textContent = "Registering...";

    try {
        const salt = generateSalt();
        const { hash, iterations } = await hashPassword(password, salt);

        users.push({
            username,
            email,
            salt: toBase64(salt),
            passwordHash: hash,
            iterations
        });
        saveUsers(users);

        showMessage(signupMessage, "Registration successful! Redirecting to login...", "success");
        signupForm.reset();

        setTimeout(() => {
            window.location.href = LOGIN_PAGE;
        }, 1500);

    } catch (error) {
        console.error("Registration error:", error);
        showMessage(signupMessage, "Something went wrong. Please try again.", "error");
        submitButton.disabled = false;
        submitButton.textContent = "Register";
    }
}

signupForm.addEventListener("submit", (event) => {
    handleSubmit(event).catch(() => {
        showMessage(signupMessage, "Something went wrong. Please try again.", "error");
    });
});