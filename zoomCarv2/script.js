// Authentication State
let isLoggedIn = false;
let currentUser = null;

// DOM Elements
const authButtons = document.getElementById('authButtons');
const userInfo = document.getElementById('userInfo');
const userNameSpan = document.getElementById('userName');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const authModalTitle = document.getElementById('authModalTitle');

// Toggle between login and register forms
function toggleAuthForm(form) {
    if (form === 'register') {
        loginForm.classList.add('d-none');
        registerForm.classList.remove('d-none');
        authModalTitle.textContent = 'Register';
    } else {
        registerForm.classList.add('d-none');
        loginForm.classList.remove('d-none');
        authModalTitle.textContent = 'Login';
    }
}

// Login Form Handler
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = loginForm.querySelector('input[type="email"]').value;
        const password = loginForm.querySelector('input[type="password"]').value;
        
        // Simulate login (replace with actual authentication)
        login(email, password);
    });
}

// Register Form Handler
if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = registerForm.querySelector('input[type="text"]').value;
        const email = registerForm.querySelector('input[type="email"]').value;
        const password = registerForm.querySelector('input[type="password"]').value;
        
        // Simulate registration (replace with actual registration)
        register(name, email, password);
    });
}

// Login Function
function login(email, password) {
    // Simulate successful login
    isLoggedIn = true;
    currentUser = {
        name: email.split('@')[0],
        email: email
    };
    updateAuthUI();
    
    // Close modal
    const authModal = bootstrap.Modal.getInstance(document.getElementById('authModal'));
    if (authModal) {
        authModal.hide();
    }
}

// Register Function
function register(name, email, password) {
    // Simulate successful registration
    isLoggedIn = true;
    currentUser = {
        name: name,
        email: email
    };
    updateAuthUI();
    
    // Close modal
    const authModal = bootstrap.Modal.getInstance(document.getElementById('authModal'));
    if (authModal) {
        authModal.hide();
    }
}

// Logout Function
function logout() {
    isLoggedIn = false;
    currentUser = null;
    updateAuthUI();
}

// Update UI based on auth state
function updateAuthUI() {
    if (isLoggedIn && currentUser) {
        authButtons.classList.add('d-none');
        userInfo.classList.remove('d-none');
        userNameSpan.textContent = currentUser.name;
    } else {
        authButtons.classList.remove('d-none');
        userInfo.classList.add('d-none');
        userNameSpan.textContent = '';
    }
}

// Initialize UI
updateAuthUI();

// Add animation classes to elements when they come into view
document.addEventListener('DOMContentLoaded', () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    });

    // Observe feature cards
    document.querySelectorAll('.feature-card').forEach(card => {
        observer.observe(card);
    });
});