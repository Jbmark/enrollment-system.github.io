document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');

    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent page refresh

            const username = usernameInput.value.trim();
            const password = passwordInput.value.trim();

            // --- VALIDATION ---
            if (!username || !password) {
                Toastify({
                    text: "Please enter both Username and Password.",
                    duration: 3000,
                    gravity: "bottom",
                    position: "center",
                    style: {
                        background: "linear-gradient(to right, #e74c3c, #c0392b)",
                    }
                }).showToast();
                return;
            }

            // --- ROLE DETECTION (Front-end simulation) ---
            let role = "";

            if (username.startsWith("S") || username.startsWith("s")) {
                role = "student";
            } 
            else if (username.startsWith("I") || username.startsWith("i")) {
                role = "instructor";
            } 
            else {
                Toastify({
                    text: "Invalid username format. Use your Student ID or Instructor ID.",
                    duration: 3000,
                    gravity: "top",
                    position: "center",
                    style: {
                        background: "linear-gradient(to right, #e74c3c, #c0392b)",
                    }
                }).showToast();
                return;
            }

            // --- SUCCESS LOGIN TOAST ---
            Toastify({
                text: "Login successful! Redirecting...",
                duration: 1500,
                gravity: "top",
                position: "center",
                style: {
                    background: "linear-gradient(to right, #3E7B27, #2d5b1e)",
                }
            }).showToast();

            // --- REDIRECT BASED ON ROLE ---
            setTimeout(() => {
                if (role === "student") {
                    window.location.href = "student-dashboard.html";
                } 
                else if (role === "instructor") {
                    window.location.href = "instructor-dashboard.html";
                }
            }, 1500);
        });
    }
});
