// LOGIN PAGE (email + password)

const loginForm = document.getElementById("loginForm");

const loginEmail = document.getElementById("loginEmail");
const loginPassword = document.getElementById("loginPassword");
const loginMessage = document.getElementById("loginMessage");

// Already logged in? Go straight to the dashboard.
if (getSession()) {
    window.location.replace(DASHBOARD_PAGE);
}

// Compare the entered password with the stored hash
async function verifyPassword(password, user) {
    try {
        const { hash, iterations } = await hashPassword(password, fromBase64(user.salt));
        return hash === user.passwordHash && iterations === user.iterations;
    } catch (error) {
        console.error("Password verification error:", error);
        return false;
    }
}

async function handleSubmit(event) {
    event.preventDefault();

    const email = loginEmail.value.trim().toLowerCase();
    const password = loginPassword.value;

    // No empty fields
    if (!email || !password) {
        showMessage(loginMessage, "Please fill in all fields.", "error");
        return;
    }

    if (!window.crypto || !window.crypto.subtle) {
        showMessage(loginMessage, "Secure password hashing is unavailable. Use localhost or HTTPS.", "error");
        return;
    }

    const loginButton = loginForm.querySelector(".auth-button");
    loginButton.disabled = true;
    loginButton.textContent = "Logging in...";

    try {
        const user = getUsers().find(account => account.email.toLowerCase() === email);

        // One message for wrong email OR wrong password
        if (!user || !(await verifyPassword(password, user))) {
            showMessage(loginMessage, "Invalid email or password.", "error");
            loginButton.disabled = false;
            loginButton.textContent = "Login";
            return;
        }

        sessionStorage.setItem(SESSION_KEY, JSON.stringify({
            username: user.username,
            email: user.email,
            loginTime: new Date().toISOString()
        }));

        showMessage(loginMessage, "Login successful!", "success");
        window.location.href = DASHBOARD_PAGE;

    } catch (error) {
        console.error("Login error:", error);
        showMessage(loginMessage, "Something went wrong. Please try again.", "error");
        loginButton.disabled = false;
        loginButton.textContent = "Login";
    }
}

loginForm.addEventListener("submit", (event) => {
    handleSubmit(event).catch(() => {
        showMessage(loginMessage, "Something went wrong. Please try again.", "error");
    });
});