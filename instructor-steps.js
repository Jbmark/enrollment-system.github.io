/**
 * instructor-steps.js
 * Handles back navigation for all instructor account steps
 * Handles password change validation for Step 3
 */

function handleBackButton(backButtonId) {
    const backButton = document.getElementById(backButtonId);
    if (!backButton) return console.error(`Back button with ID '${backButtonId}' not found.`);

    backButton.addEventListener('click', () => {
        Toastify({
            text: "Returning to Account Settings...",
            duration: 1000,
            gravity: "top",
            position: "center",
            stopOnFocus: true,
            style: {
                background: "#123524",
                borderRadius: "8px",
                fontFamily: "Inter, sans-serif"
            }
        }).showToast();

        // Redirect after toast duration
        setTimeout(() => {
            window.location.href = 'instructor-account.html';
        }, 1000); // same as toast duration
    });
}

function handlePasswordSave(saveButtonId) {
    const saveButton = document.getElementById(saveButtonId);
    if (!saveButton) return;

    const currentPasswordField = document.querySelector('input[placeholder="Enter current password"]');
    const newPasswordField = document.querySelector('input[placeholder="Enter new password"]');
    const confirmPasswordField = document.querySelector('input[placeholder="Confirm new password"]');

    saveButton.addEventListener('click', (event) => {
        event.preventDefault();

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

        Toastify({
            text: "Password Successfully Updated!",
            duration: 2000,
            gravity: "top",
            position: "center",
            style: { background: "#123524", borderRadius: "8px" },
        }).showToast();

        setTimeout(() => {
            window.location.href = 'instructor-account.html';
        }, 2000); // matches toast duration
    });
}

document.addEventListener('DOMContentLoaded', () => {
    handleBackButton('backToAccountBtn');
    handlePasswordSave('saveChangesBtn');
});
