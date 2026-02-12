// Dashboard related JavaScript for TechNova

document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    checkUserLoginStatus();
    
    // Initialize tooltips and popovers
    initBootstrapComponents();
    
    // Populate user data in dashboard
    populateUserData();
    
    // Setup notification system
    setupNotifications();
});

// Check user login status and redirect if not logged in
function checkUserLoginStatus() {
    const loggedIn = localStorage.getItem('technova_user_logged_in');
    
    if (loggedIn !== 'true') {
        // Redirect to login page if not logged in
        window.location.href = 'login.html';
        return;
    }
    
    // Update UI with user information
    const userInfo = localStorage.getItem('technova_user_info');
    
    if (userInfo) {
        try {
            const user = JSON.parse(userInfo);
            updateUserInfo(user);
        } catch (e) {
            console.error('Error parsing user info:', e);
        }
    }
}

// Update UI with user information
function updateUserInfo(user) {
    const usernameElements = document.querySelectorAll('#username, #userName');
    
    usernameElements.forEach(element => {
        element.textContent = user.firstName + ' ' + user.lastName;
    });
}

// Initialize Bootstrap components
function initBootstrapComponents() {
    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    
    // Initialize popovers
    const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
    popoverTriggerList.map(function (popoverTriggerEl) {
        return new bootstrap.Popover(popoverTriggerEl);
    });
}

// Populate user data in dashboard
function populateUserData() {
    // In a real application, this would make API calls to get user data
    // For demo purposes, we'll use mock data
    
    // Update competition progress
    updateCompetitionProgress();
    
    // Update project status charts
    if (document.getElementById('projectStatusChart')) {
        initializeProjectStatusChart();
    }
    
    // Update upcoming deadlines
    if (document.getElementById('upcomingDeadlines')) {
        updateUpcomingDeadlines();
    }
}

// Update competition progress
function updateCompetitionProgress() {
    const progressBars = document.querySelectorAll('.competition-progress');
    
    progressBars.forEach(progressBar => {
        const progress = progressBar.getAttribute('data-progress');
        progressBar.style.width = progress + '%';
        progressBar.setAttribute('aria-valuenow', progress);
    });
}

// Initialize project status chart
function initializeProjectStatusChart() {
    // This would typically use a charting library like Chart.js
    // For demo purposes, we'll just console log
    console.log('Project status chart would be initialized here');
}

// Update upcoming deadlines
function updateUpcomingDeadlines() {
    const deadlinesContainer = document.getElementById('upcomingDeadlines');
    
    if (deadlinesContainer) {
        // This would be populated from API data in a real application
        // For now, we'll use static content that's already in the HTML
    }
}

// Setup notification system
function setupNotifications() {
    // Setup notification counter
    updateNotificationCounter();
    
    // Setup mark as read functionality
    setupMarkAsRead();
}

// Update notification counter
function updateNotificationCounter() {
    const notificationCounter = document.querySelector('.notification-counter');
    
    if (notificationCounter) {
        // In a real app, this count would come from an API
        const count = 4;
        notificationCounter.textContent = count;
        
        if (count > 0) {
            notificationCounter.classList.remove('d-none');
        } else {
            notificationCounter.classList.add('d-none');
        }
    }
}

// Setup mark as read functionality for notifications
function setupMarkAsRead() {
    const markAsReadButtons = document.querySelectorAll('.mark-as-read');
    
    markAsReadButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get the notification item
            const notificationItem = this.closest('.notification-item');
            
            // Mark as read in UI
            notificationItem.classList.remove('unread');
            notificationItem.classList.add('read');
            
            // In a real app, this would make an API call to mark notification as read
            
            // Update counter
            updateNotificationCounter();
        });
    });
}

// Setup logout functionality
document.addEventListener('DOMContentLoaded', function() {
    const logoutBtn = document.getElementById('logoutBtn');
    
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Clear login information
            localStorage.removeItem('technova_user_logged_in');
            localStorage.removeItem('technova_user_info');
            
            // Redirect to home page
            window.location.href = 'index.html';
        });
    }
});

// Add animation to dashboard cards
document.addEventListener('DOMContentLoaded', function() {
    const dashboardCards = document.querySelectorAll('.dashboard-card');
    
    // Create an observer for animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    // Observe each card
    dashboardCards.forEach(card => {
        observer.observe(card);
    });
});