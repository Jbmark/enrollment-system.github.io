/**
 * student-enrollment.js
 * Handles enrollment page interactions: course selection, overlays, and unit tracking
 */

document.addEventListener('DOMContentLoaded', () => {
    const backButton = document.getElementById('backToDashboardBtn');
    const submitButton = document.getElementById('submitEnrollmentBtn');
    const courseItems = document.querySelectorAll('.enrollment-course-item');
    const overlay = document.getElementById('courseOverlay');
    const closeOverlayBtn = document.getElementById('closeOverlay');
    const addCourseBtn = document.getElementById('addCourseBtn');
    const overlaySchedule = document.getElementById('overlaySchedule');
    const overlayStatus = document.getElementById('overlayStatus');
    const totalUnitsDisplay = document.getElementById('totalUnits');

    let totalUnits = 0;
    let enrolledCourses = [];
    let currentCourseData = null;

    // --- 1. Back Navigation ---
    if (backButton) {
        backButton.addEventListener('click', () => {
            Toastify({
                text: "Returning to Dashboard...",
                duration: 500,
                gravity: "top",
                position: "center",
                style: { background: "#123524", borderRadius: "8px" },
            }).showToast();

            setTimeout(() => {
                window.location.href = 'student-enrollment.html';
            }, 500);
        });
    }

    // --- 2. Course Item Click (Open Overlay) ---
    courseItems.forEach(item => {
        item.addEventListener('click', function() {
            const status = this.getAttribute('data-status');
            const schedule = this.getAttribute('data-schedule');
            const courseCode = this.getAttribute('data-code');
            const units = parseInt(this.getAttribute('data-units'));

            // Store current course data
            currentCourseData = {
                code: courseCode,
                units: units,
                element: this
            };

            // Set overlay content
            overlaySchedule.textContent = schedule;
            
            if (status === 'available') {
                overlayStatus.textContent = 'AVAILABLE';
                overlayStatus.style.color = '#008000';
                addCourseBtn.style.display = 'block';
            } else {
                overlayStatus.textContent = 'NOT AVAILABLE';
                overlayStatus.style.color = '#FF0000';
                addCourseBtn.style.display = 'none';
            }

            // Show overlay
            overlay.style.display = 'flex';
        });
    });

    // --- 3. Close Overlay ---
    if (closeOverlayBtn) {
        closeOverlayBtn.addEventListener('click', () => {
            overlay.style.display = 'none';
            currentCourseData = null;
        });
    }

    // Close overlay when clicking outside
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.style.display = 'none';
            currentCourseData = null;
        }
    });

    // --- 4. Add Course Button ---
    if (addCourseBtn) {
        addCourseBtn.addEventListener('click', () => {
            if (!currentCourseData) return;

            const { code, units, element } = currentCourseData;

            // Check if already enrolled
            if (enrolledCourses.includes(code)) {
                Toastify({
                    text: "Course already added!",
                    duration: 2000,
                    gravity: "top",
                    position: "center",
                    style: { background: "#FF6B6B", borderRadius: "8px" },
                }).showToast();
                return;
            }

            // Check unit limits
            if (totalUnits + units > 24) {
                Toastify({
                    text: "Unit limit exceeded! Maximum is 24 units.",
                    duration: 3000,
                    gravity: "top",
                    position: "center",
                    style: { background: "#FF6B6B", borderRadius: "8px" },
                }).showToast();
                return;
            }

            // Add course
            enrolledCourses.push(code);
            totalUnits += units;
            totalUnitsDisplay.textContent = totalUnits;

            // Visual feedback
            element.style.backgroundColor = '#D4EDDA';
            element.style.border = '2px solid #28A745';

            Toastify({
                text: `${code} added successfully!`,
                duration: 2000,
                gravity: "top",
                position: "center",
                style: { background: "#28A745", borderRadius: "8px" },
            }).showToast();

            // Close overlay
            overlay.style.display = 'none';
            currentCourseData = null;
        });
    }

    // --- 5. Submit Enrollment ---
    if (submitButton) {
        submitButton.addEventListener('click', () => {
            const semester = document.getElementById('semesterSelect').value;
            const schoolYear = document.getElementById('schoolYearSelect').value;

            // Validation
            if (!semester || !schoolYear) {
                Toastify({
                    text: "Please select Semester and School Year!",
                    duration: 3000,
                    gravity: "top",
                    position: "center",
                    style: { background: "#FF6B6B", borderRadius: "8px" },
                }).showToast();
                return;
            }

            if (enrolledCourses.length === 0) {
                Toastify({
                    text: "Please add at least one course!",
                    duration: 3000,
                    gravity: "top",
                    position: "center",
                    style: { background: "#FF6B6B", borderRadius: "8px" },
                }).showToast();
                return;
            }

            // Success
            Toastify({
                text: `Enrollment submitted! Total: ${totalUnits} units`,
                duration: 2000,
                gravity: "top",
                position: "center",
                style: { background: "#123524", borderRadius: "8px" },
                callback: function() {
                    // Navigate to evaluation page or confirmation
                    window.location.href = 'student-evaluation.html';
                }
            }).showToast();
        });
    }

    // --- 6. Hover Effects ---
    courseItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const courseCode = this.getAttribute('data-code');
            if (!enrolledCourses.includes(courseCode)) {
                this.style.backgroundColor = '#F0F0F0';
            }
        });

        item.addEventListener('mouseleave', function() {
            const courseCode = this.getAttribute('data-code');
            if (!enrolledCourses.includes(courseCode)) {
                this.style.backgroundColor = '#FFFFFF';
            }
        });
    });
});