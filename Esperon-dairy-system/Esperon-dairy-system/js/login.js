document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const savedUsername = localStorage.getItem("username");
    const savedPassword = localStorage.getItem("password");

    if (username === savedUsername && password === savedPassword) {
        alert("Login successful!");
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid username or password!");
    }
});

// Social login functions (placeholder - requires backend integration)
function loginWithGoogle() {
    alert("Google login integration requires backend setup. This is a placeholder.");
    // In a real implementation, you would redirect to Google's OAuth endpoint
    // Example: window.location.href = "https://accounts.google.com/oauth/authorize?client_id=YOUR_CLIENT_ID&redirect_uri=YOUR_REDIRECT_URI&scope=email profile&response_type=code";
}

function loginWithFacebook() {
    alert("Facebook login integration requires backend setup. This is a placeholder.");
    // In a real implementation, you would use Facebook SDK or redirect to Facebook OAuth
    // Example: window.location.href = "https://www.facebook.com/v12.0/dialog/oauth?client_id=YOUR_APP_ID&redirect_uri=YOUR_REDIRECT_URI&scope=email,public_profile";
}