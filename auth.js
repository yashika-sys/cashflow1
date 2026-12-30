
const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

const authMessage = document.getElementById("authMessage");

const API_URL = "https://cashflow2-aeov.vercel.app/api/auth";

// Switch to Login
loginTab.addEventListener("click", () => {
    loginForm.hidden = false;
    signupForm.hidden = true;

    loginTab.classList.add("active");
    signupTab.classList.remove("active");

    authMessage.textContent = "";
});

// Switch to Sign Up
signupTab.addEventListener("click", () => {
    loginForm.hidden = true;
    signupForm.hidden = false;

    signupTab.classList.add("active");
    loginTab.classList.remove("active");

    authMessage.textContent = "";
});

// Registration
signupForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
        authMessage.style.color = "red";
        authMessage.textContent = "Passwords do not match!";
        return;
    }

    try {
        const response = await fetch(`${API_URL}/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify({ name, email, password })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Registration failed");
        }
        localStorage.setItem("cashflow_user_id", data.user.id);

        authMessage.style.color = "green";
        authMessage.textContent = "Account created successfully!";

        window.location.href = "dashboard.html";

    } catch (error) {
        authMessage.style.color = "red";
        authMessage.textContent = error.message;
    }
});

// Login
loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Login failed");
        }
        localStorage.setItem("cashflow_user_id", data.user.id);

        authMessage.style.color = "green";
        authMessage.textContent = "Login successful!";

        window.location.href = "dashboard.html";

    } catch (error) {
        authMessage.style.color = "red";
        authMessage.textContent = error.message;
    }
});
