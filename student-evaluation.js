/**
 * student-evaluation.js
 * * Handles the back button, interactive star rating system, and submission.
 */

document.addEventListener('DOMContentLoaded', () => {
    const backButton = document.getElementById('backToEnrollmentBtn');
    const submitButton = document.getElementById('submitEvaluationBtn'); // NEW
    const starContainer = document.getElementById('ratingStars');
    const stars = starContainer ? starContainer.querySelectorAll('.rating-star') : [];
    const instructorDropdown = document.querySelector('.instructor-dropdown'); // NEW
    const commentsTextarea = document.querySelector('.comments-textarea'); // NEW
    let currentRating = 0;

    // --- 1. Back Navigation ---
    // (Same logic as before)
    if (backButton) {
        backButton.addEventListener('click', () => {
            Toastify({
                text: "Navigating to Enrollment Page...",
                duration: 1000,
                gravity: "top",
                position: "center",
                style: { background: "#123524", borderRadius: "8px" },
                callback: function () {
                    window.location.href = 'student-enrollment.html'; 
                },
            }).showToast();
        });
    }

    // --- 2. Star Rating Interactivity ---
    // (Same logic as before)
    const updateStars = (rating) => {
        stars.forEach((star, index) => {
            if (index < rating) {
                star.classList.remove('far');
                star.classList.add('fas');
                star.style.color = 'gold';
            } else {
                star.classList.remove('fas');
                star.classList.add('far');
                star.style.color = '#00000073';
            }
        });
        currentRating = rating;
    };

    stars.forEach((star, index) => {
        star.addEventListener('mouseover', () => updateStars(index + 1));
        star.addEventListener('mouseout', () => updateStars(currentRating));
        star.addEventListener('click', () => {
            const newRating = index + 1;
            updateStars(newRating);
            Toastify({
                text: `You rated this instructor ${newRating} stars.`,
                duration: 1500,
                gravity: "bottom",
                position: "center",
                style: { background: "#123524", borderRadius: "8px" },
            }).showToast();
        });
    });

    updateStars(0);
    
    // --- 3. Submission Handler (NEW) ---
    if (submitButton) {
        submitButton.addEventListener('click', () => {
            const instructor = instructorDropdown.value;
            const comments = commentsTextarea.value.trim();

            if (!instructor) {
                 Toastify({
                    text: "Please select an instructor.",
                    duration: 3000,
                    gravity: "top",
                    position: "center",
                    style: { background: "red", borderRadius: "8px" },
                }).showToast();
                return;
            }

            if (currentRating === 0) {
                 Toastify({
                    text: "Please rate the instructor using the stars.",
                    duration: 3000,
                    gravity: "top",
                    position: "center",
                    style: { background: "red", borderRadius: "8px" },
                }).showToast();
                return;
            }

            // --- Submission Simulation ---
            Toastify({
                text: `Evaluation for ${instructorDropdown.options[instructorDropdown.selectedIndex].text} submitted!`,
                duration: 3000,
                gravity: "top",
                position: "center",
                style: { background: "#123524", borderRadius: "8px" },
                callback: function() {
                    // Navigate away or refresh page after submission
                    window.location.href = 'student-enrollment.html';
                }
            }).showToast();
        });
    }
});