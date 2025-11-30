/**
 * student-account.js
 * Handles account page navigation and logout overlay functionality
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
    const navHomeBtn = document.getElementById('navHomeBtn');
    const navAcademicsBtn = document.getElementById('navAcademicsBtn');
    const navEnrollmentBtn = document.getElementById('navEnrollmentBtn');
    const navClearanceBtn = document.getElementById('navClearanceBtn');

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
    setupNavigation(accountInfoBtn, 'step-1-account.html', 'Loading Account Information...');
    setupNavigation(personalInfoBtn, 'step-2-account.html', 'Loading Personal Information...');
    setupNavigation(changePasswordBtn, 'step-3-account.html', 'Loading Password Reset...');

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
    setupNavigation(navHomeBtn, 'student-dashboard.html', 'Navigating to Home Page...');
    setupNavigation(navAcademicsBtn, 'student-academics.html', 'Navigating to Academics...');
    setupNavigation(navEnrollmentBtn, 'student-enrollment.html', 'Navigating to Enrollment...');
    setupNavigation(navClearanceBtn, 'student-clearance.html', 'Navigating to Clearance...');

    // Note: navAccountBtn is the current page, no navigation needed
});