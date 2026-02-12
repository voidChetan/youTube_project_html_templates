document.addEventListener('DOMContentLoaded', function() {
    // Sidebar toggle
    const sidebarCollapse = document.getElementById('sidebarCollapse');
    const sidebarCollapseBtn = document.getElementById('sidebarCollapseBtn');
    const sidebar = document.getElementById('sidebar');
    const content = document.getElementById('content');
    
    if (sidebarCollapse) {
        sidebarCollapse.addEventListener('click', function() {
            sidebar.classList.toggle('active');
            
            // Store the sidebar state in local storage
            const sidebarActive = sidebar.classList.contains('active');
            localStorage.setItem('sidebarActive', sidebarActive);
        });
    }
    
    if (sidebarCollapseBtn) {
        sidebarCollapseBtn.addEventListener('click', function() {
            sidebar.classList.toggle('active');
            
            // Store the sidebar state in local storage
            const sidebarActive = sidebar.classList.contains('active');
            localStorage.setItem('sidebarActive', sidebarActive);
        });
    }
    
    // Check sidebar state from local storage
    const sidebarActive = localStorage.getItem('sidebarActive');
    if (sidebarActive === 'true') {
        sidebar.classList.add('active');
    } else if (sidebarActive === 'false') {
        sidebar.classList.remove('active');
    }
    
    // Handle responsive sidebar
    function handleResize() {
        if (window.innerWidth < 992) {
            sidebar.classList.add('active');
        } else {
            if (sidebarActive !== 'true' && sidebarActive !== 'false') {
                sidebar.classList.remove('active');
            }
        }
    }
    
    // Initial call and add resize listener
    handleResize();
    window.addEventListener('resize', handleResize);
    
    // Task checkboxes
    const taskCheckboxes = document.querySelectorAll('.form-check-input[type="checkbox"]');
    taskCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const label = this.nextElementSibling;
            if (this.checked) {
                label.classList.add('text-decoration-line-through');
            } else {
                label.classList.remove('text-decoration-line-through');
            }
        });
    });
    
    // Dropdown menus close on click outside
    document.addEventListener('click', function(event) {
        const dropdowns = document.querySelectorAll('.dropdown-menu.show');
        dropdowns.forEach(dropdown => {
            if (!dropdown.contains(event.target) && !dropdown.previousElementSibling.contains(event.target)) {
                dropdown.classList.remove('show');
            }
        });
    });
    
    // Animate dashboard cards on load
    const animateCards = () => {
        const cards = document.querySelectorAll('.dashboard-card, .card, .team-member');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = `all 0.3s ease ${index * 0.05}s`;
            
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 100);
        });
    };
    
    // Run animation
    animateCards();
    
    // Update progress bars dynamically
    const updateProgressBars = () => {
        const progressBars = document.querySelectorAll('.progress-bar');
        progressBars.forEach(progressBar => {
            const width = progressBar.style.width;
            progressBar.style.width = '0';
            setTimeout(() => {
                progressBar.style.width = width;
                progressBar.style.transition = 'width 1s ease';
            }, 500);
        });
    };
    
    // Run progress bar animations
    updateProgressBars();
});