/**
 * ParkSmart - Parking Management System
 * Parking Data Management
 */

// Parking lot configuration
const parkingConfig = {
  totalSpots: 50,
  levels: 1,
  spotsPerLevel: 50,
  sections: ['A', 'B', 'C', 'D', 'E'],
  spotsPerSection: 10,
  vehicleTypes: ['car', 'bike', 'truck']
};

/**
 * Initialize parking data
 * @returns {Array} Array of parking spot objects
 */
function initializeParkingData() {
  // Check if data exists in localStorage
  const storedData = localStorage.getItem('parkingData');
  if (storedData) {
    return JSON.parse(storedData);
  }
  
  // Create new parking data if none exists
  const parkingSpots = [];
  
  for (let i = 1; i <= parkingConfig.totalSpots; i++) {
    const section = parkingConfig.sections[Math.floor((i - 1) / parkingConfig.spotsPerSection)];
    const spotNumber = `${section}${i % parkingConfig.spotsPerSection || parkingConfig.spotsPerSection}`;
    
    // Generate some occupied spots for demo purposes
    const isOccupied = Math.random() < 0.4; // 40% chance of being occupied
    
    let spot = {
      id: i,
      spotNumber: spotNumber,
      status: isOccupied ? 'occupied' : 'available',
      level: 1,
      section: section,
      type: 'standard',
      lastUpdated: new Date().toISOString()
    };
    
    // Add vehicle details for occupied spots
    if (isOccupied) {
      const entryTime = new Date();
      entryTime.setHours(entryTime.getHours() - Math.floor(Math.random() * 5));
      
      spot.vehicle = {
        vehicleNumber: generateRandomVehicleNumber(),
        vehicleType: parkingConfig.vehicleTypes[Math.floor(Math.random() * parkingConfig.vehicleTypes.length)],
        entryTime: entryTime.toISOString(),
        driverName: '',
        contactNumber: ''
      };
    }
    
    // Add a few reserved and maintenance spots
    if (!isOccupied && Math.random() < 0.1) {
      spot.status = Math.random() < 0.5 ? 'reserved' : 'maintenance';
    }
    
    parkingSpots.push(spot);
  }
  
  // Save to localStorage
  localStorage.setItem('parkingData', JSON.stringify(parkingSpots));
  
  return parkingSpots;
}

/**
 * Save parking data to localStorage
 * @param {Array} parkingData - Array of parking spot objects
 */
function saveParkingData(parkingData) {
  localStorage.setItem('parkingData', JSON.stringify(parkingData));
}

/**
 * Get parking statistics
 * @param {Array} parkingData - Array of parking spot objects
 * @returns {Object} Object containing parking statistics
 */
function getParkingStatistics(parkingData) {
  const total = parkingData.length;
  const available = parkingData.filter(spot => spot.status === 'available').length;
  const occupied = parkingData.filter(spot => spot.status === 'occupied').length;
  const reserved = parkingData.filter(spot => spot.status === 'reserved').length;
  const maintenance = parkingData.filter(spot => spot.status === 'maintenance').length;
  const occupancyRate = Math.round((occupied / total) * 100);
  
  return {
    total,
    available,
    occupied,
    reserved,
    maintenance,
    occupancyRate
  };
}

/**
 * Book a parking spot
 * @param {Object} parkingData - Array of parking spot objects
 * @param {number} spotId - ID of the spot to book
 * @param {Object} bookingDetails - Details of the booking
 * @returns {Object} Updated parking data
 */
function bookParkingSpot(parkingData, spotId, bookingDetails) {
  const updatedData = [...parkingData];
  const spotIndex = updatedData.findIndex(spot => spot.id === spotId);
  
  if (spotIndex === -1 || updatedData[spotIndex].status !== 'available') {
    console.error('Spot not available or not found');
    return null;
  }
  
  // Update spot status
  updatedData[spotIndex] = {
    ...updatedData[spotIndex],
    status: 'occupied',
    lastUpdated: new Date().toISOString(),
    vehicle: {
      vehicleNumber: bookingDetails.vehicleNumber,
      vehicleType: bookingDetails.vehicleType,
      entryTime: bookingDetails.entryTime || new Date().toISOString(),
      driverName: bookingDetails.driverName || '',
      contactNumber: bookingDetails.contactNumber || ''
    }
  };
  
  // Save updated data
  saveParkingData(updatedData);
  
  return updatedData;
}

/**
 * Release a parking spot
 * @param {Object} parkingData - Array of parking spot objects
 * @param {number} spotId - ID of the spot to release
 * @param {Object} releaseDetails - Details of the release
 * @returns {Object} Updated parking data
 */
function releaseParkingSpot(parkingData, spotId, releaseDetails = {}) {
  const updatedData = [...parkingData];
  const spotIndex = updatedData.findIndex(spot => spot.id === spotId);
  
  if (spotIndex === -1 || updatedData[spotIndex].status !== 'occupied') {
    console.error('Spot not occupied or not found');
    return null;
  }
  
  // Store exit record
  const exitRecord = {
    spotNumber: updatedData[spotIndex].spotNumber,
    vehicle: updatedData[spotIndex].vehicle,
    exitTime: releaseDetails.exitTime || new Date().toISOString(),
    paymentMethod: releaseDetails.paymentMethod || 'cash',
    remarks: releaseDetails.remarks || '',
    duration: calculateDuration(
      new Date(updatedData[spotIndex].vehicle.entryTime),
      new Date(releaseDetails.exitTime || new Date().toISOString())
    )
  };
  
  // Save exit record to history
  saveExitRecord(exitRecord);
  
  // Update spot status
  updatedData[spotIndex] = {
    ...updatedData[spotIndex],
    status: 'available',
    lastUpdated: new Date().toISOString(),
    vehicle: null
  };
  
  // Save updated data
  saveParkingData(updatedData);
  
  return updatedData;
}

/**
 * Save exit record to history
 * @param {Object} exitRecord - Record of the vehicle exit
 */
function saveExitRecord(exitRecord) {
  // Get existing history or initialize new array
  const history = JSON.parse(localStorage.getItem('parkingHistory') || '[]');
  
  // Add new record
  history.push({
    ...exitRecord,
    id: Date.now(),
    timestamp: new Date().toISOString()
  });
  
  // Save back to localStorage
  localStorage.setItem('parkingHistory', JSON.stringify(history));
}

/**
 * Calculate duration between two dates
 * @param {Date} startDate - Start date
 * @param {Date} endDate - End date
 * @returns {string} Formatted duration string
 */
function calculateDuration(startDate, endDate) {
  const diffMs = endDate - startDate;
  const diffHrs = Math.floor(diffMs / (1000 * 60 * 60));
  const diffMins = Math.round((diffMs % (1000 * 60 * 60)) / (1000 * 60));
  
  return `${diffHrs} hr ${diffMins} min`;
}

/**
 * Generate a random vehicle number for demo
 * @returns {string} Random vehicle number
 */
function generateRandomVehicleNumber() {
  const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const getRandomLetter = () => letters.charAt(Math.floor(Math.random() * letters.length));
  const getRandomDigit = () => Math.floor(Math.random() * 10);
  
  // Format: XX 00 XX 0000
  return `${getRandomLetter()}${getRandomLetter()} ${getRandomDigit()}${getRandomDigit()} ${getRandomLetter()}${getRandomLetter()} ${getRandomDigit()}${getRandomDigit()}${getRandomDigit()}${getRandomDigit()}`;
}

/**
 * Format date for display
 * @param {string} dateString - ISO date string
 * @returns {string} Formatted date string
 */
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}