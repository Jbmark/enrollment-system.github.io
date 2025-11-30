document.addEventListener('DOMContentLoaded', () => {
    // --- Back Button ---
    const backBtn = document.getElementById('backToBtn');
    if (backBtn) {
        backBtn.addEventListener('click', () => {
            Toastify({
                text: "Returning to Dashboard...",
                duration: 1000,               // 1 second
                gravity: "top",               // top of screen
                position: "center",           // center horizontally
                stopOnFocus: true,            // pause on hover/focus
                style: { 
                    background: "#123524", 
                    borderRadius: "8px",
                    fontFamily: "Inter, sans-serif"
                },
                callback: () => {
                    window.location.href = 'instructor-dashboard.html';
                }
            }).showToast();
        });
    }

    // --- Navigate to Student Grades on Class Card Click ---
    const classCards = document.querySelectorAll('.class-card');
    if (classCards.length > 0) {
        classCards.forEach(card => {
            card.addEventListener('click', () => {
                Toastify({
                    text: "Opening Student Grades...",
                    duration: 800,             // shorter duration for responsive feel
                    gravity: "top",
                    position: "center",
                    close: false,
                    stopOnFocus: true,
                    style: { 
                        background: "#123524", 
                        borderRadius: "8px",
                        fontFamily: "Inter, sans-serif"
                    }
                }).showToast();

                // Navigate after toast duration
                setTimeout(() => {
                    window.location.href = 'instructor-grades.html';
                }, 800);
            });
        });
    }
});
