/**
 * student-schedule.js
 * * Handles navigation for the main schedule page.
 */

document.addEventListener('DOMContentLoaded', () => {
    const backButton = document.getElementById('backToPreviousBtn');
    const dayButtons = document.querySelectorAll('.day-button-base');

    // --- 1. Back Navigation ---
    if (backButton) {
        backButton.addEventListener('click', () => {
            Toastify({
                text: "Returning to previous page...",
                duration: 1000,
                gravity: "top",
                position: "center",
                style: { background: "#123524", borderRadius: "8px" },
                callback: function () {
                    // Navigate back to the student academics page
                    window.location.href = 'student-academics.html'; 
                },
            }).showToast();
        });
    }

    // --- 2. Day Button Navigation (FIXED FOR SEPARATE HTML FILES) ---
    dayButtons.forEach(button => {
        button.addEventListener('click', () => {
            // dayId captures the string: 'monday', 'tuesday', etc.
            const dayId = button.id.split('-')[1]; 
            
            Toastify({
                text: `Loading ${dayId} schedule...`,
                duration: 800,
                gravity: "bottom",
                position: "center",
                style: { background: "#123524", borderRadius: "8px" },
                callback: function () {
                    // FIX: Construct the full filename: student-schedule-monday.html
                    window.location.href = `student-schedule-${dayId}.html`;
                },
            }).showToast();
        });
    });
});