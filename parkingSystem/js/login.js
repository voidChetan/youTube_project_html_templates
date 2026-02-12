/**
 * ParkSmart - Parking Management System
 * Login Page JavaScript
 */

document.addEventListener('DOMContentLoaded', function() {
  // Initialize authentication state
  initAuth();
  
  // Login form submission
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
  }
  
  // Animations for login form elements
  animateLoginElements();
});

/**
 * Initialize authentication state
 */
function initAuth() {
  // Check if user is already logged in
  const currentUser = localStorage.getItem('currentUser');
  if (currentUser) {
    // Auto-redirect to dashboard if already logged in
    const userData = JSON.parse(currentUser);
    if (userData && userData.role) {
      // Uncomment to enable auto-redirect
      // window.location.href = 'dashboard.html';
    }
  }
}

/**
 * Handle login form submission
 * @param {Event} event - The form submission event
 */
function handleLogin(event) {
  event.preventDefault();
  
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  const role = document.getElementById('role').value;
  const rememberMe = document.getElementById('rememberMe').checked;
  
  // Simple validation
  if (!username || !password || !role) {
    showLoginError('Please fill in all fields');
    return;
  }
  
  // Simulate authentication (replace with actual authentication)
  // In a real application, this would be an API call to your backend
  simulateAuthentication(username, password, role, rememberMe);
}

/**
 * Simulate authentication process
 * In a real application, replace with actual API calls
 */
function simulateAuthentication(username, password, role, rememberMe) {
  // Show loading state
  const loginButton = document.querySelector('#loginForm button[type="submit"]');
  loginButton.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> Logging in...';
  loginButton.disabled = true;
  
  // Demo user credentials (replace with real authentication)
  const validCredentials = {
    entry: { username: 'entry', password: 'password' },
    exit: { username: 'exit', password: 'password' },
    admin: { username: 'admin', password: 'admin123' }
  };
  
  // Simulate network delay
  setTimeout(() => {
    const isValid = (validCredentials[role] && 
                     validCredentials[role].username === username && 
                     validCredentials[role].password === password) ||
                     (username === 'demo' && password === 'demo');
    
    if (isValid) {
      // Create user object
      const user = {
        username: username,
        role: role,
        name: getDefaultName(role),
        timestamp: new Date().toISOString()
      };
      
      // Store in localStorage
      localStorage.setItem('currentUser', JSON.stringify(user));
      
      // Redirect to dashboard
      window.location.href = 'dashboard.html';
    } else {
      // Show error and reset button
      showLoginError('Invalid username or password');
      loginButton.innerHTML = 'Login <i class="bi bi-box-arrow-in-right ms-1"></i>';
      loginButton.disabled = false;
    }
  }, 1500);
}

/**
 * Show login error message
 * @param {string} message - Error message to display
 */
function showLoginError(message) {
  // Check if error alert already exists
  let errorAlert = document.querySelector('.login-error');
  
  if (!errorAlert) {
    // Create error alert
    errorAlert = document.createElement('div');
    errorAlert.className = 'alert alert-danger mt-3 login-error';
    errorAlert.role = 'alert';
    
    // Insert before the button
    const form = document.getElementById('loginForm');
    form.insertBefore(errorAlert, form.querySelector('button'));
  }
  
  // Set error message
  errorAlert.innerHTML = `<i class="bi bi-exclamation-triangle-fill me-2"></i> ${message}`;
  
  // Shake animation effect
  errorAlert.style.animation = 'none';
  setTimeout(() => {
    errorAlert.style.animation = 'shake 0.5s ease-in-out';
  }, 10);
}

/**
 * Get default display name based on role
 * @param {string} role - User role
 * @returns {string} - Default display name
 */
function getDefaultName(role) {
  switch (role) {
    case 'entry':
      return 'Entry Operator';
    case 'exit':
      return 'Exit Operator';
    case 'admin':
      return 'Administrator';
    default:
      return 'User';
  }
}

/**
 * Add animations to login elements
 */
function animateLoginElements() {
  const formElements = document.querySelectorAll('.login-card .form-control, .login-card .form-select, .login-card .btn');
  
  formElements.forEach((element, index) => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = `opacity 0.3s ease, transform 0.3s ease`;
    
    setTimeout(() => {
      element.style.opacity = '1';
      element.style.transform = 'translateY(0)';
    }, 100 + (index * 100));
  });
}

// Add keyframes for shake animation
const styleSheet = document.createElement('style');
styleSheet.type = 'text/css';
styleSheet.innerText = `
@keyframes shake {
  0% { transform: translateX(0); }
  25% { transform: translateX(-10px); }
  50% { transform: translateX(10px); }
  75% { transform: translateX(-10px); }
  100% { transform: translateX(0); }
}`;
document.head.appendChild(styleSheet);