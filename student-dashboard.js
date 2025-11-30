document.addEventListener('DOMContentLoaded', () => {
    const academicsBtn = document.getElementById('academicsBtn');
    const enrollmentBtn = document.getElementById('enrollmentBtn');
    const clearanceSurveyBtn = document.getElementById('clearanceSurveyBtn');
    const activateAccountBtn = document.getElementById('activateAccountBtn');

    // Helper function for navigation
    function setupButtonNavigation(button, targetPage, buttonName) {
        if (button) {
            button.addEventListener('click', () => {
                Toastify({
                    text: `Navigating to Student ${buttonName} page...`,
                    duration: 500,
                    gravity: "top",
                    position: "center",
                    style: {
                        background: "linear-gradient(to right, #3E7B27, #2d5b1e)",
                    }
                }).showToast();

                // Redirect after the toast appears
                setTimeout(() => {
                    window.location.href = targetPage;
                }, 500); 
            });
        }
    }

    // Set up navigation for each button with student-specific page names
    setupButtonNavigation(academicsBtn, 'student-academics.html', 'Academics');
    setupButtonNavigation(enrollmentBtn, 'student-enrollment.html', 'Enrollment');
    setupButtonNavigation(clearanceSurveyBtn, 'student-clearance.html', 'Clearance & Survey');
    setupButtonNavigation(activateAccountBtn, 'student-account.html', 'Account Settings');
});