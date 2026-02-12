// Main JavaScript File for TechNova

document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    checkUserLoginStatus();
    
    // Initialize tooltips
    initTooltips();
    
    // Add animations to elements
    addAnimations();
    
    // Setup logout functionality
    setupLogout();
});

// Check user login status and update UI accordingly
function checkUserLoginStatus() {
    // In a real application, this would check session/local storage or make an API call
    // For demo purposes, we'll use local storage
    const loggedIn = localStorage.getItem('technova_user_logged_in');
    const userInfo = localStorage.getItem('technova_user_info');
    
    if (loggedIn === 'true' && userInfo) {
        try {
            const user = JSON.parse(userInfo);
            showLoggedInState(user);
        } catch (e) {
            console.error('Error parsing user info:', e);
            showLoggedOutState();
        }
    } else {
        showLoggedOutState();
    }
}

// Show UI elements for logged in users
function showLoggedInState(user) {
    const authButtons = document.querySelector('.auth-buttons');
    const userProfile = document.querySelector('.user-profile');
    const usernameElements = document.querySelectorAll('#username');
    
    if (authButtons && userProfile) {
        authButtons.classList.add('d-none');
        userProfile.classList.remove('d-none');
        
        // Set username in dropdown
        usernameElements.forEach(element => {
            element.textContent = user.firstName + ' ' + user.lastName;
        });
    }
}

// Show UI elements for logged out users
function showLoggedOutState() {
    const authButtons = document.querySelector('.auth-buttons');
    const userProfile = document.querySelector('.user-profile');
    
    if (authButtons && userProfile) {
        authButtons.classList.remove('d-none');
        userProfile.classList.add('d-none');
    }
}

// Initialize Bootstrap tooltips
function initTooltips() {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
}

// Add fade-in animation to elements
function addAnimations() {
    const animatedElements = document.querySelectorAll('.card, .hero-text, .section-heading');
    
    // Create an observer for animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    // Observe each element
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// Setup logout functionality
function setupLogout() {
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
}

// Countdown timer for competition deadlines (if available on the page)
function initializeCountdowns() {
    const countdownElements = document.querySelectorAll('[data-countdown]');
    
    countdownElements.forEach(element => {
        const targetDate = new Date(element.getAttribute('data-countdown')).getTime();
        
        // Update the countdown every second
        const countdownInterval = setInterval(function() {
            const now = new Date().getTime();
            const distance = targetDate - now;
            
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);
            
            element.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
            
            if (distance < 0) {
                clearInterval(countdownInterval);
                element.innerHTML = "EXPIRED";
            }
        }, 1000);
    });
}

// Initialize countdown timers if they exist
if (document.querySelectorAll('[data-countdown]').length > 0) {
    initializeCountdowns();
}

// Handle competition filtering on competitions page
const competitionFilter = document.getElementById('competitionFilter');
if (competitionFilter) {
    competitionFilter.addEventListener('change', function() {
        const filterValue = this.value;
        const competitions = document.querySelectorAll('.competition-card');
        
        if (filterValue === 'all') {
            competitions.forEach(competition => {
                competition.closest('.col-md-4').style.display = 'block';
            });
        } else {
            competitions.forEach(competition => {
                const category = competition.getAttribute('data-category');
                competition.closest('.col-md-4').style.display = 
                    category === filterValue ? 'block' : 'none';
            });
        }
    });
}