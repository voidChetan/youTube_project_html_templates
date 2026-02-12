/**
 * Main JavaScript file for SurveyMaster
 * Handles common functionality across the application
 */

document.addEventListener('DOMContentLoaded', function() {
  // Initialize tooltips
  const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
  tooltipTriggerList.map(function(tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
  });
  
  // Handle smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      // Skip for dropdown toggles and tabs
      if (this.classList.contains('dropdown-toggle') || this.getAttribute('data-bs-toggle') === 'tab') {
        return;
      }
      
      // Skip for empty href or href="#" 
      if (href === '#' || href === '') {
        return;
      }
      
      e.preventDefault();
      
      const targetElement = document.querySelector(href);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80, // Adjust for fixed header
          behavior: 'smooth'
        });
      }
    });
  });
  
  // Add animation classes to elements as they come into view
  const animatedElements = document.querySelectorAll('.animate-on-scroll');
  
  if (animatedElements.length > 0) {
    // Create observer
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1
    });
    
    // Observe elements
    animatedElements.forEach(element => {
      observer.observe(element);
    });
  }
  
  // Share survey functionality
  const shareSurveyBtn = document.getElementById('shareSurveyBtn');
  if (shareSurveyBtn) {
    shareSurveyBtn.addEventListener('click', function(e) {
      e.preventDefault();
      
      // Get survey ID from URL if available
      const urlParams = new URLSearchParams(window.location.search);
      const surveyId = urlParams.get('id') || '1'; // Default to 1 if not found
      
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
              <h5 class="modal-title" id="shareModalLabel">Share Survey</h5>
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
                  <a href="mailto:?subject=Please fill out my survey&body=I'd appreciate your feedback. Please fill out this survey: ${surveyLink}" class="btn btn-outline-secondary">
                    <i class="fas fa-envelope me-2"></i> Email
                  </a>
                  <a href="https://twitter.com/intent/tweet?text=Please fill out my survey: ${surveyLink}" target="_blank" class="btn btn-outline-secondary">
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
        
        // Show tooltip
        this.setAttribute('data-bs-original-title', 'Copied!');
        const tooltip = new bootstrap.Tooltip(this);
        tooltip.show();
        
        // Reset tooltip after 2 seconds
        setTimeout(() => {
          tooltip.hide();
          this.setAttribute('data-bs-original-title', 'Copy');
        }, 2000);
      });
      
      // Remove modal when hidden
      modal.addEventListener('hidden.bs.modal', function() {
        document.body.removeChild(modal);
      });
    });
  }
});