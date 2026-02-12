/**
 * Authentication Module
 * Handles user authentication, registration, and session management
 */

// Mock database for users (in a real app, this would be server-side)
let users = JSON.parse(localStorage.getItem('users')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

/**
 * Register a new user
 * @param {string} name - User's full name
 * @param {string} email - User's email address
 * @param {string} password - User's password
 */
function register(name, email, password) {
  // Check if user already exists
  if (users.find(user => user.email === email)) {
    alert('A user with this email already exists.');
    return false;
  }
  
  // Create user object
  const user = {
    id: generateUserId(),
    name,
    email,
    password, // In a real app, this would be hashed
    created: new Date(),
    surveys: []
  };
  
  // Add to "database"
  users.push(user);
  localStorage.setItem('users', JSON.stringify(users));
  
  // Log user in
  login(email, password);
  return true;
}

/**
 * Login user
 * @param {string} email - User's email address
 * @param {string} password - User's password
 */
function login(email, password) {
  // Find user
  const user = users.find(user => user.email === email && user.password === password);
  
  if (!user) {
    alert('Invalid email or password.');
    return false;
  }
  
  // Set current user (without password)
  const { password: _, ...userWithoutPassword } = user;
  currentUser = userWithoutPassword;
  localStorage.setItem('currentUser', JSON.stringify(currentUser));
  
  // Update UI
  updateAuthUI();
  
  // Redirect to dashboard
  window.location.href = 'dashboard.html';
  return true;
}

/**
 * Logout user
 */
function logout() {
  currentUser = null;
  localStorage.removeItem('currentUser');
  updateAuthUI();
  window.location.href = 'index.html';
}

/**
 * Check if user is logged in
 * @returns {boolean} True if user is logged in
 */
function isLoggedIn() {
  return !!currentUser;
}

/**
 * Get current user
 * @returns {Object|null} Current user object or null
 */
function getCurrentUser() {
  return currentUser;
}

/**
 * Update UI based on authentication state
 */
function updateAuthUI() {
  const loggedInElements = document.querySelectorAll('.user-logged-in');
  const loggedOutElements = document.querySelectorAll('.user-logged-out');
  
  if (isLoggedIn()) {
    // Show logged in elements, hide logged out elements
    loggedInElements.forEach(el => el.classList.remove('d-none'));
    loggedOutElements.forEach(el => el.classList.add('d-none'));
    
    // Update username displays
    const usernameElements = document.querySelectorAll('#username');
    usernameElements.forEach(el => el.textContent = currentUser.name);
    
    // Update welcome message if it exists
    const welcomeUsername = document.getElementById('welcomeUsername');
    if (welcomeUsername) {
      welcomeUsername.textContent = currentUser.name.split(' ')[0]; // First name
    }
    
    // Update sidebar username and email if they exist
    const sidebarUsername = document.getElementById('sidebarUsername');
    const sidebarEmail = document.getElementById('sidebarEmail');
    const avatarInitial = document.getElementById('avatarInitial');
    
    if (sidebarUsername) sidebarUsername.textContent = currentUser.name;
    if (sidebarEmail) sidebarEmail.textContent = currentUser.email;
    if (avatarInitial) avatarInitial.textContent = currentUser.name.charAt(0);
  } else {
    // Show logged out elements, hide logged in elements
    loggedInElements.forEach(el => el.classList.add('d-none'));
    loggedOutElements.forEach(el => el.classList.remove('d-none'));
  }
}

/**
 * Protect page - redirect to login if not authenticated
 */
function protectPage() {
  if (!isLoggedIn()) {
    window.location.href = 'login.html';
  }
}

/**
 * Generate a unique user ID
 * @returns {string} Unique ID
 */
function generateUserId() {
  return Math.random().toString(36).substring(2, 15) + 
         Math.random().toString(36).substring(2, 15);
}

// Initialize authentication on page load
document.addEventListener('DOMContentLoaded', function() {
  // Setup logout functionality
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function(e) {
      e.preventDefault();
      logout();
    });
  }
  
  // Update UI based on auth state
  updateAuthUI();
  
  // Protect pages that require authentication
  const protectedPages = [
    'dashboard.html',
    'create-survey.html',
    'edit-survey.html',
    'my-surveys.html',
    'view-responses.html',
    'profile.html',
    'settings.html'
  ];
  
  const currentPage = window.location.pathname.split('/').pop();
  
  if (protectedPages.includes(currentPage)) {
    protectPage();
  }
});