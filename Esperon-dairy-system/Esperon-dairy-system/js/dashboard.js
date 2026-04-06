// Check login
const username = localStorage.getItem("username");

if (!username) {
    alert("Please login first!");
    window.location.href = "login.html";
} else {
    document.getElementById("userDisplay").textContent = username;
}

// Logout
function logout() {
    localStorage.removeItem("username");
    localStorage.removeItem("password");

    alert("Logged out!");
    window.location.href = "login.html";
}