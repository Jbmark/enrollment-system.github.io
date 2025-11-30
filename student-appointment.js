document.addEventListener('DOMContentLoaded', () => {
    // --- Global Elements ---
    const backBtn = document.getElementById('backToBtn');
    const monthYearDisplay = document.getElementById('currentMonthYear');
    const calendarDaysGrid = document.getElementById('calendar-days');
    const prevMonthBtn = document.getElementById('prevMonthBtn');
    const nextMonthBtn = document.getElementById('nextMonthBtn');
    const timeSlotsContainer = document.getElementById('time-slots');
    const bookAppointmentBtn = document.getElementById('bookAppointmentBtn');
    const bookedOverlay = document.getElementById('bookedOverlay');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const bookedDateSpan = document.getElementById('bookedDate');
    const bookedTimeSpan = document.getElementById('bookedTime');
    
    // --- State Variables ---
    // Start date is June 2025 as requested
    let currentDate = new Date(2025, 5, 1); 
    let selectedDate = null;
    let selectedTime = null;

    // --- Helper Function ---
    function setupNavigation(button, targetPage, message) {
        if (button) {
            button.addEventListener('click', () => {
                Toastify({
                    text: message,
                    duration: 500,
                    gravity: "top",
                    position: "center",
                    style: {
                        background: "linear-gradient(to right, #3E7B27, #2d5b1e)",
                    }
                }).showToast();
                
                setTimeout(() => {
                    window.location.href = targetPage; 
                }, 500); 
            });
        }
    }
    
    // --- Calendar Functions ---

    // Renders the days of the calendar for the current month
    const renderCalendar = () => {
        calendarDaysGrid.innerHTML = '';
        
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        
        // Month Display (June 2025)
        monthYearDisplay.textContent = currentDate.toLocaleDateString('en-US', { 
            month: 'long', 
            year: 'numeric' 
        });

        const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0 for Sunday, 1 for Monday...
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        
        // Pad the calendar grid with empty cells for days before the 1st
        for (let i = 0; i < firstDayOfMonth; i++) {
            calendarDaysGrid.appendChild(document.createElement('div'));
        }

        // Add day buttons
        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(year, month, day);
            const button = document.createElement('button');
            button.className = 'day-button';
            button.textContent = day;
            button.dataset.date = date.toISOString().split('T')[0];
            
            // Disable past dates
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            if (date < today) {
                button.disabled = true;
            }

            // Highlight selected date
            if (selectedDate && button.dataset.date === selectedDate.toISOString().split('T')[0]) {
                button.classList.add('selected');
            }

            // Click Handler
            button.addEventListener('click', () => {
                // Clear previous selection
                document.querySelectorAll('.day-button').forEach(btn => btn.classList.remove('selected'));
                
                // Set new selection
                button.classList.add('selected');
                selectedDate = date;
                updateBookingButtonState();
            });

            calendarDaysGrid.appendChild(button);
        }
    };

    // --- Time Slot Functions ---
    // Only contains the requested 6 slots
    const timeSlotsData = [
        '9:00 AM', '9:30 AM', '10:00 AM', 
        '10:30 AM', '11:00 AM', '11:30 AM',
    ];

    const renderTimeSlots = () => {
        timeSlotsContainer.innerHTML = '';
        timeSlotsData.forEach(time => {
            const button = document.createElement('button');
            button.className = 'time-slot-button';
            button.textContent = time;
            button.dataset.time = time;

            // Highlight selected time
            if (selectedTime === time) {
                button.classList.add('selected');
            }

            // Click Handler
            button.addEventListener('click', () => {
                // Clear previous selection
                document.querySelectorAll('.time-slot-button').forEach(btn => btn.classList.remove('selected'));
                
                // Set new selection
                button.classList.add('selected');
                selectedTime = time;
                updateBookingButtonState();
            });

            timeSlotsContainer.appendChild(button);
        });
    };
    
    // --- Booking Button State ---
    const updateBookingButtonState = () => {
        if (selectedDate && selectedTime) {
            bookAppointmentBtn.disabled = false;
            bookAppointmentBtn.style.opacity = 1;
        } else {
            bookAppointmentBtn.disabled = true;
            bookAppointmentBtn.style.opacity = 0.6;
        }
    };

    // --- Event Listeners ---
    
    // Navigation setup
    setupNavigation(backBtn, 'student-enrollment.html', 'Navigating Back to Enrollment...');

    // Month Navigation
    prevMonthBtn.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() - 1);
        renderCalendar();
    });

    nextMonthBtn.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() + 1);
        renderCalendar();
    });

    // Book Appointment Button
    bookAppointmentBtn.addEventListener('click', () => {
        if (selectedDate && selectedTime) {
            // Format date for modal
            const formattedDate = selectedDate.toLocaleDateString('en-US', { 
                month: 'long', 
                day: 'numeric', 
                year: 'numeric' 
            });

            bookedDateSpan.textContent = formattedDate;
            bookedTimeSpan.textContent = selectedTime;
            
            // Show the modal
            bookedOverlay.classList.remove('hidden');
        } else {
            Toastify({
                text: "Please select both a date and a time to book.",
                duration: 2000,
                gravity: "top",
                position: "center",
                style: {
                    background: "linear-gradient(to right, #C62828, #B71C1C)",
                }
            }).showToast();
        }
    });

    // Close Modal Button (and click outside logic)
    const closeBookingModal = () => {
        bookedOverlay.classList.add('hidden');
    };

    closeModalBtn.addEventListener('click', closeBookingModal);
    bookedOverlay.addEventListener('click', (e) => {
        if (e.target === bookedOverlay) {
            closeBookingModal();
        }
    });


    // --- Initialization ---
    renderCalendar();
    renderTimeSlots();
    updateBookingButtonState(); // Initialize button state
});