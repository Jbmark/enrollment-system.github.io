document.addEventListener('DOMContentLoaded', () => {
    const myClearanceBtn = document.getElementById('myClearanceBtn');

    // Bottom Navigation Buttons
    const navHomeBtn = document.getElementById('navHomeBtn');
    const navAcademicsBtn = document.getElementById('navAcademicsBtn');
    const navEnrollmentBtn = document.getElementById('navEnrollmentBtn');
    const navAccountBtn = document.getElementById('navAccountBtn');

    // Helper function for navigation 
    function setupNavigation(button, targetPage, message) {
        if (button) {
            button.addEventListener('click', () => {
                Toastify({
                    text: message,
                    duration: 500,
                    gravity: "top",
                    position: "center",
                    style: {
                        background: "linear-gradient(to right, #3E7B27, #2d5b1e)",
                    }
                }).showToast();
                
                // Navigate after the toast appears
                setTimeout(() => {
                    window.location.href = targetPage;
                }, 500); 
            });
        }
    }

    // --- Main Clearance Button Navigation ---
    setupNavigation(myClearanceBtn, 'student-my-clearance.html', 'Loading Clearance Status...');

    // --- Bottom Navigation Navigation ---
    setupNavigation(navHomeBtn, 'student-dashboard.html', 'Navigating to Home Page...');
    setupNavigation(navAcademicsBtn, 'student-academics.html', 'Navigating to Academics...');
    setupNavigation(navEnrollmentBtn, 'student-enrollment.html', 'Navigating to Enrollment. ..');
    setupNavigation(navAccountBtn, 'student-account.html', 'Navigating to Account...');

    // Note: navClearanceBtn is the current page, no navigation needed
});