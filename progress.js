document.addEventListener('DOMContentLoaded', () => {
    const roleSelector = document.getElementById('roleSelector');
    const proceedBtn = document.getElementById('proceedBtn');
    let selectedRole = 'instructor'; // Default role

    // --- 1. HANDLE ROLE SELECTION VISUALS ---

    function updateRoleSelection(newRole) {
        selectedRole = newRole;
        const buttons = roleSelector.querySelectorAll('.role-selector-btn');
        
        buttons.forEach(btn => {
            if (btn.dataset.role === newRole) {
                btn.classList.add('active-role');
            } else {
                btn.classList.remove('active-role');
            }
        });
        
        // Console log for debugging the selection
        console.log(`Role selected: ${selectedRole}`);
    }

    // Initialize the selection based on the default role
    updateRoleSelection(selectedRole); 

    // Add click listeners to the role buttons
    roleSelector.addEventListener('click', function(e) {
        const target = e.target.closest('.role-selector-btn');
        if (target && target.dataset.role) {
            updateRoleSelection(target.dataset.role);
        }
    });


    // --- 2. HANDLE PROCEED BUTTON AND NAVIGATION ---

    proceedBtn.addEventListener('click', function() {
        
        Toastify({
            text: `Navigating to ${selectedRole} dashboard...`,
            duration: 500,
            gravity: "top",
            position: "center",
            style: {
                background: "linear-gradient(to right, #3E7B27, #2d5b1e)",
            }
        }).showToast();

        // Perform navigation after a short delay
        setTimeout(() => {
            if (selectedRole === 'instructor') {
                // Navigate to the Instructor Dashboard HTML (4th page)
                window.location.href = 'instructor-dashboard.html'; 
            } else if (selectedRole === 'student') {
                // Navigate to the Student Dashboard HTML
                window.location.href = 'student-dashboard.html'; 
            }
        }, 500); 
    });
});