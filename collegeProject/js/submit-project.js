// Project Submission related JavaScript for TechNova

document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    checkUserLoginStatus();
    
    // Initialize form functionality
    initializeProjectForm();
    
    // Setup team member functionality
    setupTeamMembers();
    
    // Setup competition selection
    setupCompetitionSelection();
    
    // Setup file upload previews
    setupFileUploadPreviews();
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
    const usernameElements = document.querySelectorAll('#username');
    
    usernameElements.forEach(element => {
        element.textContent = user.firstName + ' ' + user.lastName;
    });
}

// Initialize project submission form
function initializeProjectForm() {
    const projectForm = document.getElementById('projectSubmissionForm');
    
    if (projectForm) {
        projectForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validate form
            if (!validateProjectForm()) {
                return;
            }
            
            // Submit project
            submitProject();
        });
        
        // Setup save as draft functionality
        const saveDraftBtn = document.getElementById('saveDraftBtn');
        if (saveDraftBtn) {
            saveDraftBtn.addEventListener('click', function(e) {
                e.preventDefault();
                saveProjectAsDraft();
            });
        }
    }
}

// Validate project submission form
function validateProjectForm() {
    const competitionSelect = document.getElementById('competitionSelect');
    const projectTitle = document.getElementById('projectTitle');
    const projectDescription = document.getElementById('projectDescription');
    const projectZip = document.getElementById('projectZip');
    const projectPresentation = document.getElementById('projectPresentation');
    const originalWork = document.getElementById('originalWork');
    
    // Check required fields
    if (!competitionSelect.value || !projectTitle.value || !projectDescription.value || 
        !projectZip.files.length || !projectPresentation.files.length || !originalWork.checked) {
        
        showAlert('Please fill in all required fields and check the original work confirmation.', 'danger');
        return false;
    }
    
    // Validate file sizes
    if (projectZip.files[0].size > 50 * 1024 * 1024) { // 50MB limit
        showAlert('Project ZIP file exceeds the maximum size of 50MB.', 'danger');
        return false;
    }
    
    if (projectPresentation.files[0].size > 20 * 1024 * 1024) { // 20MB limit
        showAlert('Presentation file exceeds the maximum size of 20MB.', 'danger');
        return false;
    }
    
    // Validate images if any
    const projectImages = document.getElementById('projectImages');
    if (projectImages.files.length > 0) {
        if (projectImages.files.length > 5) {
            showAlert('You can upload a maximum of 5 images.', 'danger');
            return false;
        }
        
        for (let i = 0; i < projectImages.files.length; i++) {
            if (projectImages.files[i].size > 5 * 1024 * 1024) { // 5MB limit per image
                showAlert(`Image ${i + 1} exceeds the maximum size of 5MB.`, 'danger');
                return false;
            }
        }
    }
    
    return true;
}

// Submit project function
function submitProject() {
    // Show loading state
    showLoading(true);
    
    // In a real application, this would make an API call to submit the project
    // For demo purposes, we'll simulate a successful submission
    setTimeout(() => {
        showLoading(false);
        showAlert('Your project has been submitted successfully!', 'success');
        
        // Redirect to dashboard after successful submission
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 2000);
    }, 2000);
}

// Save project as draft
function saveProjectAsDraft() {
    // Show loading state
    const saveDraftBtn = document.getElementById('saveDraftBtn');
    const originalText = saveDraftBtn.innerHTML;
    
    saveDraftBtn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Saving...';
    saveDraftBtn.disabled = true;
    
    // In a real application, this would make an API call to save the draft
    // For demo purposes, we'll simulate a successful save
    setTimeout(() => {
        saveDraftBtn.innerHTML = originalText;
        saveDraftBtn.disabled = false;
        
        showAlert('Your project has been saved as a draft.', 'success');
    }, 1500);
}

// Setup team members functionality
function setupTeamMembers() {
    const addTeamMemberBtn = document.getElementById('addTeamMember');
    const teamMembersContainer = document.getElementById('teamMembersContainer');
    
    if (addTeamMemberBtn && teamMembersContainer) {
        // Add team member
        addTeamMemberBtn.addEventListener('click', function() {
            const teamMemberRow = document.createElement('div');
            teamMemberRow.className = 'team-member-row mb-3';
            teamMemberRow.innerHTML = `
                <div class="row g-2">
                    <div class="col-md-5">
                        <input type="text" class="form-control" placeholder="Name" required>
                    </div>
                    <div class="col-md-5">
                        <input type="email" class="form-control" placeholder="Email" required>
                    </div>
                    <div class="col-md-2">
                        <button type="button" class="btn btn-outline-danger w-100 remove-member">
                            <i class="fa fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
            
            teamMembersContainer.appendChild(teamMemberRow);
            
            // Enable remove button for first team member
            const firstRemoveBtn = teamMembersContainer.querySelector('.remove-member[disabled]');
            if (firstRemoveBtn) {
                firstRemoveBtn.disabled = false;
            }
            
            // Setup remove functionality for the new row
            const removeBtn = teamMemberRow.querySelector('.remove-member');
            removeBtn.addEventListener('click', function() {
                teamMemberRow.remove();
                
                // If only one team member left, disable its remove button
                const teamMembers = teamMembersContainer.querySelectorAll('.team-member-row');
                if (teamMembers.length === 1) {
                    const lastRemoveBtn = teamMembers[0].querySelector('.remove-member');
                    lastRemoveBtn.disabled = true;
                }
            });
        });
    }
}

// Setup competition selection
function setupCompetitionSelection() {
    const competitionSelect = document.getElementById('competitionSelect');
    const competitionInfo = document.getElementById('competitionInfo');
    const noCompetitionSelected = document.getElementById('noCompetitionSelected');
    
    if (competitionSelect && competitionInfo && noCompetitionSelected) {
        competitionSelect.addEventListener('change', function() {
            if (this.value) {
                competitionInfo.classList.remove('d-none');
                noCompetitionSelected.classList.add('d-none');
                
                // In a real application, this would fetch competition details from an API
                // For demo purposes, we're using static content in the HTML
            } else {
                competitionInfo.classList.add('d-none');
                noCompetitionSelected.classList.remove('d-none');
            }
        });
    }
}

// Setup file upload previews
function setupFileUploadPreviews() {
    const projectImages = document.getElementById('projectImages');
    
    if (projectImages) {
        projectImages.addEventListener('change', function() {
            // Create preview container if it doesn't exist
            let previewContainer = document.getElementById('imagePreviewContainer');
            
            if (!previewContainer) {
                previewContainer = document.createElement('div');
                previewContainer.id = 'imagePreviewContainer';
                previewContainer.className = 'image-preview-container mt-3';
                previewContainer.innerHTML = '<h6>Image Previews:</h6><div class="row" id="imagePreviews"></div>';
                this.parentNode.appendChild(previewContainer);
            }
            
            const imagePreviews = document.getElementById('imagePreviews');
            imagePreviews.innerHTML = '';
            
            // Create previews for each image
            for (let i = 0; i < this.files.length; i++) {
                const file = this.files[i];
                
                if (file.type.startsWith('image/')) {
                    const reader = new FileReader();
                    
                    reader.onload = function(e) {
                        const previewCol = document.createElement('div');
                        previewCol.className = 'col-md-4 col-6 mb-3';
                        
                        previewCol.innerHTML = `
                            <div class="card">
                                <img src="${e.target.result}" class="card-img-top" alt="Preview" style="height: 150px; object-fit: cover;">
                                <div class="card-body p-2 text-center">
                                    <small class="text-muted">${file.name.substring(0, 15)}${file.name.length > 15 ? '...' : ''}</small>
                                </div>
                            </div>
                        `;
                        
                        imagePreviews.appendChild(previewCol);
                    };
                    
                    reader.readAsDataURL(file);
                }
            }
        });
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
            submitButton.innerHTML = '<i class="fa fa-upload me-2"></i> Submit Project';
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
        alertContainer.classList.remove('show');
        setTimeout(() => {
            alertContainer.remove();
        }, 150);
    }, 5000);
}