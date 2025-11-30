document.addEventListener('DOMContentLoaded', () => {
    const myAppointmentBtn = document.getElementById('myAppointmentBtn');
    const myClassesBtn = document.getElementById('myClassesBtn');
    const studentGradesBtn = document.getElementById('studentGradesBtn');
    const myStudentsBtn = document.getElementById('myStudentsBtn');
    const accountSettingsBtn = document.getElementById('accountSettingsBtn');

    // Helper function for navigation
    function setupButtonNavigation(button, targetPage, message) {
        if (button) {
            button.addEventListener('click', () => {
                Toastify({
                    text: message,
                    duration: 500,
                    gravity: "top",
                    position: "center",
                    style: {
                        background: "linear-gradient(to right, #123524, #2a4e3e)",
                    }
                }).showToast();

                setTimeout(() => {
                    window.location.href = targetPage;
                }, 500);
            });
        }
    }

    // Set up navigation for each button
    setupButtonNavigation(myAppointmentBtn, 'instructor-my-appointment.html', 'Loading Appointment Page...');
    setupButtonNavigation(myClassesBtn, 'instructor-my-classes.html', 'Loading Classes...');
    setupButtonNavigation(studentGradesBtn, 'instructor-grades.html', 'Loading Student Grades...');
    setupButtonNavigation(myStudentsBtn, 'instructor-my-students.html', 'Loading Student List...');
    setupButtonNavigation(accountSettingsBtn, 'instructor-account.html', 'Loading Account Settings...');
});