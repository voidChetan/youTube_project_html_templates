// Authentication related JavaScript for TechNova

document.addEventListener('DOMContentLoaded', function() {
    // Setup login form submission
    setupLoginForm();
    
    // Setup registration form submission
    setupRegistrationForm();
    
    // Setup password visibility toggle
    setupPasswordToggles();
});

// Setup login form submission
function setupLoginForm() {
    const loginForm = document.getElementById('loginForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const rememberMe = document.getElementById('rememberMe').checked;
            
            // Validate inputs
            if (!email || !password) {
                showAlert('Please fill in all required fields.', 'danger');
                return;
            }
            
            // In a real application, this would make an API call to verify credentials
            // For demo purposes, we'll simulate a successful login
            loginUser(email, password, rememberMe);
        });
    }
}

// Handle user login
function loginUser(email, password, rememberMe) {
    // Simulate API call with setTimeout
    showLoading(true);
    
    setTimeout(() => {
        // Simulate successful login
        const user = {
            id: 123,
            firstName: 'John',
            lastName: 'Doe',
            email: email,
            role: 'student',
            college: 'Stanford University',
            department: 'Computer Science'
        };
        
        // Store user information
        localStorage.setItem('technova_user_logged_in', 'true');
        localStorage.setItem('technova_user_info', JSON.stringify(user));
        
        showLoading(false);
        showAlert('Login successful. Redirecting to dashboard...', 'success');
        
        // Redirect to dashboard after successful login
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);
    }, 1000);
}

// Setup registration form submission
function setupRegistrationForm() {
    const registrationForm = document.getElementById('registrationForm');
    
    if (registrationForm) {
        registrationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const firstName = document.getElementById('firstName').value;
            const lastName = document.getElementById('lastName').value;
            const email = document.getElementById('email').value;
            const college = document.getElementById('college').value;
            const department = document.getElementById('department').value;
            const year = document.getElementById('year').value;
            const phone = document.getElementById('phone').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            const agreeTerms = document.getElementById('agreeTerms').checked;
            
            // Validate inputs
            if (!firstName || !lastName || !email || !college || !department || !year || !phone || !password || !confirmPassword) {
                showAlert('Please fill in all required fields.', 'danger');
                return;
            }
            
            if (password !== confirmPassword) {
                showAlert('Passwords do not match.', 'danger');
                return;
            }
            
            if (!isPasswordValid(password)) {
                showAlert('Password must be at least 8 characters with letters and numbers.', 'danger');
                return;
            }
            
            if (!agreeTerms) {
                showAlert('You must agree to the Terms of Service and Privacy Policy.', 'danger');
                return;
            }
            
            // In a real application, this would make an API call to register the user
            // For demo purposes, we'll simulate a successful registration
            registerUser(firstName, lastName, email, college, department, year, phone, password);
        });
    }
}

// Check if password meets requirements
function isPasswordValid(password) {
    // At least 8 characters, contains letters and numbers
    return password.length >= 8 && /[a-zA-Z]/.test(password) && /[0-9]/.test(password);
}

// Handle user registration
function registerUser(firstName, lastName, email, college, department, year, phone, password) {
    // Simulate API call with setTimeout
    showLoading(true);
    
    setTimeout(() => {
        // Simulate successful registration
        const user = {
            id: 123,
            firstName: firstName,
            lastName: lastName,
            email: email,
            role: 'student',
            college: college,
            department: department
        };
        
        // Store user information
        localStorage.setItem('technova_user_logged_in', 'true');
        localStorage.setItem('technova_user_info', JSON.stringify(user));
        
        showLoading(false);
        showAlert('Registration successful. Redirecting to dashboard...', 'success');
        
        // Redirect to dashboard after successful registration
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);
    }, 1500);
}

// Setup password visibility toggles
function setupPasswordToggles() {
    const togglePassword = document.getElementById('togglePassword');
    const toggleConfirmPassword = document.getElementById('toggleConfirmPassword');
    
    if (togglePassword) {
        togglePassword.addEventListener('click', function() {
            togglePasswordVisibility('password', this);
        });
    }
    
    if (toggleConfirmPassword) {
        toggleConfirmPassword.addEventListener('click', function() {
            togglePasswordVisibility('confirmPassword', this);
        });
    }
}

// Toggle password field visibility
function togglePasswordVisibility(inputId, toggleButton) {
    const passwordInput = document.getElementById(inputId);
    const icon = toggleButton.querySelector('i');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// Show loading state
function showLoading(isLoading) {
    const submitButton = document.querySelector('button[type="submit"]');
    
    if (submitButton) {
        if (isLoading) {
            submitButton.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Processing...';
            submitButton.disabled = true;
        } else {
            submitButton.innerHTML = submitButton.getAttribute('data-original-text') || 'Submit';
            submitButton.disabled = false;
        }
    }
}

// Show alert message
function showAlert(message, type) {
    const alertContainer = document.createElement('div');
    alertContainer.className = `alert alert-${type} alert-dismissible fade show mt-3`;
    alertContainer.role = 'alert';
    alertContainer.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;
    
    const form = document.querySelector('form');
    form.parentNode.insertBefore(alertContainer, form);
    
    // Auto dismiss after 5 seconds
    setTimeout(() => {
        const bsAlert = new bootstrap.Alert(alertContainer);
        bsAlert.close();
    }, 5000);
}

// Store original button text for all submit buttons
document.addEventListener('DOMContentLoaded', function() {
    const submitButtons = document.querySelectorAll('button[type="submit"]');
    
    submitButtons.forEach(button => {
        button.setAttribute('data-original-text', button.innerHTML);
    });
});