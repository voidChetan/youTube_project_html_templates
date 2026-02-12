/**
 * ParkSmart - Parking Management System
 * Dashboard JavaScript
 */

// Global state
let parkingData = [];
let currentUserRole = '';

document.addEventListener('DOMContentLoaded', function() {
  // Check authentication
  checkAuthentication();
  
  // Initialize parking data
  parkingData = initializeParkingData();
  
  // Render the dashboard
  renderDashboard();
  
  // Set up event listeners
  setupEventListeners();
  
  // Set up role-based UI
  setupRoleBasedUI();
});

/**
 * Check if user is authenticated
 */
function checkAuthentication() {
  const currentUser = localStorage.getItem('currentUser');
  
  if (!currentUser) {
    // Redirect to login if not authenticated
    window.location.href = 'index.html';
    return;
  }
  
  // Parse user data
  const userData = JSON.parse(currentUser);
  currentUserRole = userData.role;
  
  // Update UI with user info
  document.getElementById('operatorName').textContent = userData.name || userData.username;
  document.getElementById('operatorNameMenu').textContent = userData.name || userData.username;
  
  const roleBadge = document.getElementById('operatorRoleBadge');
  if (roleBadge) {
    roleBadge.textContent = userData.role.charAt(0).toUpperCase() + userData.role.slice(1) + ' Operator';
    
    // Set badge color based on role
    if (userData.role === 'admin') {
      roleBadge.className = 'badge bg-danger text-white me-2';
    } else if (userData.role === 'entry') {
      roleBadge.className = 'badge bg-success text-white me-2';
    } else if (userData.role === 'exit') {
      roleBadge.className = 'badge bg-warning text-dark me-2';
    }
  }
}

/**
 * Set up role-based UI elements
 */
function setupRoleBasedUI() {
  if (currentUserRole === 'entry') {
    // Entry operator can only book spots
    document.querySelectorAll('.exit-only').forEach(el => el.classList.add('d-none'));
  } else if (currentUserRole === 'exit') {
    // Exit operator can only release spots
    document.querySelectorAll('.entry-only').forEach(el => el.classList.add('d-none'));
  }
  
  // Admin has access to everything
}

/**
 * Render the dashboard with current data
 */
function renderDashboard() {
  // Update statistics
  updateStatistics();
  
  // Render parking layout
  renderParkingLayout();
}

/**
 * Update the parking statistics
 */
function updateStatistics() {
  const stats = getParkingStatistics(parkingData);
  
  document.getElementById('totalSpots').textContent = stats.total;
  document.getElementById('availableSpots').textContent = stats.available;
  document.getElementById('occupiedSpots').textContent = stats.occupied;
  document.getElementById('occupancyRate').textContent = stats.occupancyRate + '%';
}

/**
 * Render the parking layout with spots
 */
function renderParkingLayout() {
  const layoutContainer = document.getElementById('parkingLayout');
  
  if (!layoutContainer) {
    console.error('Parking layout container not found');
    return;
  }
  
  // Clear existing layout
  layoutContainer.innerHTML = '';
  
  // Create parking spots
  parkingData.forEach(spot => {
    const spotElement = document.createElement('div');
    spotElement.className = `parking-spot ${spot.status}`;
    spotElement.dataset.id = spot.id;
    spotElement.dataset.status = spot.status;
    
    // Icon based on status
    let icon = '';
    switch (spot.status) {
      case 'available':
        icon = '<i class="bi bi-p-square"></i>';
        break;
      case 'occupied':
        icon = '<i class="bi bi-car-front"></i>';
        break;
      case 'reserved':
        icon = '<i class="bi bi-bookmark-check"></i>';
        break;
      case 'maintenance':
        icon = '<i class="bi bi-tools"></i>';
        break;
    }
    
    // Vehicle info if occupied
    let vehicleInfo = '';
    if (spot.status === 'occupied' && spot.vehicle) {
      vehicleInfo = `<div class="vehicle-info">${spot.vehicle.vehicleNumber}</div>`;
    }
    
    // Populate spot content
    spotElement.innerHTML = `
      ${icon}
      <div class="spot-number">${spot.spotNumber}</div>
      <div class="spot-status">${spot.status.charAt(0).toUpperCase() + spot.status.slice(1)}</div>
      ${vehicleInfo}
    `;
    
    // Add event listener based on status
    if (spot.status === 'available' && (currentUserRole === 'entry' || currentUserRole === 'admin')) {
      spotElement.addEventListener('click', () => openBookSpotModal(spot));
    } else if (spot.status === 'occupied' && (currentUserRole === 'exit' || currentUserRole === 'admin')) {
      spotElement.addEventListener('click', () => openReleaseSpotModal(spot));
    }
    
    layoutContainer.appendChild(spotElement);
  });
}

/**
 * Set up event listeners for interactive elements
 */
function setupEventListeners() {
  // Refresh layout button
  const refreshBtn = document.getElementById('refreshLayout');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', renderDashboard);
  }
  
  // Confirm book button
  const confirmBookBtn = document.getElementById('confirmBookBtn');
  if (confirmBookBtn) {
    confirmBookBtn.addEventListener('click', handleBookSpot);
  }
  
  // Confirm release button
  const confirmReleaseBtn = document.getElementById('confirmReleaseBtn');
  if (confirmReleaseBtn) {
    confirmReleaseBtn.addEventListener('click', handleReleaseSpot);
  }
  
  // Search spot functionality
  const searchInput = document.getElementById('searchSpot');
  if (searchInput) {
    searchInput.addEventListener('input', handleSearchSpot);
  }
  
  // View toggle buttons
  const viewButtons = document.querySelectorAll('[data-view]');
  viewButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      const viewType = e.target.closest('[data-view]').dataset.view;
      handleViewChange(viewType);
      
      // Update active state
      viewButtons.forEach(btn => btn.classList.remove('active'));
      e.target.closest('[data-view]').classList.add('active');
    });
  });
}

/**
 * Open modal to book a parking spot
 * @param {Object} spot - The parking spot to book
 */
function openBookSpotModal(spot) {
  const modal = new bootstrap.Modal(document.getElementById('bookSpotModal'));
  
  // Set spot details in modal
  document.getElementById('spotNumber').value = spot.spotNumber;
  
  // Set current time as default entry time
  const now = new Date();
  const formattedDateTime = now.toISOString().slice(0, 16);
  document.getElementById('entryTime').value = formattedDateTime;
  
  // Store spot ID in modal for reference
  document.getElementById('bookSpotModal').dataset.spotId = spot.id;
  
  modal.show();
}

/**
 * Open modal to release a parking spot
 * @param {Object} spot - The parking spot to release
 */
function openReleaseSpotModal(spot) {
  const modal = new bootstrap.Modal(document.getElementById('releaseSpotModal'));
  
  // Set spot details in modal
  document.getElementById('releaseSpotNumber').textContent = spot.spotNumber;
  
  if (spot.vehicle) {
    document.getElementById('releaseVehicleNumber').textContent = spot.vehicle.vehicleNumber;
    document.getElementById('releaseVehicleType').textContent = spot.vehicle.vehicleType.charAt(0).toUpperCase() + spot.vehicle.vehicleType.slice(1);
    document.getElementById('releaseEntryTime').textContent = formatDate(spot.vehicle.entryTime);
    document.getElementById('releaseDriverName').textContent = spot.vehicle.driverName || 'Not provided';
    
    // Calculate duration
    const entryTime = new Date(spot.vehicle.entryTime);
    const currentTime = new Date();
    const duration = calculateDuration(entryTime, currentTime);
    document.getElementById('releaseDuration').textContent = duration;
    
    // Set current time as default exit time
    const formattedDateTime = currentTime.toISOString().slice(0, 16);
    document.getElementById('exitTime').value = formattedDateTime;
  }
  
  // Store spot ID in modal for reference
  document.getElementById('releaseSpotModal').dataset.spotId = spot.id;
  
  modal.show();
}

/**
 * Handle booking a parking spot
 */
function handleBookSpot() {
  const modal = document.getElementById('bookSpotModal');
  const spotId = parseInt(modal.dataset.spotId);
  
  // Get form values
  const vehicleNumber = document.getElementById('vehicleNumber').value;
  const vehicleType = document.getElementById('vehicleType').value;
  const driverName = document.getElementById('driverName').value;
  const contactNumber = document.getElementById('contactNumber').value;
  const entryTime = document.getElementById('entryTime').value;
  
  // Validate form
  if (!vehicleNumber || !vehicleType) {
    alert('Please enter vehicle number and type');
    return;
  }
  
  // Create booking details
  const bookingDetails = {
    vehicleNumber,
    vehicleType,
    driverName,
    contactNumber,
    entryTime: entryTime ? new Date(entryTime).toISOString() : new Date().toISOString()
  };
  
  // Book the spot
  const updatedData = bookParkingSpot(parkingData, spotId, bookingDetails);
  
  if (updatedData) {
    // Update global state
    parkingData = updatedData;
    
    // Hide modal
    bootstrap.Modal.getInstance(modal).hide();
    
    // Reset form
    document.getElementById('bookSpotForm').reset();
    
    // Show success message
    showNotification(`Spot ${document.getElementById('spotNumber').value} booked successfully`, 'success');
    
    // Refresh dashboard
    renderDashboard();
  } else {
    alert('Failed to book spot. Please try again.');
  }
}

/**
 * Handle releasing a parking spot
 */
function handleReleaseSpot() {
  const modal = document.getElementById('releaseSpotModal');
  const spotId = parseInt(modal.dataset.spotId);
  
  // Get form values
  const exitTime = document.getElementById('exitTime').value;
  const paymentMethod = document.getElementById('paymentMethod').value;
  const remarks = document.getElementById('remarks').value;
  
  // Create release details
  const releaseDetails = {
    exitTime: exitTime ? new Date(exitTime).toISOString() : new Date().toISOString(),
    paymentMethod,
    remarks
  };
  
  // Release the spot
  const updatedData = releaseParkingSpot(parkingData, spotId, releaseDetails);
  
  if (updatedData) {
    // Update global state
    parkingData = updatedData;
    
    // Hide modal
    bootstrap.Modal.getInstance(modal).hide();
    
    // Reset form
    document.getElementById('releaseSpotForm').reset();
    
    // Show success message
    showNotification(`Spot ${document.getElementById('releaseSpotNumber').textContent} released successfully`, 'success');
    
    // Refresh dashboard
    renderDashboard();
  } else {
    alert('Failed to release spot. Please try again.');
  }
}

/**
 * Handle search functionality
 */
function handleSearchSpot() {
  const searchTerm = document.getElementById('searchSpot').value.toLowerCase();
  
  // Filter spots based on search term
  document.querySelectorAll('.parking-spot').forEach(spot => {
    const spotNumber = spot.querySelector('.spot-number').textContent.toLowerCase();
    const vehicleInfo = spot.querySelector('.vehicle-info')?.textContent.toLowerCase() || '';
    
    if (spotNumber.includes(searchTerm) || vehicleInfo.includes(searchTerm)) {
      spot.style.display = '';
      spot.classList.add('highlight-animation');
      setTimeout(() => {
        spot.classList.remove('highlight-animation');
      }, 2000);
    } else {
      spot.style.display = 'none';
    }
  });
}

/**
 * Handle view change (grid/list)
 * @param {string} viewType - Type of view ('grid' or 'list')
 */
function handleViewChange(viewType) {
  const layoutContainer = document.getElementById('parkingLayout');
  
  if (viewType === 'grid') {
    layoutContainer.style.display = 'grid';
    layoutContainer.style.gridTemplateColumns = 'repeat(auto-fill, minmax(120px, 1fr))';
  } else {
    layoutContainer.style.display = 'flex';
    layoutContainer.style.flexDirection = 'column';
    layoutContainer.style.gap = '10px';
    
    // Make list items more horizontal
    document.querySelectorAll('.parking-spot').forEach(spot => {
      spot.style.display = 'flex';
      spot.style.flexDirection = 'row';
      spot.style.justifyContent = 'space-between';
      spot.style.alignItems = 'center';
      spot.style.padding = '10px 15px';
      spot.style.height = 'auto';
      
      // Reposition elements within list view
      const icon = spot.querySelector('i');
      const number = spot.querySelector('.spot-number');
      const status = spot.querySelector('.spot-status');
      const vehicleInfo = spot.querySelector('.vehicle-info');
      
      if (icon && number && status) {
        // Create a grouping div for icon and number
        const infoGroup = document.createElement('div');
        infoGroup.className = 'd-flex align-items-center';
        infoGroup.append(icon, number);
        
        // Replace the individual elements with the group
        icon.parentNode.insertBefore(infoGroup, icon);
        icon.remove();
        number.remove();
      }
    });
  }
}

/**
 * Show notification message
 * @param {string} message - Message to display
 * @param {string} type - Type of notification (success, error, warning)
 */
function showNotification(message, type = 'info') {
  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.innerHTML = `
    <div class="notification-content">
      <i class="bi ${type === 'success' ? 'bi-check-circle' : type === 'error' ? 'bi-exclamation-circle' : 'bi-info-circle'}"></i>
      <span>${message}</span>
    </div>
  `;
  
  // Add to document
  document.body.appendChild(notification);
  
  // Animate in
  setTimeout(() => {
    notification.classList.add('show');
  }, 10);
  
  // Remove after delay
  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => {
      notification.remove();
    }, 500);
  }, 3000);
}

// Add CSS for notifications
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
  .notification {
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 15px 20px;
    border-radius: 4px;
    background: white;
    box-shadow: 0 3px 10px rgba(0,0,0,0.15);
    z-index: 1050;
    transform: translateX(120%);
    transition: transform 0.3s ease;
  }
  
  .notification.show {
    transform: translateX(0);
  }
  
  .notification-content {
    display: flex;
    align-items: center;
  }
  
  .notification-content i {
    margin-right: 10px;
    font-size: 1.2rem;
  }
  
  .notification.success {
    border-left: 4px solid var(--success-color);
  }
  
  .notification.success i {
    color: var(--success-color);
  }
  
  .notification.error {
    border-left: 4px solid var(--danger-color);
  }
  
  .notification.error i {
    color: var(--danger-color);
  }
  
  .notification.info {
    border-left: 4px solid var(--info-color);
  }
  
  .notification.info i {
    color: var(--info-color);
  }
  
  @keyframes highlight {
    0% { transform: scale(1); box-shadow: 0 0 0 rgba(13, 110, 253, 0); }
    50% { transform: scale(1.03); box-shadow: 0 0 15px rgba(13, 110, 253, 0.5); }
    100% { transform: scale(1); box-shadow: 0 0 0 rgba(13, 110, 253, 0); }
  }
  
  .highlight-animation {
    animation: highlight 1.5s ease;
  }
`;
document.head.appendChild(notificationStyle);