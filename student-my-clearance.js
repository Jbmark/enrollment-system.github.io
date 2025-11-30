document.addEventListener('DOMContentLoaded', () => {
    // Tab Elements and Back Button
    const sem1Frame = document.getElementById('sem1');
    const sem2Frame = document.getElementById('sem2');
    const tableBody = document.getElementById('clearanceTableBody');
    const backBtn = document.getElementById('backToBtn');

    // Helper function for navigation (from user's guide)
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
                
                // Simulate animation and navigation
                setTimeout(() => {
                    // Use window.history.back() to simulate navigating "Back To" the previous page 
                    // or use a known dashboard page if history is unavailable.
                    window.location.href = targetPage; 
                }, 500); 
            });
        }
    }

    // --- Data for 1st Semester (Matches HTML default) ---
    const firstSemData = [
        { office: 'Accounting', status: 'Cleared', remarks: '', date: '10/10/2025' },
        { office: 'College of Information System', status: 'Blocked', remarks: 'Unpaid collage fee', date: '' },
        { office: 'Library', status: 'Blocked', remarks: 'Missing book', date: '' },
        { office: 'Registrar', status: 'Cleared', remarks: '', date: '09/22/2025' },
    ];
    
    // --- Placeholder Data for 2nd Semester ---
    const secondSemData = [
        { office: 'Accounting', status: 'Blocked', remarks: 'Balance of P5,000', date: '' },
        { office: 'Library', status: 'Cleared', remarks: '', date: '02/15/2026' },
        { office: 'Student Affairs', status: 'Cleared', remarks: '', date: '02/20/2026' },
        { office: 'Guidance Counselor', status: 'Cleared', remarks: '', date: '02/25/2026' },
    ];

    // --- Function to Render Table Data ---
    const renderClearanceTable = (data) => {
        tableBody.innerHTML = ''; 
        
        data.forEach((item) => {
            const row = document.createElement('tr');
            row.style.height = '75px'; 
            
            const statusColor = item.status.toLowerCase() === 'cleared' ? 'cleared' : 'blocked';

            row.innerHTML = `
                <td>${item.office}</td>
                <td class="status ${statusColor}">${item.status}</td>
                <td>${item.remarks}</td>
                <td>${item.date}</td>
            `;
            tableBody.appendChild(row);
        });
    };
    
    // --- Tab Switching Logic ---
    const switchSemester = (sem) => {
        // Update active state of frames/icons
        sem1Frame.classList.remove('active');
        sem2Frame.classList.remove('active');
        
        if (sem === 1) {
            sem1Frame.classList.add('active');
            renderClearanceTable(firstSemData);
        } else if (sem === 2) {
            sem2Frame.classList.add('active');
            renderClearanceTable(secondSemData);
        }
    };

    // --- Event Listeners ---
    // Semester tabs (using the frame/icon elements for click targets)
    sem1Frame.addEventListener('click', () => switchSemester(1));
    sem2Frame.addEventListener('click', () => switchSemester(2));

    // Back button navigation using the new helper function (assuming returning to dashboard)
    setupNavigation(backBtn, 'student-clearance.html', 'Navigating Back...');
    
    // Initial Load: Ensure table reflects 1st Sem data when page loads
    switchSemester(1);
});