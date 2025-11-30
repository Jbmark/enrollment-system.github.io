/**
 * student-schedule-details.js
 * * Handles back navigation from the daily schedule view.
 */

document.addEventListener('DOMContentLoaded', () => {
    const backButton = document.getElementById('backToScheduleMainBtn');

    // --- Back Navigation ---
    if (backButton) {
        backButton.addEventListener('click', () => {
            Toastify({
                text: "Returning to Weekly Schedule Overview...",
                duration: 1000,
                gravity: "top",
                position: "center",
                style: { background: "#123524", borderRadius: "8px" },
                callback: function () {
                    // Navigate back to the main schedule page
                    window.location.href = 'student-schedule.html'; 
                },
            }).showToast();
        });
    }
});