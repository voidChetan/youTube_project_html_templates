/**
 * Dashboard JavaScript
 * Handles dashboard functionality and data display
 */

document.addEventListener('DOMContentLoaded', function() {
  // Load user's surveys
  loadUserSurveys();
  
  // Function to load user's surveys
  function loadUserSurveys() {
    // Get current user
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) {
      window.location.href = 'login.html';
      return;
    }
    
    // Get users from local storage
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Find current user's data
    const user = users.find(u => u.id === currentUser.id);
    if (!user) {
      console.error('User not found');
      return;
    }
    
    // Get user's surveys
    const surveys = user.surveys || [];
    
    // Update recent surveys list
    updateRecentSurveys(surveys);
  }
  
  // Function to update recent surveys list
  function updateRecentSurveys(surveys) {
    const recentSurveysList = document.getElementById('recentSurveysList');
    if (!recentSurveysList) return;
    
    // Sort surveys by creation date (newest first)
    const sortedSurveys = [...surveys].sort((a, b) => {
      return new Date(b.created) - new Date(a.created);
    });
    
    // Take only the 4 most recent surveys
    const recentSurveys = sortedSurveys.slice(0, 4);
    
    // If no surveys exist, show a message
    if (recentSurveys.length === 0) {
      recentSurveysList.innerHTML = `
        <tr>
          <td colspan="5" class="text-center py-4">
            <div class="py-5">
              <i class="fas fa-clipboard-list text-muted display-5 mb-3"></i>
              <h5>No surveys yet</h5>
              <p class="text-muted mb-4">Create your first survey to get started</p>
              <a href="create-survey.html" class="btn btn-primary">
                <i class="fas fa-plus me-2"></i> Create Survey
              </a>
            </div>
          </td>
        </tr>
      `;
      return;
    }
    
    // Clear existing content
    recentSurveysList.innerHTML = '';
    
    // Add each survey to the list
    recentSurveys.forEach((survey, index) => {
      // Format date
      const createdDate = new Date(survey.created);
      const formattedDate = createdDate.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
      
      // Set background color based on index
      const bgColors = ['primary', 'info', 'warning', 'danger', 'success', 'secondary'];
      const bgColor = bgColors[index % bgColors.length];
      
      // Create row
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>
          <div class="d-flex align-items-center">
            <div class="survey-icon bg-${bgColor}-soft text-${bgColor} me-3">
              <i class="fas fa-poll"></i>
            </div>
            <div>
              <h6 class="mb-0">${survey.title}</h6>
              <small class="text-muted">${survey.questions.length} question${survey.questions.length !== 1 ? 's' : ''}</small>
            </div>
          </div>
        </td>
        <td>${formattedDate}</td>
        <td><span class="badge bg-${survey.status === 'active' ? 'success' : (survey.status === 'draft' ? 'secondary' : 'warning')}">${capitalizeFirstLetter(survey.status)}</span></td>
        <td>${survey.responses || 0}</td>
        <td>
          <div class="dropdown">
            <button class="btn btn-sm btn-icon" data-bs-toggle="dropdown">
              <i class="fas fa-ellipsis-v"></i>
            </button>
            <ul class="dropdown-menu dropdown-menu-end">
              ${survey.status !== 'draft' ? `<li><a class="dropdown-item" href="view-responses.html?id=${survey.id}"><i class="fas fa-chart-bar me-2"></i>View Responses</a></li>` : ''}
              <li><a class="dropdown-item" href="edit-survey.html?id=${survey.id}"><i class="fas fa-edit me-2"></i>Edit</a></li>
              <li><a class="dropdown-item" href="#" data-survey-id="${survey.id}" data-survey-title="${survey.title}" onclick="shareSurvey(event)"><i class="fas fa-share-alt me-2"></i>Share</a></li>
              ${survey.status === 'draft' ? `<li><a class="dropdown-item" href="#" data-survey-id="${survey.id}" onclick="publishSurvey(event)"><i class="fas fa-paper-plane me-2"></i>Publish</a></li>` : ''}
              <li><hr class="dropdown-divider"></li>
              <li><a class="dropdown-item text-danger" href="#" data-survey-id="${survey.id}" data-survey-title="${survey.title}" onclick="deleteSurvey(event)"><i class="fas fa-trash-alt me-2"></i>Delete</a></li>
            </ul>
          </div>
        </td>
      `;
      
      recentSurveysList.appendChild(row);
    });
  }
  
  // Helper function to capitalize first letter
  function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
  }
  
  // Share survey function
  window.shareSurvey = function(event) {
    event.preventDefault();
    
    const surveyId = event.currentTarget.getAttribute('data-survey-id');
    const surveyTitle = event.currentTarget.getAttribute('data-survey-title');
    
    // Create survey link
    const surveyLink = `${window.location.origin}/take-survey.html?id=${surveyId}`;
    
    // Create modal
    const modal = document.createElement('div');
    modal.classList.add('modal', 'fade');
    modal.id = 'shareModal';
    modal.setAttribute('tabindex', '-1');
    modal.setAttribute('aria-labelledby', 'shareModalLabel');
    modal.setAttribute('aria-hidden', 'true');
    
    modal.innerHTML = `
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="shareModalLabel">Share "${surveyTitle}"</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <div class="mb-3">
              <label class="form-label">Survey Link</label>
              <div class="input-group">
                <input type="text" class="form-control" id="surveyLinkInput" value="${surveyLink}" readonly>
                <button class="btn btn-outline-secondary" type="button" id="copySurveyLink">
                  <i class="fas fa-copy"></i>
                </button>
              </div>
            </div>
            <div class="mb-3">
              <label class="form-label">Share via</label>
              <div class="d-flex gap-2">
                <a href="mailto:?subject=${encodeURIComponent(surveyTitle)}&body=${encodeURIComponent('Please fill out this survey: ' + surveyLink)}" class="btn btn-outline-secondary">
                  <i class="fas fa-envelope me-2"></i> Email
                </a>
                <a href="https://twitter.com/intent/tweet?text=${encodeURIComponent('Please fill out my survey: ' + surveyLink)}" target="_blank" class="btn btn-outline-secondary">
                  <i class="fab fa-twitter me-2"></i> Twitter
                </a>
                <a href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(surveyLink)}" target="_blank" class="btn btn-outline-secondary">
                  <i class="fab fa-facebook-f me-2"></i> Facebook
                </a>
              </div>
            </div>
            <div class="mb-3">
              <label class="form-label">Embed on your website</label>
              <textarea class="form-control" rows="3" readonly><iframe src="${surveyLink}" width="100%" height="600" frameborder="0"></iframe></textarea>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
          </div>
        </div>
      </div>
    `;
    
    document.body.appendChild(modal);
    
    // Initialize modal
    const modalInstance = new bootstrap.Modal(modal);
    modalInstance.show();
    
    // Handle copy link button
    const copySurveyLink = document.getElementById('copySurveyLink');
    copySurveyLink.addEventListener('click', function() {
      const surveyLinkInput = document.getElementById('surveyLinkInput');
      surveyLinkInput.select();
      document.execCommand('copy');
      
      // Show copied indicator
      this.innerHTML = '<i class="fas fa-check"></i>';
      setTimeout(() => {
        this.innerHTML = '<i class="fas fa-copy"></i>';
      }, 2000);
    });
    
    // Remove modal when hidden
    modal.addEventListener('hidden.bs.modal', function() {
      document.body.removeChild(modal);
    });
  };
  
  // Publish survey function
  window.publishSurvey = function(event) {
    event.preventDefault();
    
    const surveyId = event.currentTarget.getAttribute('data-survey-id');
    
    // Get current user
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) {
      window.location.href = 'login.html';
      return;
    }
    
    // Get users from local storage
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Find current user's data
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    if (userIndex === -1) {
      console.error('User not found');
      return;
    }
    
    // Find the survey
    const surveyIndex = users[userIndex].surveys.findIndex(s => s.id === surveyId);
    if (surveyIndex === -1) {
      console.error('Survey not found');
      return;
    }
    
    // Update survey status
    users[userIndex].surveys[surveyIndex].status = 'active';
    users[userIndex].surveys[surveyIndex].lastModified = new Date();
    
    // Save to local storage
    localStorage.setItem('users', JSON.stringify(users));
    
    // Update current user
    currentUser.surveys = users[userIndex].surveys;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    // Reload surveys
    loadUserSurveys();
    
    // Show success message
    alert('Survey published successfully!');
  };
  
  // Delete survey function
  window.deleteSurvey = function(event) {
    event.preventDefault();
    
    const surveyId = event.currentTarget.getAttribute('data-survey-id');
    const surveyTitle = event.currentTarget.getAttribute('data-survey-title');
    
    if (!confirm(`Are you sure you want to delete "${surveyTitle}"? This action cannot be undone.`)) {
      return;
    }
    
    // Get current user
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) {
      window.location.href = 'login.html';
      return;
    }
    
    // Get users from local storage
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Find current user's data
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    if (userIndex === -1) {
      console.error('User not found');
      return;
    }
    
    // Remove the survey
    users[userIndex].surveys = users[userIndex].surveys.filter(s => s.id !== surveyId);
    
    // Save to local storage
    localStorage.setItem('users', JSON.stringify(users));
    
    // Update current user
    currentUser.surveys = users[userIndex].surveys;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    // Reload surveys
    loadUserSurveys();
    
    // Show success message
    alert('Survey deleted successfully.');
  };
});