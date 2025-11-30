document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const tableBody = document.getElementById('gradesTableBody');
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
                    // Assuming the grades page links back to a main academics or dashboard page
                    window.location.href = targetPage; 
                }, 500); 
            });
        }
    }
    
    // --- Grades Data (Static content from prompt) ---
    const studentGrades = [
        { code: 'ITE 18', title: 'APPLICATION DEVELOPMENT AND EMERGING TECHNOLOGIES', gwa: '1.75' },
        { code: 'ITE 16', title: 'INFORMATION MANAGEMENT', gwa: '1.75' },
        { code: 'IS 106', title: 'QUANTITATIVE METHODS', gwa: '1.75' },
        { code: 'ART-APP', title: 'ART APPRECIATION', gwa: '1.75' },
        { code: 'LIE', title: 'LIVING IN THE IT ERA', gwa: '1.75' },
        { code: 'CSC 106', title: 'SOFTWARE ENGINEERING', gwa: '1.75' },
    ];

    // --- Function to Render Table Data ---
    const renderGradesTable = (data) => {
        tableBody.innerHTML = ''; 
        
        data.forEach((item) => {
            const row = document.createElement('tr');
            row.style.height = '62px'; 
            
            // Cell 1: Subject Code (Semi Bold) and Title (Regular)
            const subjectCell = document.createElement('td');
            // This structure combines the two text styles required by the prompt
            subjectCell.innerHTML = `
                <span style="font-weight: 600; display: block; font-size: 13px;">${item.code}</span>
                <span style="font-weight: 400; display: block; font-size: 10px; line-height: 1;">${item.title}</span>
            `;
            
            // Cell 2: GWA (Medium, 12px)
            const gwaCell = document.createElement('td');
            gwaCell.innerHTML = `
                <span style="font-weight: 500; font-size: 12px;">${item.gwa}</span>
            `;

            row.appendChild(subjectCell);
            row.appendChild(gwaCell);
            tableBody.appendChild(row);
        });
    };
    
    // --- Event Listeners ---
    // Back button navigation (assuming it returns to student-academics page)
    setupNavigation(backBtn, 'student-academics.html', 'Navigating Back to Academics...');
    
    // Initial Load: Render the grades table
    renderGradesTable(studentGrades);
});