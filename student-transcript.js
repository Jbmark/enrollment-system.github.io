document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const tableBody = document.getElementById('transcriptTableBody');
    const backBtn = document.getElementById('backToBtn');
    const printIcon = document.getElementById('printIcon');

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
                    // Assuming the transcript page links back to the main academics page
                    window.location.href = targetPage; 
                }, 500); 
            });
        }
    }
    
    // --- Transcript Data (1st Semester) ---
    const firstSemTranscript = [
        { courseNo: 'ITE 18', title: 'APPLICATION DEVELOPMENT AND EMERGING TECHNOLOGIES', grade: '1.75', units: '3' },
        { courseNo: 'ITE 16', title: 'INFORMATION MANAGEMENT', grade: '1.75', units: '3' },
        { courseNo: 'IS 124', title: 'IS THEORIES AND PRACTICE', grade: '1.75', units: '3' },
        { courseNo: 'IS 106', title: 'QUANTITATIVE METHODS', grade: '1.75', units: '3' },
        { courseNo: 'ART-APP', title: 'ART APPRECIATION', grade: '1.75', units: '3' },
        { courseNo: 'LIE', title: 'LIVING IN THE IT ERA', grade: '1.75', units: '3' },
    ];

    // --- Function to Render Table Data (Now accepts only one data array) ---
    const renderTranscriptTable = (semData) => {
        tableBody.innerHTML = ''; 

        // Renders data for a single semester
        const renderSemester = (data) => {
             data.forEach((item) => {
                const row = document.createElement('tr');
                row.style.height = '72px'; 
                
                row.innerHTML = `
                    <td>${item.courseNo}</td>
                    <td style="text-align: left; padding-left: 10px;">${item.title}</td>
                    <td>${item.grade}</td>
                    <td>${item.units}</td>
                `;
                tableBody.appendChild(row);
            });
        }
        
        // Render 1st Semester Data
        renderSemester(semData);
    };
    
    // --- Event Listeners ---
    setupNavigation(backBtn, 'student-academics.html', 'Navigating Back to Academics...');
    
    // Print icon functionality
    if (printIcon) {
        printIcon.addEventListener('click', () => {
            Toastify({
                text: "Simulating Print Dialogue...",
                duration: 1500,
                gravity: "top",
                position: "center",
                style: {
                    background: "linear-gradient(to right, #3E7B27, #2d5b1e)",
                }
            }).showToast();
        });
    }

    // Initial Load: Render the transcript table with 1st Semester data
    renderTranscriptTable(firstSemTranscript);
});