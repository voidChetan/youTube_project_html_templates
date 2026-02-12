// RailConnect - Results Page JavaScript

document.addEventListener('DOMContentLoaded', () => {
  populateSearchInfo();
  setupFilters();
  setupLoadMore();
  initializeTooltips();
  setupPriceRangeSlider();
});

// Populate search info from URL parameters
function populateSearchInfo() {
  const urlParams = new URLSearchParams(window.location.search);
  const fromStation = urlParams.get('from');
  const toStation = urlParams.get('to');
  const journeyDate = urlParams.get('date');
  
  // Update route display
  const routeDisplay = document.getElementById('route-display');
  if (routeDisplay && fromStation && toStation) {
    routeDisplay.textContent = `${fromStation} to ${toStation}`;
  }
  
  // Update date display
  const dateDisplay = document.getElementById('date-display');
  if (dateDisplay && journeyDate) {
    // Format date nicely
    const date = new Date(journeyDate);
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    dateDisplay.textContent = date.toLocaleDateString('en-US', options);
  }
  
  // Also update the modify search form
  const modifyFrom = document.getElementById('modifyFrom');
  const modifyTo = document.getElementById('modifyTo');
  const modifyDate = document.getElementById('modifyDate');
  
  if (modifyFrom && fromStation) modifyFrom.value = fromStation;
  if (modifyTo && toStation) modifyTo.value = toStation;
  if (modifyDate && journeyDate) modifyDate.value = journeyDate;
}

// Setup filter functionality
function setupFilters() {
  // Get all the filter checkboxes
  const filterCheckboxes = document.querySelectorAll('.filters-card .form-check-input');
  
  filterCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', () => {
      filterTrains();
    });
  });
  
  // Reset filters button
  const resetButton = document.querySelector('.filters-card .btn-link');
  if (resetButton) {
    resetButton.addEventListener('click', () => {
      filterCheckboxes.forEach(checkbox => {
        checkbox.checked = true;
      });
      
      // Also reset price range
      const priceRange = document.getElementById('priceRange');
      if (priceRange) {
        priceRange.value = 250;
        updatePriceRangeValue(250);
      }
      
      // Apply filters
      filterTrains();
    });
  }
  
  // Apply filters button
  const applyButton = document.querySelector('.filters-card .btn-outline-primary');
  if (applyButton) {
    applyButton.addEventListener('click', () => {
      filterTrains();
    });
  }
}

// Filter trains based on selected filters
function filterTrains() {
  // For demo purposes, we'll just show a loading state and then reset
  const trainCards = document.querySelectorAll('.train-card');
  
  // Show loading state
  trainCards.forEach(card => {
    card.style.opacity = '0.5';
    card.style.pointerEvents = 'none';
  });
  
  // Simulate filtering delay
  setTimeout(() => {
    trainCards.forEach(card => {
      card.style.opacity = '1';
      card.style.pointerEvents = 'auto';
    });
    
    // Show toast notification
    showToast('Filters applied successfully!', 'success');
  }, 800);
}

// Setup load more functionality
function setupLoadMore() {
  const loadMoreButton = document.getElementById('loadMoreButton');
  
  if (loadMoreButton) {
    loadMoreButton.addEventListener('click', () => {
      // Show loading state
      loadMoreButton.innerHTML = 'Loading... <div class="spinner-border spinner-border-sm" role="status"><span class="visually-hidden">Loading...</span></div>';
      loadMoreButton.disabled = true;
      
      // Simulate loading delay
      setTimeout(() => {
        // For demo: Clone existing train cards to simulate loading more
        const trainResults = document.querySelector('.train-results');
        const trainCards = document.querySelectorAll('.train-card');
        
        // Clone the last three cards (or less if fewer exist)
        const cardsToClone = Math.min(trainCards.length, 3);
        
        for (let i = 0; i < cardsToClone; i++) {
          const clone = trainCards[i].cloneNode(true);
          
          // Modify slightly to make it look different
          const trainNumberElement = clone.querySelector('.train-number');
          if (trainNumberElement) {
            const currentNumber = trainNumberElement.textContent;
            const numberParts = currentNumber.split('#');
            if (numberParts.length > 1) {
              // Increment the train number
              const prefix = numberParts[0].trim();
              const number = numberParts[1].trim();
              const newNumber = parseInt(number.replace(/\D/g, '')) + 10;
              trainNumberElement.textContent = `Train #${prefix.split('-')[0]}-${newNumber}`;
            }
          }
          
          // Modify departure time to be later
          const departureTime = clone.querySelector('.departure .time');
          if (departureTime) {
            const timeParts = departureTime.textContent.split(':');
            if (timeParts.length > 1) {
              const hour = parseInt(timeParts[0]);
              let newHour = (hour + 2) % 12;
              if (newHour === 0) newHour = 12;
              
              const amPm = departureTime.textContent.includes('AM') ? 
                (hour >= 10 ? 'PM' : 'AM') : 
                (hour >= 10 ? 'AM' : 'PM');
              
              departureTime.textContent = `${newHour}:${timeParts[1]} ${amPm}`;
            }
          }
          
          // Also update arrival time
          const arrivalTime = clone.querySelector('.arrival .time');
          if (arrivalTime) {
            const timeParts = arrivalTime.textContent.split(':');
            if (timeParts.length > 1) {
              const hour = parseInt(timeParts[0]);
              let newHour = (hour + 2) % 12;
              if (newHour === 0) newHour = 12;
              
              const amPm = arrivalTime.textContent.includes('AM') ? 
                (hour >= 10 ? 'PM' : 'AM') : 
                (hour >= 10 ? 'AM' : 'PM');
              
              arrivalTime.textContent = `${newHour}:${timeParts[1]} ${amPm}`;
            }
          }
          
          // Insert before the load more button container
          trainResults.insertBefore(clone, loadMoreButton.parentElement);
        }
        
        // Update load more button
        loadMoreButton.innerHTML = 'Load More Trains <i class="bi bi-arrow-down-circle ms-1"></i>';
        loadMoreButton.disabled = false;
        
        // Reinitialize tooltips
        initializeTooltips();
        
        // Update train count
        const resultCountElement = document.querySelector('.results-count h4');
        if (resultCountElement) {
          const currentCount = parseInt(resultCountElement.textContent);
          resultCountElement.textContent = `${currentCount + cardsToClone} Trains Found`;
        }
      }, 1500);
    });
  }
}

// Initialize Bootstrap tooltips
function initializeTooltips() {
  const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
  [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl));
}

// Setup price range slider
function setupPriceRangeSlider() {
  const priceRange = document.getElementById('priceRange');
  const priceRangeValue = document.getElementById('priceRangeValue');
  
  if (priceRange && priceRangeValue) {
    // Set initial value
    priceRange.value = 250;
    updatePriceRangeValue(250);
    
    // Update on change
    priceRange.addEventListener('input', () => {
      updatePriceRangeValue(priceRange.value);
    });
  }
}

// Update price range value display
function updatePriceRangeValue(value) {
  const priceRangeValue = document.getElementById('priceRangeValue');
  if (priceRangeValue) {
    priceRangeValue.textContent = `$${value}`;
  }
}

// Toast notification function
function showToast(message, type = 'info') {
  // Check if toast container exists, if not create it
  let toastContainer = document.querySelector('.toast-container');
  
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container position-fixed top-0 end-0 p-3';
    document.body.appendChild(toastContainer);
  }
  
  // Create toast element
  const toastId = 'toast-' + Date.now();
  const toastHTML = `
    <div id="${toastId}" class="toast" role="alert" aria-live="assertive" aria-atomic="true">
      <div class="toast-header bg-${type} text-white">
        <strong class="me-auto">RailConnect</strong>
        <small>Just now</small>
        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="toast" aria-label="Close"></button>
      </div>
      <div class="toast-body">
        ${message}
      </div>
    </div>
  `;
  
  // Add toast to container
  toastContainer.insertAdjacentHTML('beforeend', toastHTML);
  
  // Initialize and show the toast
  const toastElement = document.getElementById(toastId);
  const toast = new bootstrap.Toast(toastElement, { delay: 3000 });
  toast.show();
  
  // Remove toast after it's hidden
  toastElement.addEventListener('hidden.bs.toast', () => {
    toastElement.remove();
  });
}