/**
 * Survey Responses JavaScript
 * Handles the display and analysis of survey responses
 */

document.addEventListener('DOMContentLoaded', function() {
  // Get URL parameters
  const urlParams = new URLSearchParams(window.location.search);
  const surveyId = urlParams.get('id');
  
  // In a real app, this would fetch the survey and its responses from a server
  // loadSurveyResponses(surveyId);
  
  // Function to load survey and responses
  function loadSurveyResponses(surveyId) {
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
    
    // Find the survey
    const survey = user.surveys.find(s => s.id === surveyId);
    if (!survey) {
      console.error('Survey not found');
      return;
    }
    
    // Update survey title and response count
    const surveyTitleElement = document.getElementById('surveyTitle');
    const totalResponsesElement = document.getElementById('totalResponses');
    
    if (surveyTitleElement) {
      surveyTitleElement.textContent = survey.title + ' Responses';
    }
    
    if (totalResponsesElement) {
      totalResponsesElement.textContent = survey.responses || 0;
    }
    
    // In a real app, we would now fetch and display the actual responses
    // For this demo, we're using static mock data already in the HTML
  }
  
  // Initialize tabs
  const tabLinks = document.querySelectorAll('#responseTabs .nav-link');
  const tabContents = document.querySelectorAll('.tab-pane');
  
  tabLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      // Remove active class from all tabs
      tabLinks.forEach(tab => tab.classList.remove('active'));
      tabContents.forEach(content => content.classList.remove('show', 'active'));
      
      // Add active class to current tab
      this.classList.add('active');
      const tabId = this.getAttribute('data-bs-target');
      document.querySelector(tabId).classList.add('show', 'active');
    });
  });
  
  // Handle exporting data
  const exportDropdown = document.getElementById('exportDropdown');
  if (exportDropdown) {
    exportDropdown.addEventListener('click', function(e) {
      if (e.target.tagName === 'A') {
        e.preventDefault();
        const format = e.target.textContent.trim();
        exportData(format);
      }
    });
  }
  
  // Function to export data
  function exportData(format) {
    alert(`Exporting data in ${format} format. This feature would download the survey responses in the selected format.`);
    
    // In a real app, this would:
    // 1. Generate the appropriate file format (CSV, Excel, PDF)
    // 2. Trigger a download
    
    // Mock implementation:
    // const surveyTitle = document.getElementById('surveyTitle').textContent;
    // const fileName = surveyTitle.replace(' Responses', '').replace(/\s+/g, '-').toLowerCase();
    // 
    // // Create a dummy download link
    // const link = document.createElement('a');
    // link.href = '#';
    // link.download = `${fileName}-responses.${format.toLowerCase()}`;
    // link.click();
  }
  
  // Add click listeners for individual responses expand buttons
  const expandBtns = document.querySelectorAll('.responses-list .btn-sm');
  expandBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const responseCard = this.closest('.card');
      const icon = this.querySelector('i');
      
      if (icon.classList.contains('fa-expand-alt')) {
        // Expand
        icon.classList.remove('fa-expand-alt');
        icon.classList.add('fa-compress-alt');
        this.querySelector('span').textContent = ' Collapse';
        
        // In a real implementation, we would show additional details
        // For this demo, we'll just toggle a class
        responseCard.classList.add('expanded');
      } else {
        // Collapse
        icon.classList.remove('fa-compress-alt');
        icon.classList.add('fa-expand-alt');
        this.querySelector('span').textContent = ' Expand';
        responseCard.classList.remove('expanded');
      }
    });
  });
});