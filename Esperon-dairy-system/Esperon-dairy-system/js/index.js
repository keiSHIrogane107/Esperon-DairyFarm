// Loading animation
let progress = 0;
const progressBar = document.getElementById('progressBar');

const interval = setInterval(() => {
    progress += Math.random() * 15;
    if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setTimeout(() => {
            window.location.href = "login.html";
        }, 500);
    }
    progressBar.style.width = progress + '%';
}, 200);