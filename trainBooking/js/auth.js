// RailConnect - Authentication JavaScript

// Check if user is logged in on page load
document.addEventListener('DOMContentLoaded', () => {
  checkAuthStatus();
  setupAuthForms();
  setupTabToggle();
});

// Function to check authentication status
function checkAuthStatus() {
  const isLoggedIn = localStorage.getItem('railconnect_user');
  const authButtonsContainer = document.getElementById('auth-buttons-container');
  const userInfoContainer = document.getElementById('user-info-container');
  const usernameDisplay = document.getElementById('username-display');
  
  if (isLoggedIn) {
    // User is logged in
    const userData = JSON.parse(isLoggedIn);
    
    // Hide login/register buttons
    authButtonsContainer.classList.add('d-none');
    
    // Show user info with username
    userInfoContainer.classList.remove('d-none');
    usernameDisplay.textContent = userData.name;
    
    // Setup logout functionality
    setupLogout();
  } else {
    // User is not logged in
    authButtonsContainer.classList.remove('d-none');
    userInfoContainer.classList.add('d-none');
  }
}

// Setup login and register forms
function setupAuthForms() {
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');
  
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleLogin();
    });
  }
  
  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleRegister();
    });
  }
}

// Handle login form submission
function handleLogin() {
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;
  
  // Simple validation
  if (!email || !password) {
    alert('Please fill in all fields');
    return;
  }
  
  // Simulate login success (in a real app, this would be an API call)
  const userData = {
    name: email.split('@')[0], // Use part of email as name for demo
    email: email,
    // Don't store password in local storage in a real app
  };
  
  // Save user data to localStorage
  localStorage.setItem('railconnect_user', JSON.stringify(userData));
  
  // Close the modal
  const authModal = bootstrap.Modal.getInstance(document.getElementById('authModal'));
  authModal.hide();
  
  // Update UI to reflect logged in state
  checkAuthStatus();
  
  // Show success message
  showToast('Login successful!', 'success');
}

// Handle register form submission
function handleRegister() {
  const name = document.getElementById('registerName').value;
  const email = document.getElementById('registerEmail').value;
  const password = document.getElementById('registerPassword').value;
  const confirmPassword = document.getElementById('registerConfirmPassword').value;
  const acceptTerms = document.getElementById('acceptTerms').checked;
  
  // Simple validation
  if (!name || !email || !password || !confirmPassword) {
    alert('Please fill in all fields');
    return;
  }
  
  if (password !== confirmPassword) {
    alert('Passwords do not match');
    return;
  }
  
  if (!acceptTerms) {
    alert('You must accept the Terms of Service and Privacy Policy');
    return;
  }
  
  // Simulate registration success (in a real app, this would be an API call)
  const userData = {
    name: name,
    email: email,
    // Don't store password in local storage in a real app
  };
  
  // Save user data to localStorage
  localStorage.setItem('railconnect_user', JSON.stringify(userData));
  
  // Close the modal
  const authModal = bootstrap.Modal.getInstance(document.getElementById('authModal'));
  authModal.hide();
  
  // Update UI to reflect logged in state
  checkAuthStatus();
  
  // Show success message
  showToast('Registration successful!', 'success');
}

// Setup logout functionality
function setupLogout() {
  const logoutButton = document.getElementById('logout-button');
  
  if (logoutButton) {
    logoutButton.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Clear user data from localStorage
      localStorage.removeItem('railconnect_user');
      
      // Update UI to reflect logged out state
      checkAuthStatus();
      
      // Show success message
      showToast('Logged out successfully!', 'info');
    });
  }
}

// Function to toggle between login and register forms
function toggleAuthForm(formType) {
  const loginTab = document.getElementById('login-tab');
  const registerTab = document.getElementById('register-tab');
  
  if (formType === 'register') {
    registerTab.click();
  } else {
    loginTab.click();
  }
}

// Setup tab toggling
function setupTabToggle() {
  const loginButton = document.getElementById('login-button');
  const registerButton = document.getElementById('register-button');
  
  if (loginButton) {
    loginButton.addEventListener('click', () => {
      setTimeout(() => {
        document.getElementById('login-tab').click();
      }, 150);
    });
  }
  
  if (registerButton) {
    registerButton.addEventListener('click', () => {
      setTimeout(() => {
        document.getElementById('register-tab').click();
      }, 150);
    });
  }
}

// Toast notification function (simplified)
function showToast(message, type = 'info') {
  // Create toast element
  const toast = document.createElement('div');
  toast.className = `toast-notification toast-${type}`;
  toast.innerHTML = message;
  
  // Append to body
  document.body.appendChild(toast);
  
  // Show toast
  setTimeout(() => {
    toast.classList.add('show');
  }, 100);
  
  // Hide and remove toast after 3 seconds
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      document.body.removeChild(toast);
    }, 300);
  }, 3000);
}

// Add toast styles to the document
const toastStyles = document.createElement('style');
toastStyles.textContent = `
  .toast-notification {
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 12px 24px;
    background-color: white;
    color: #333;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    z-index: 9999;
    opacity: 0;
    transform: translateY(-20px);
    transition: all 0.3s ease;
    max-width: 300px;
  }
  
  .toast-notification.show {
    opacity: 1;
    transform: translateY(0);
  }
  
  .toast-success {
    background-color: var(--success);
    color: white;
  }
  
  .toast-error {
    background-color: var(--error);
    color: white;
  }
  
  .toast-info {
    background-color: var(--primary);
    color: white;
  }
  
  .toast-warning {
    background-color: var(--warning);
    color: white;
  }
`;

document.head.appendChild(toastStyles);