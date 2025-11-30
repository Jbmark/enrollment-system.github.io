document.addEventListener('DOMContentLoaded', () => {
    const loginButton = document.getElementById('loginButton');

    if (loginButton) {
        loginButton.addEventListener('click', function() {
            // 1. Show Toastify notification
            Toastify({
                text: "Navigating to the Login Page...",
                duration: 500, // Short duration to match instant navigation
                gravity: "top", 
                position: "center",
                style: {
                    background: "linear-gradient(to right, #85A947, #5c782d)",
                },
                stopOnFocus: true
            }).showToast();

            // 2. *** ACTUAL NAVIGATION CODE ***
            // Use setTimeout to allow the toast to show briefly before navigating.
            setTimeout(() => {
                // This line changes the page to login.html
                window.location.href = 'login.html'; 
            }, 500); 
            
        });
    }
});