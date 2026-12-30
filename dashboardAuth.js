
const API_URL = "http://127.0.0.1:5000/api/auth";

async function checkLogin() {
    try {
        const response = await fetch(`${API_URL}/me`, {
            method: "GET",
            credentials: "include"
        });

        if (!response.ok) {
            window.location.replace("auth.html");
            return;
        }

        const data = await response.json();

        console.log("Logged in as:", data.user.name);

    } catch (error) {
        window.location.replace("auth.html");
    }
}

checkLogin();
