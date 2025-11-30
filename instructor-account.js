/**
 * instructor-account.js
 * Handles instructor account page navigation and logout overlay functionality
 */

document.addEventListener('DOMContentLoaded', () => {
    const accountInfoBtn = document.getElementById('accountInfoBtn');
    const personalInfoBtn = document.getElementById('personalInfoBtn');
    const changePasswordBtn = document.getElementById('changePasswordBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    
    // Logout Overlay Elements
    const logoutOverlay = document.getElementById('logoutOverlay');
    const logoutYesBtn = document.getElementById('logoutYesBtn');
    const logoutNoBtn = document.getElementById('logoutNoBtn');

    // Bottom Navigation Buttons
    const navAppointmentBtn = document.getElementById('navAppointmentBtn');
    const navClassesBtn = document.getElementById('navClassesBtn');
    const navGradesBtn = document.getElementById('navGradesBtn');
    const navStudentsBtn = document.getElementById('navStudentsBtn');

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
                        background: "#123524",
                        borderRadius: "8px"
                    }
                }).showToast();
                
                setTimeout(() => {
                    window.location.href = targetPage;
                }, 500); 
            });
        }
    }

    // --- Main Account Buttons Navigation ---
    setupNavigation(accountInfoBtn, 'instructor-step-1.html', 'Loading Account Information...');
    setupNavigation(personalInfoBtn, 'instructor-step-2.html', 'Loading Personal Information...');
    setupNavigation(changePasswordBtn, 'instructor-step-3.html', 'Loading Password Reset...');

    // --- Logout Button (Opens Overlay Frame 38) ---
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            // Show the logout overlay
            logoutOverlay.style.display = 'flex';
        });
    }

    // --- YES Button (Confirm Logout) ---
    if (logoutYesBtn) {
        logoutYesBtn.addEventListener('click', () => {
            Toastify({
                text: "Logging out...",
                duration: 1000,
                gravity: "top",
                position: "center",
                style: {
                    background: "#123524",
                    borderRadius: "8px"
                }
            }).showToast();

            // Animate and redirect to login page
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
        });
    }

    // --- NO Button (Cancel Logout) ---
    if (logoutNoBtn) {
        logoutNoBtn.addEventListener('click', () => {
            // Close the overlay
            logoutOverlay.style.display = 'none';
            
            Toastify({
                text: "Logout cancelled",
                duration: 1000,
                gravity: "bottom",
                position: "center",
                style: {
                    background: "#6c757d",
                    borderRadius: "8px"
                }
            }).showToast();
        });
    }

    // Close overlay when clicking outside the box
    logoutOverlay.addEventListener('click', (e) => {
        if (e.target === logoutOverlay) {
            logoutOverlay.style.display = 'none';
        }
    });

    // --- Bottom Navigation ---
    setupNavigation(navAppointmentBtn, 'instructor-my-appointment.html', 'Navigating to Appointments...');
    setupNavigation(navClassesBtn, 'instructor-my-classes.html', 'Navigating to Classes...');
    setupNavigation(navGradesBtn, 'instructor-grades.html', 'Navigating to Student Grades...');
    setupNavigation(navStudentsBtn, 'instructor-my-students.html', 'Navigating to Students...');

    // Note: navAccountBtn is the current page, no navigation needed
});