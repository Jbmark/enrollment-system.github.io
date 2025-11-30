/**
 * student-steps-account.js
 * Handles back navigation for all student account steps
 * Handles password change validation for Step 3
 */

document.addEventListener('DOMContentLoaded', () => {
    const backButton = document.getElementById('backToAccountBtn');
    const saveButton = document.querySelector('.save-button-box');

    // --- 1. Back Button Navigation ---
    if (backButton) {
        backButton.addEventListener('click', () => {
            Toastify({
                text: "Returning to Account Settings...",
                duration: 1000,
                gravity: "top",
                position: "center",
                style: {
                    background: "linear-gradient(to right, #3E7B27, #2d5b1e)",
                    borderRadius: "8px",
                    fontFamily: "Inter, sans-serif"
                }
            }).showToast();

            // Navigate after toast duration
            setTimeout(() => {
                window.location.href = 'student-account.html';
            }, 1000); // matches toast duration
        });
    } else {
        console.error("Back button element with ID 'backToAccountBtn' not found.");
    }

    // --- 2. Save Changes for Step 3 (Change Password) ---
    if (saveButton) {
        const currentPasswordField = document.querySelector('input[placeholder="Enter current password"]');
        const newPasswordField = document.querySelector('input[placeholder="Enter new password"]');
        const confirmPasswordField = document.querySelector('input[placeholder="Confirm new password"]');

        saveButton.addEventListener('click', (event) => {
            event.preventDefault();

            // Validation: All fields filled
            if (!currentPasswordField.value || !newPasswordField.value || !confirmPasswordField.value) {
                Toastify({
                    text: "Please fill out all password fields.",
                    duration: 2000,
                    gravity: "top",
                    position: "center",
                    style: { background: "red", borderRadius: "8px" },
                }).showToast();
                return;
            }

            // Validation: New passwords match
            if (newPasswordField.value !== confirmPasswordField.value) {
                Toastify({
                    text: "New Password and Confirm Password do not match!",
                    duration: 3000,
                    gravity: "top",
                    position: "center",
                    style: { background: "red", borderRadius: "8px" },
                }).showToast();
                return;
            }

            // Success: Password updated
            Toastify({
                text: "Password Successfully Updated!",
                duration: 2000,
                gravity: "top",
                position: "center",
                style: { background: "linear-gradient(to right, #3E7B27, #2d5b1e)", borderRadius: "8px" },
            }).showToast();

            setTimeout(() => {
                window.location.href = 'student-account.html';
            }, 2000); // matches toast duration
        });
    } else {
        console.log("No save button on this step (not Step 3).");
    }
});
