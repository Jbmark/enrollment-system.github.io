    document.addEventListener('DOMContentLoaded', () => {
        const scheduleBtn = document.getElementById('classScheduleBtn');
        const gradesBtn = document.getElementById('gradesBtn');
        const transcriptBtn = document.getElementById('transcriptBtn');

        // Bottom Navigation Buttons
        const navHomeBtn = document.getElementById('navHomeBtn');
        const navEnrollmentBtn = document.getElementById('navEnrollmentBtn');
        const navClearanceBtn = document.getElementById('navClearanceBtn');
        const navAccountBtn = document.getElementById('navAccountBtn');

        // Helper function for navigation (with animation simulation)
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
                    
                    // Simulate animation and navigation
                    setTimeout(() => {
                        window.location.href = targetPage;
                    }, 500); 
                });
            }
        }

        // --- Main Academics Buttons Navigation ---
        setupNavigation(scheduleBtn, 'student-schedule.html', 'Loading Class Schedule...');
        setupNavigation(gradesBtn, 'student-grades.html', 'Loading Grades...');
        setupNavigation(transcriptBtn, 'student-transcript.html', 'Loading Transcript...');

        // --- Bottom Navigation Navigation ---
        // Note: Use the previously finalized dashboard page names for navigation
        setupNavigation(navHomeBtn, 'student-dashboard.html', 'Navigating to Home Page...');
        setupNavigation(navEnrollmentBtn, 'student-enrollment.html', 'Navigating to Enrollment...');
        setupNavigation(navClearanceBtn, 'student-clearance.html', 'Navigating to Clearance...');
        setupNavigation(navAccountBtn, 'student-account.html', 'Navigating to Account...');

        // Note: navAcademicsBtn is the current page, no navigation needed
    });