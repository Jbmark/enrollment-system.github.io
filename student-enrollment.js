document.addEventListener('DOMContentLoaded', () => {
    const onlineEnrollmentBtn = document.getElementById('onlineEnrollmentBtn');
    const myEvaluationBtn = document.getElementById('myEvaluationBtn');
    const appointmentBtn = document.getElementById('appointmentBtn');

    // Bottom Navigation Buttons
    const navHomeBtn = document.getElementById('navHomeBtn');
    const navAcademicsBtn = document.getElementById('navAcademicsBtn');
    const navClearanceBtn = document.getElementById('navClearanceBtn');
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

    // --- Main Enrollment Buttons Navigation ---
    setupNavigation(onlineEnrollmentBtn, 'online-enrollment.html', 'Starting Online Enrollment...');
    setupNavigation(myEvaluationBtn, 'student-evaluation.html', 'Loading Evaluation Tools...');
    setupNavigation(appointmentBtn, 'student-appointment.html', 'Loading Appointment Scheduler...');

    // --- Bottom Navigation Navigation ---
    setupNavigation(navHomeBtn, 'student-dashboard.html', 'Navigating to Home Page...');
    setupNavigation(navAcademicsBtn, 'student-academics.html', 'Navigating to Academics...');
    setupNavigation(navClearanceBtn, 'student-clearance.html', 'Navigating to Clearance...');
    setupNavigation(navAccountBtn, 'student-account.html', 'Navigating to Account...');

    // Note: navEnrollmentBtn is the current page, no navigation needed
});