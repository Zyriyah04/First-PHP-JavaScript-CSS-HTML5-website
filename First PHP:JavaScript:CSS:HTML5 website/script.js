// script.js

// Adds an alert when the user clicks the "Start Your Journey" button

document.addEventListener("DOMContentLoaded", () => {
    const exploreBtn = document.getElementById("exploreBtn");
    
    if (exploreBtn) {
        exploreBtn.addEventListener("click", () => {
            alert("🚀 Get ready! Your Martian adventure is about to begin!");
        });
    }
});
