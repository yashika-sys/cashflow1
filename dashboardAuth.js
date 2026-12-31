
const API_URL = "/api/auth";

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
