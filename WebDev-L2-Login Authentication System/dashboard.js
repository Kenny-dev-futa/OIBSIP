// PROTECTED DASHBOARD PAGE

const userName = document.getElementById("userName");
const userEmail = document.getElementById("userEmail");
const logoutButton = document.getElementById("logoutButton");

// No valid session? Send the visitor to the login page.
const session = getSession();

if (!session) {
    sessionStorage.removeItem(SESSION_KEY);
    window.location.replace(LOGIN_PAGE);
} else {
    userName.textContent = session.username;
    userEmail.textContent = session.email;
}

// Logout: clear the session and go back to login
logoutButton.addEventListener("click", () => {
    sessionStorage.removeItem(SESSION_KEY);
    window.location.replace(LOGIN_PAGE);
});

// Back button after logout: re-check when restored from the browser cache
window.addEventListener("pageshow", (event) => {
    if (event.persisted && !getSession()) {
        window.location.replace(LOGIN_PAGE);
    }
});