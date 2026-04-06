document.getElementById("signupForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("newUsername").value;
    const password = document.getElementById("newPassword").value;

    localStorage.setItem("username", username);
    localStorage.setItem("password", password);

    alert("Account created successfully!");

    window.location.href = "login.html";
});

// Social signup functions (placeholder - requires backend integration)
function signupWithGoogle() {
    alert("Google signup integration requires backend setup. This is a placeholder.");
    // In a real implementation, you would redirect to Google's OAuth endpoint
    // Example: window.location.href = "https://accounts.google.com/oauth/authorize?client_id=YOUR_CLIENT_ID&redirect_uri=YOUR_REDIRECT_URI&scope=email profile&response_type=code";
}

function signupWithFacebook() {
    alert("Facebook signup integration requires backend setup. This is a placeholder.");
    // In a real implementation, you would use Facebook SDK or redirect to Facebook OAuth
    // Example: window.location.href = "https://www.facebook.com/v12.0/dialog/oauth?client_id=YOUR_APP_ID&redirect_uri=YOUR_REDIRECT_URI&scope=email,public_profile";
}