// User Management related JavaScript for TechNova

document.addEventListener('DOMContentLoaded', function() {
    // Check if admin is logged in
    checkAdminLoginStatus();
    
    // Initialize datatables
    initializeDatatables();
    
    // Setup user actions
    setupUserActions();
    
    // Setup form validation
    setupFormValidation();
    
    // Setup export functionality
    setupExportFunctionality();
});

// Check if admin is logged in
function checkAdminLoginStatus() {
    const loggedIn = localStorage.getItem('technova_user_logged_in');
    const userInfo = localStorage.getItem('technova_user_info');
    
    if (loggedIn !== 'true' || !userInfo) {
        // Redirect to login page if not logged in
        window.location.href = 'login.html';
        return;
    }
    
    try {
        const user = JSON.parse(userInfo);
        
        // Check if user is an admin
        if (user.role !== 'admin') {
            // Redirect to dashboard if not an admin
            window.location.href = 'dashboard.html';
            return;
        }
        
        // Update UI with admin information
        updateAdminInfo(user);
    } catch (e) {
        console.error('Error parsing user info:', e);
        window.location.href = 'login.html';
    }
}

// Update UI with admin information
function updateAdminInfo(admin) {
    const usernameElements = document.querySelectorAll('#username');
    
    usernameElements.forEach(element => {
        element.textContent = admin.firstName + ' ' + admin.lastName;
    });
}

// Initialize datatables for user management
function initializeDatatables() {
    // This would typically use a library like DataTables
    // For demo purposes, we'll setup basic search and filtering
    
    const searchUser = document.getElementById('searchUser');
    const filterBtn = document.getElementById('filterBtn');
    
    if (searchUser) {
        searchUser.addEventListener('keyup', function() {
            const searchTerm = this.value.toLowerCase();
            const tableRows = document.querySelectorAll('tbody tr');
            
            tableRows.forEach(row => {
                const nameCell = row.querySelector('td:nth-child(2)');
                const emailCell = row.querySelector('td:nth-child(3)');
                const collegeCell = row.querySelector('td:nth-child(4)');
                
                if (!nameCell || !emailCell || !collegeCell) return;
                
                const name = nameCell.textContent.toLowerCase();
                const email = emailCell.textContent.toLowerCase();
                const college = collegeCell.textContent.toLowerCase();
                
                if (name.includes(searchTerm) || email.includes(searchTerm) || college.includes(searchTerm)) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    }
    
    if (filterBtn) {
        filterBtn.addEventListener('click', function() {
            const collegeFilter = document.getElementById('collegeFilter').value.toLowerCase();
            const statusFilter = document.getElementById('statusFilter').value.toLowerCase();
            const tableRows = document.querySelectorAll('tbody tr');
            
            tableRows.forEach(row => {
                const collegeCell = row.querySelector('td:nth-child(4)');
                const statusCell = row.querySelector('td:nth-child(7) .badge');
                
                if (!collegeCell || !statusCell) return;
                
                const college = collegeCell.textContent.toLowerCase();
                const status = statusCell.textContent.toLowerCase();
                
                const collegeMatch = !collegeFilter || college.includes(collegeFilter);
                const statusMatch = !statusFilter || status.includes(statusFilter);
                
                if (collegeMatch && statusMatch) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    }
    
    // Setup select all checkbox
    const selectAllUsers = document.getElementById('selectAllUsers');
    if (selectAllUsers) {
        selectAllUsers.addEventListener('change', function() {
            const checkboxes = document.querySelectorAll('tbody .form-check-input');
            checkboxes.forEach(checkbox => {
                checkbox.checked = this.checked;
            });
        });
    }
}

// Setup user actions
function setupUserActions() {
    // Setup edit user modal
    setupEditUserModal();
    
    // Setup deactivate user modal
    setupDeactivateUserModal();
    
    // Setup add user functionality
    setupAddUserFunctionality();
}

// Setup edit user modal
function setupEditUserModal() {
    const editUserModal = document.getElementById('editUserModal');
    const resetPassword = document.getElementById('resetPassword');
    const passwordResetFields = document.querySelector('.password-reset-fields');
    
    if (resetPassword && passwordResetFields) {
        resetPassword.addEventListener('change', function() {
            if (this.checked) {
                passwordResetFields.classList.remove('d-none');
            } else {
                passwordResetFields.classList.add('d-none');
            }
        });
    }
    
    if (editUserModal) {
        editUserModal.addEventListener('show.bs.modal', function(event) {
            // Get the button that triggered the modal
            const button = event.relatedTarget;
            
            // In a real application, this would fetch user data from an API
            // For demo purposes, we're using the static data already in the form
        });
    }
    
    const updateUserBtn = document.getElementById('updateUserBtn');
    if (updateUserBtn) {
        updateUserBtn.addEventListener('click', function() {
            // Validate the form
            const form = document.getElementById('editUserForm');
            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }
            
            // Show loading state
            updateUserBtn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Saving...';
            updateUserBtn.disabled = true;
            
            // In a real application, this would make an API call to update the user
            // For demo purposes, we'll simulate a successful update
            setTimeout(() => {
                // Hide modal
                const modal = bootstrap.Modal.getInstance(document.getElementById('editUserModal'));
                modal.hide();
                
                // Reset button state
                updateUserBtn.innerHTML = 'Save Changes';
                updateUserBtn.disabled = false;
                
                // Show success message
                showAlert('User updated successfully.', 'success');
            }, 1500);
        });
    }
}

// Setup deactivate user modal
function setupDeactivateUserModal() {
    const deactivateUserModal = document.getElementById('deactivateUserModal');
    
    if (deactivateUserModal) {
        deactivateUserModal.addEventListener('show.bs.modal', function(event) {
            // Get the button that triggered the modal
            const button = event.relatedTarget;
            
            // In a real application, this would fetch user data from an API
            // For demo purposes, we're using static data
        });
    }
    
    const confirmDeactivateBtn = document.getElementById('confirmDeactivateBtn');
    if (confirmDeactivateBtn) {
        confirmDeactivateBtn.addEventListener('click', function() {
            // Validate reason
            const deactivationReason = document.getElementById('deactivationReason');
            if (!deactivationReason.value) {
                deactivationReason.classList.add('is-invalid');
                return;
            }
            
            // Show loading state
            confirmDeactivateBtn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Processing...';
            confirmDeactivateBtn.disabled = true;
            
            // In a real application, this would make an API call to deactivate the user
            // For demo purposes, we'll simulate a successful deactivation
            setTimeout(() => {
                // Hide modal
                const modal = bootstrap.Modal.getInstance(document.getElementById('deactivateUserModal'));
                modal.hide();
                
                // Reset button state
                confirmDeactivateBtn.innerHTML = 'Deactivate User';
                confirmDeactivateBtn.disabled = false;
                
                // Show success message
                showAlert('User has been deactivated.', 'success');
            }, 1500);
        });
    }
}

// Setup add user functionality
function setupAddUserFunctionality() {
    const saveUserBtn = document.getElementById('saveUserBtn');
    
    if (saveUserBtn) {
        saveUserBtn.addEventListener('click', function() {
            // Validate the form
            const form = document.getElementById('addUserForm');
            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }
            
            // Check if passwords match
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            
            if (password !== confirmPassword) {
                showAlert('Passwords do not match.', 'danger');
                return;
            }
            
            // Show loading state
            saveUserBtn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Adding...';
            saveUserBtn.disabled = true;
            
            // In a real application, this would make an API call to add the user
            // For demo purposes, we'll simulate a successful addition
            setTimeout(() => {
                // Hide modal
                const modal = bootstrap.Modal.getInstance(document.getElementById('addUserModal'));
                modal.hide();
                
                // Reset button state
                saveUserBtn.innerHTML = 'Add User';
                saveUserBtn.disabled = false;
                
                // Reset form
                form.reset();
                
                // Show success message
                showAlert('User added successfully.', 'success');
            }, 1500);
        });
    }
}

// Setup form validation
function setupFormValidation() {
    // Add event listeners for form validation
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, select, textarea');
        
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                if (this.checkValidity()) {
                    this.classList.remove('is-invalid');
                    this.classList.add('is-valid');
                } else {
                    this.classList.remove('is-valid');
                    this.classList.add('is-invalid');
                }
            });
        });
    });
}

// Setup export functionality
function setupExportFunctionality() {
    const exportUserBtn = document.getElementById('exportUserBtn');
    
    if (exportUserBtn) {
        exportUserBtn.addEventListener('click', function() {
            // Show loading state
            exportUserBtn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Exporting...';
            exportUserBtn.disabled = true;
            
            // In a real application, this would make an API call to export users
            // For demo purposes, we'll simulate a successful export
            setTimeout(() => {
                // Reset button state
                exportUserBtn.innerHTML = '<i class="fa fa-download"></i> Export Users';
                exportUserBtn.disabled = false;
                
                // Show success message
                showAlert('User data has been exported.', 'success');
            }, 1500);
        });
    }
}

// Show alert message
function showAlert(message, type) {
    const alertContainer = document.createElement('div');
    alertContainer.className = `alert alert-${type} alert-dismissible fade show mb-4`;
    alertContainer.role = 'alert';
    alertContainer.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;
    
    const container = document.querySelector('.container');
    container.insertBefore(alertContainer, container.firstChild);
    
    // Auto dismiss after 5 seconds
    setTimeout(() => {
        alertContainer.classList.remove('show');
        setTimeout(() => {
            alertContainer.remove();
        }, 150);
    }, 5000);
}