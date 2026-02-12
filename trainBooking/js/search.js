// RailConnect - Search Page JavaScript

document.addEventListener('DOMContentLoaded', () => {
  setupSearchForm();
  setupDateDefaults();
});

// Setup the search form functionality
function setupSearchForm() {
  const searchForm = document.getElementById('search-form');
  
  if (searchForm) {
    // Ensure form has required fields
    setupFormValidation(searchForm);
    
    // Add popular destinations autocomplete
    setupDestinationAutocomplete();
  }
}

// Set default date to tomorrow
function setupDateDefaults() {
  const journeyDateInput = document.getElementById('journeyDate');
  
  if (journeyDateInput) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    // Format date as YYYY-MM-DD
    const year = tomorrow.getFullYear();
    const month = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const day = String(tomorrow.getDate()).padStart(2, '0');
    
    journeyDateInput.value = `${year}-${month}-${day}`;
    
    // Set minimum date to today
    const today = new Date();
    const todayFormatted = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    journeyDateInput.setAttribute('min', todayFormatted);
    
    // Set maximum date to 3 months from now
    const maxDate = new Date();
    maxDate.setMonth(maxDate.getMonth() + 3);
    const maxDateFormatted = `${maxDate.getFullYear()}-${String(maxDate.getMonth() + 1).padStart(2, '0')}-${String(maxDate.getDate()).padStart(2, '0')}`;
    journeyDateInput.setAttribute('max', maxDateFormatted);
  }
}

// Setup basic form validation
function setupFormValidation(form) {
  form.addEventListener('submit', (e) => {
    // Check if from and to are different
    const fromStation = document.getElementById('fromStation').value;
    const toStation = document.getElementById('toStation').value;
    
    if (fromStation === toStation) {
      e.preventDefault();
      alert('Departure and arrival stations cannot be the same');
      return false;
    }
    
    // Ensure date is selected
    const journeyDate = document.getElementById('journeyDate').value;
    if (!journeyDate) {
      e.preventDefault();
      alert('Please select a date for your journey');
      return false;
    }
    
    // Validate date is not in the past
    const selectedDate = new Date(journeyDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
      e.preventDefault();
      alert('Cannot select a date in the past');
      return false;
    }
    
    return true;
  });
}

// Setup autocomplete for destination fields
function setupDestinationAutocomplete() {
  // Sample list of popular train stations
  const popularStations = [
    "New York Penn Station",
    "Washington Union Station",
    "Chicago Union Station",
    "Los Angeles Union Station",
    "Boston South Station",
    "Philadelphia 30th Street Station",
    "Seattle King Street Station",
    "Portland Union Station",
    "San Francisco Transbay Terminal",
    "Denver Union Station",
    "Dallas Union Station",
    "Miami Central Station",
    "Atlanta Peachtree Station",
    "Phoenix Valley Metro",
    "Baltimore Penn Station",
    "San Diego Santa Fe Depot"
  ];
  
  // Add datalist for autocomplete
  const fromDatalist = document.createElement('datalist');
  fromDatalist.id = 'stations-list';
  
  // Populate datalist with options
  popularStations.forEach(station => {
    const option = document.createElement('option');
    option.value = station;
    fromDatalist.appendChild(option);
  });
  
  // Add datalist to document
  document.body.appendChild(fromDatalist);
  
  // Connect inputs to datalist
  const fromInput = document.getElementById('fromStation');
  const toInput = document.getElementById('toStation');
  
  if (fromInput && toInput) {
    fromInput.setAttribute('list', 'stations-list');
    toInput.setAttribute('list', 'stations-list');
    
    // Add station swap functionality
    addStationSwapButton(fromInput, toInput);
  }
}

// Add a swap button between from/to fields
function addStationSwapButton(fromInput, toInput) {
  // Create the swap button
  const swapButton = document.createElement('button');
  swapButton.type = 'button';
  swapButton.className = 'btn btn-sm btn-outline-secondary station-swap';
  swapButton.innerHTML = '<i class="bi bi-arrow-left-right"></i>';
  swapButton.title = 'Swap stations';
  
  // Position the button between inputs
  const fromInputParent = fromInput.parentElement.parentElement;
  const toInputParent = toInput.parentElement.parentElement;
  
  // Add button after "From" field
  fromInputParent.appendChild(swapButton);
  
  // Style the button
  const swapButtonStyles = document.createElement('style');
  swapButtonStyles.textContent = `
    .station-swap {
      position: absolute;
      right: -20px;
      top: 50%;
      transform: translateY(-50%);
      z-index: 10;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: white;
      border: 1px solid var(--neutral-400);
      color: var(--primary);
      transition: all 0.3s ease;
    }
    
    .station-swap:hover {
      background-color: var(--primary);
      color: white;
      border-color: var(--primary);
    }
    
    /* Position parent container */
    #fromStation, #toStation {
      position: relative;
    }
    
    #fromStation {
      padding-right: 40px;
    }
    
    /* For proper positioning */
    .form-label + .input-group {
      position: relative;
    }
  `;
  
  document.head.appendChild(swapButtonStyles);
  
  // Add swap functionality
  swapButton.addEventListener('click', () => {
    const fromValue = fromInput.value;
    const toValue = toInput.value;
    
    // Swap values with animation
    fromInput.style.transition = 'all 0.3s ease';
    toInput.style.transition = 'all 0.3s ease';
    
    fromInput.style.opacity = '0';
    toInput.style.opacity = '0';
    
    setTimeout(() => {
      fromInput.value = toValue;
      toInput.value = fromValue;
      
      fromInput.style.opacity = '1';
      toInput.style.opacity = '1';
    }, 300);
    
    // Animate the swap button
    swapButton.style.transform = 'translateY(-50%) rotate(180deg)';
    setTimeout(() => {
      swapButton.style.transform = 'translateY(-50%) rotate(0)';
    }, 600);
  });
}