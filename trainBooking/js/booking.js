// RailConnect - Booking Page JavaScript

document.addEventListener('DOMContentLoaded', () => {
  populateTrainInfo();
  setupPassengerCount();
  setupSummaryCalculation();
  setupContactToggle();
  setupBookingContinueButton();
});

// Populate train information from URL parameters
function populateTrainInfo() {
  const urlParams = new URLSearchParams(window.location.search);
  const trainNumber = urlParams.get('train');
  const fromStation = urlParams.get('from');
  const toStation = urlParams.get('to');
  const journeyDate = urlParams.get('date');
  const departureTime = urlParams.get('time');
  
  // Update train name
  const trainNameElement = document.getElementById('train-name');
  if (trainNameElement && trainNumber) {
    // Extract train name from number (e.g., NE-207 -> Northeast Express)
    let trainName = "Train";
    
    if (trainNumber.startsWith('NE')) {
      trainName = "Northeast Express";
    } else if (trainNumber.startsWith('CL')) {
      trainName = "Capital Limited";
    } else if (trainNumber.startsWith('RC')) {
      trainName = "Regional Connector";
    }
    
    trainNameElement.textContent = `${trainName} #${trainNumber}`;
  }
  
  // Update train route
  const trainRouteElement = document.getElementById('train-route');
  if (trainRouteElement && fromStation && toStation) {
    trainRouteElement.textContent = `${fromStation} to ${toStation}`;
  }
  
  // Update journey date
  const journeyDateElement = document.getElementById('journey-date');
  if (journeyDateElement && journeyDate) {
    // Format date nicely
    const date = new Date(journeyDate);
    const options = { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' };
    journeyDateElement.textContent = date.toLocaleDateString('en-US', options);
  }
  
  // Update departure time
  const journeyTimeElement = document.getElementById('journey-time');
  if (journeyTimeElement && departureTime) {
    journeyTimeElement.textContent = `Departure: ${departureTime}`;
  }
  
  // Also update the booking summary
  updateBookingSummary(fromStation, toStation, journeyDate, trainNumber, departureTime);
}

// Update booking summary section
function updateBookingSummary(fromStation, toStation, journeyDate, trainNumber, departureTime) {
  const summaryItems = document.querySelectorAll('.summary-item');
  
  if (summaryItems.length > 0) {
    // Train name and class
    if (summaryItems[0]) {
      const itemName = summaryItems[0].querySelector('.item-name');
      if (itemName && trainNumber) {
        // Extract train name from number
        let trainName = "Train";
        
        if (trainNumber.startsWith('NE')) {
          trainName = "Northeast Express";
        } else if (trainNumber.startsWith('CL')) {
          trainName = "Capital Limited";
        } else if (trainNumber.startsWith('RC')) {
          trainName = "Regional Connector";
        }
        
        itemName.textContent = `${trainName} #${trainNumber}`;
      }
    }
    
    // Route and date
    if (summaryItems[1]) {
      const itemName = summaryItems[1].querySelector('.item-name');
      const itemValue = summaryItems[1].querySelector('.item-value');
      
      if (itemName && fromStation && toStation) {
        itemName.textContent = `${fromStation} to ${toStation}`;
      }
      
      if (itemValue && journeyDate) {
        // Format date nicely
        const date = new Date(journeyDate);
        const options = { month: 'short', day: 'numeric', year: 'numeric' };
        itemValue.textContent = date.toLocaleDateString('en-US', options);
      }
    }
    
    // Departure time
    if (summaryItems[2] && departureTime) {
      const itemValue = summaryItems[2].querySelector('.item-value');
      if (itemValue) {
        itemValue.textContent = departureTime;
      }
    }
    
    // Arrival time (calculated based on departure)
    if (summaryItems[3] && departureTime) {
      const itemValue = summaryItems[3].querySelector('.item-value');
      if (itemValue) {
        // Calculate arrival time (departure + 3h 45m for demo)
        const [time, period] = departureTime.split(' ');
        const [hours, minutes] = time.split(':');
        
        let arrivalHours = parseInt(hours);
        let arrivalMinutes = parseInt(minutes) + 45;
        let arrivalPeriod = period;
        
        // Handle minute overflow
        if (arrivalMinutes >= 60) {
          arrivalHours += 1;
          arrivalMinutes -= 60;
        }
        
        // Handle hour overflow and AM/PM change
        arrivalHours += 3; // Add 3 hours
        if (arrivalHours > 12) {
          arrivalHours -= 12;
          // Toggle AM/PM
          arrivalPeriod = arrivalPeriod === 'AM' ? 'PM' : 'AM';
        }
        
        // Format the arrival time
        const arrivalTime = `${arrivalHours}:${arrivalMinutes.toString().padStart(2, '0')} ${arrivalPeriod}`;
        itemValue.textContent = arrivalTime;
      }
    }
  }
}

// Setup passenger count selection and form generation
function setupPassengerCount() {
  const passengerCountSelect = document.getElementById('passengerCountSelect');
  const passengerForms = document.getElementById('passenger-forms');
  
  if (passengerCountSelect && passengerForms) {
    passengerCountSelect.addEventListener('change', () => {
      const count = parseInt(passengerCountSelect.value);
      
      // Update summary passenger count
      const summaryPassengerCount = document.getElementById('summary-passenger-count');
      if (summaryPassengerCount) {
        summaryPassengerCount.textContent = count;
      }
      
      // Generate passenger forms
      generatePassengerForms(count);
      
      // Update pricing
      updatePricing(count);
    });
  }
}

// Generate passenger forms based on count
function generatePassengerForms(count) {
  const passengerForms = document.getElementById('passenger-forms');
  
  if (passengerForms) {
    // Keep the first passenger form (primary)
    const firstPassengerForm = document.getElementById('passenger-1');
    
    // Remove all other passenger forms
    const additionalForms = passengerForms.querySelectorAll('.passenger-form:not(#passenger-1)');
    additionalForms.forEach(form => form.remove());
    
    // Add additional passenger forms as needed
    for (let i = 2; i <= count; i++) {
      const newForm = createPassengerForm(i);
      passengerForms.appendChild(newForm);
    }
    
    // Add animation to new forms
    animateNewForms();
  }
}

// Create a passenger form for a specific index
function createPassengerForm(index) {
  const formContainer = document.createElement('div');
  formContainer.className = 'passenger-form new-form';
  formContainer.id = `passenger-${index}`;
  
  formContainer.innerHTML = `
    <div class="passenger-header d-flex justify-content-between align-items-center">
      <h5>Passenger ${index}</h5>
      <button type="button" class="btn btn-sm btn-outline-secondary copy-from-primary">
        <i class="bi bi-clipboard me-1"></i> Copy from Primary
      </button>
    </div>
    
    <div class="row g-3">
      <div class="col-md-6">
        <label for="firstName${index}" class="form-label">First Name</label>
        <input type="text" class="form-control" id="firstName${index}" required>
      </div>
      <div class="col-md-6">
        <label for="lastName${index}" class="form-label">Last Name</label>
        <input type="text" class="form-control" id="lastName${index}" required>
      </div>
      <div class="col-md-6">
        <label for="gender${index}" class="form-label">Gender</label>
        <select class="form-select" id="gender${index}" required>
          <option value="" selected disabled>Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
      </div>
      <div class="col-md-6">
        <label for="age${index}" class="form-label">Age</label>
        <input type="number" class="form-control" id="age${index}" min="1" max="120" required>
      </div>
      <div class="col-12">
        <div class="form-check">
          <input class="form-check-input" type="checkbox" id="specialAssistance${index}">
          <label class="form-check-label" for="specialAssistance${index}">
            Request special assistance
          </label>
        </div>
      </div>
    </div>
  `;
  
  // Add "Copy from Primary" functionality
  setTimeout(() => {
    const copyButton = formContainer.querySelector('.copy-from-primary');
    if (copyButton) {
      copyButton.addEventListener('click', () => {
        copyFromPrimary(index);
      });
    }
  }, 0);
  
  return formContainer;
}

// Animate new forms being added
function animateNewForms() {
  const newForms = document.querySelectorAll('.new-form');
  
  newForms.forEach((form, index) => {
    // Set initial state
    form.style.opacity = '0';
    form.style.transform = 'translateY(20px)';
    form.style.transition = 'all 0.3s ease';
    
    // Animate with delay based on index
    setTimeout(() => {
      form.style.opacity = '1';
      form.style.transform = 'translateY(0)';
      
      // Remove new-form class after animation
      setTimeout(() => {
        form.classList.remove('new-form');
      }, 300);
    }, 100 * index);
  });
}

// Copy data from primary passenger to another passenger
function copyFromPrimary(targetIndex) {
  // Get primary passenger data
  const firstName = document.getElementById('firstName1').value;
  const lastName = document.getElementById('lastName1').value;
  const gender = document.getElementById('gender1').value;
  const age = document.getElementById('age1').value;
  
  // Set data for target passenger
  document.getElementById(`firstName${targetIndex}`).value = firstName;
  document.getElementById(`lastName${targetIndex}`).value = lastName;
  document.getElementById(`gender${targetIndex}`).value = gender;
  document.getElementById(`age${targetIndex}`).value = age;
  
  // Show success message
  showToast('Passenger information copied', 'success');
}

// Update pricing calculations
function updatePricing(passengerCount) {
  // Base ticket price
  const basePrice = 79;
  
  // Update ticket price
  const totalTicketPrice = document.getElementById('total-ticket-price');
  const priceMultiplier = document.getElementById('price-multiplier');
  
  if (totalTicketPrice && priceMultiplier) {
    priceMultiplier.textContent = passengerCount;
    const ticketTotal = basePrice * passengerCount;
    totalTicketPrice.textContent = `$${ticketTotal.toFixed(2)}`;
    
    // Update tax
    const taxAmount = document.getElementById('tax-amount');
    if (taxAmount) {
      const tax = ticketTotal * 0.1; // 10% tax for demo
      taxAmount.textContent = `$${tax.toFixed(2)}`;
      
      // Update grand total
      const grandTotal = document.getElementById('grand-total');
      if (grandTotal) {
        const bookingFee = 5; // Fixed booking fee
        const total = ticketTotal + tax + bookingFee;
        grandTotal.textContent = `$${total.toFixed(2)}`;
      }
    }
  }
}

// Setup pricing calculation
function setupSummaryCalculation() {
  // Initial calculation for 1 passenger
  updatePricing(1);
}

// Toggle contact information based on checkbox
function setupContactToggle() {
  const usePrimaryCheckbox = document.getElementById('usePrimaryPassenger');
  const alternateContact = document.getElementById('alternate-contact');
  
  if (usePrimaryCheckbox && alternateContact) {
    usePrimaryCheckbox.addEventListener('change', () => {
      if (usePrimaryCheckbox.checked) {
        alternateContact.classList.add('d-none');
      } else {
        alternateContact.classList.remove('d-none');
      }
    });
  }
}

// Setup Continue button
function setupBookingContinueButton() {
  const continueButton = document.getElementById('continueButton');
  
  if (continueButton) {
    continueButton.addEventListener('click', () => {
      // For demo, validate first passenger form
      const firstName = document.getElementById('firstName1').value;
      const lastName = document.getElementById('lastName1').value;
      const gender = document.getElementById('gender1').value;
      const age = document.getElementById('age1').value;
      const email = document.getElementById('email1').value;
      const phone = document.getElementById('phone1').value;
      
      if (!firstName || !lastName || !gender || !age || !email || !phone) {
        showToast('Please fill in all required fields for the primary passenger', 'error');
        return;
      }
      
      // Show processing animation
      continueButton.disabled = true;
      continueButton.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> Processing...';
      
      // Simulate processing delay
      setTimeout(() => {
        // Advance to next step (for demo, we'll just show a message)
        showToast('Proceeding to seat selection...', 'success');
        
        // Go to next step
        navigateToNextStep();
      }, 1500);
    });
  }
}

// Navigate to next step in booking process
function navigateToNextStep() {
  // For demo, we'll just update the step indicators
  const steps = document.querySelectorAll('.booking-steps .step');
  
  if (steps.length > 1) {
    steps[0].classList.remove('active');
    steps[1].classList.add('active');
    
    // Show a demo modal for seat selection
    showSeatSelectionDemo();
  }
}

// Show seat selection demo modal
function showSeatSelectionDemo() {
  // Create modal element
  const modalHTML = `
    <div class="modal fade" id="seatSelectionModal" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Select Your Seats</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <p class="text-center text-muted mb-4">This is a demo of the seat selection interface. In a full application, you would be able to select specific seats for each passenger.</p>
            <div class="text-center">
              <img src="https://images.pexels.com/photos/7014337/pexels-photo-7014337.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" class="img-fluid rounded mb-3" alt="Train Seats" style="max-height: 300px; object-fit: cover;">
            </div>
            <div class="d-flex justify-content-center my-3">
              <div class="mx-2 d-flex align-items-center">
                <div class="seat-demo available"></div>
                <span class="ms-2">Available</span>
              </div>
              <div class="mx-2 d-flex align-items-center">
                <div class="seat-demo selected"></div>
                <span class="ms-2">Selected</span>
              </div>
              <div class="mx-2 d-flex align-items-center">
                <div class="seat-demo occupied"></div>
                <span class="ms-2">Occupied</span>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">Close Demo</button>
            <button type="button" class="btn btn-primary">Continue to Payment</button>
          </div>
        </div>
      </div>
    </div>
  `;
  
  // Add modal to the document
  document.body.insertAdjacentHTML('beforeend', modalHTML);
  
  // Add styles for the seat demo
  const seatStyles = document.createElement('style');
  seatStyles.textContent = `
    .seat-demo {
      width: 24px;
      height: 24px;
      border-radius: 4px;
      border: 1px solid #ccc;
    }
    
    .seat-demo.available {
      background-color: #fff;
    }
    
    .seat-demo.selected {
      background-color: var(--primary);
      border-color: var(--primary-dark);
    }
    
    .seat-demo.occupied {
      background-color: var(--neutral-400);
      border-color: var(--neutral-500);
    }
  `;
  
  document.head.appendChild(seatStyles);
  
  // Show the modal
  const modal = new bootstrap.Modal(document.getElementById('seatSelectionModal'));
  modal.show();
  
  // Add event listener to "Continue to Payment" button
  const continueButton = document.querySelector('#seatSelectionModal .btn-primary');
  if (continueButton) {
    continueButton.addEventListener('click', () => {
      modal.hide();
      
      // Update steps
      const steps = document.querySelectorAll('.booking-steps .step');
      if (steps.length > 2) {
        steps[1].classList.remove('active');
        steps[2].classList.add('active');
      }
      
      // Show payment demo
      setTimeout(() => {
        showPaymentDemo();
      }, 500);
    });
  }
}

// Show payment demo
function showPaymentDemo() {
  // Create modal element
  const modalHTML = `
    <div class="modal fade" id="paymentModal" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Payment Information</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <p class="text-muted mb-3">This is a demo of the payment interface.</p>
            
            <div class="payment-methods mb-3">
              <div class="form-check form-check-inline">
                <input class="form-check-input" type="radio" name="paymentMethod" id="paymentCard" checked>
                <label class="form-check-label" for="paymentCard">Credit Card</label>
              </div>
              <div class="form-check form-check-inline">
                <input class="form-check-input" type="radio" name="paymentMethod" id="paymentPaypal">
                <label class="form-check-label" for="paymentPaypal">PayPal</label>
              </div>
              <div class="form-check form-check-inline">
                <input class="form-check-input" type="radio" name="paymentMethod" id="paymentApplePay">
                <label class="form-check-label" for="paymentApplePay">Apple Pay</label>
              </div>
            </div>
            
            <div class="card-payment-form">
              <div class="mb-3">
                <label for="cardNumber" class="form-label">Card Number</label>
                <input type="text" class="form-control" id="cardNumber" placeholder="1234 5678 9012 3456">
              </div>
              
              <div class="row">
                <div class="col-md-6 mb-3">
                  <label for="expiryDate" class="form-label">Expiry Date</label>
                  <input type="text" class="form-control" id="expiryDate" placeholder="MM/YY">
                </div>
                <div class="col-md-6 mb-3">
                  <label for="cvv" class="form-label">CVV</label>
                  <input type="text" class="form-control" id="cvv" placeholder="123">
                </div>
              </div>
              
              <div class="mb-3">
                <label for="cardName" class="form-label">Name on Card</label>
                <input type="text" class="form-control" id="cardName">
              </div>
            </div>
            
            <div class="form-check mb-3">
              <input class="form-check-input" type="checkbox" id="savePaymentInfo">
              <label class="form-check-label" for="savePaymentInfo">
                Save payment information for future bookings
              </label>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">Cancel</button>
            <button type="button" class="btn btn-primary" id="completePayment">Complete Payment</button>
          </div>
        </div>
      </div>
    </div>
  `;
  
  // Add modal to the document
  document.body.insertAdjacentHTML('beforeend', modalHTML);
  
  // Show the modal
  const modal = new bootstrap.Modal(document.getElementById('paymentModal'));
  modal.show();
  
  // Add event listener to "Complete Payment" button
  const completeButton = document.getElementById('completePayment');
  if (completeButton) {
    completeButton.addEventListener('click', () => {
      // Show processing
      completeButton.disabled = true;
      completeButton.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> Processing...';
      
      // Simulate processing delay
      setTimeout(() => {
        modal.hide();
        
        // Update steps
        const steps = document.querySelectorAll('.booking-steps .step');
        if (steps.length > 3) {
          steps[2].classList.remove('active');
          steps[3].classList.add('active');
        }
        
        // Show confirmation
        setTimeout(() => {
          showBookingConfirmation();
        }, 500);
      }, 2000);
    });
  }
}

// Show booking confirmation
function showBookingConfirmation() {
  // Create modal element
  const bookingNumber = 'BK' + Math.floor(100000 + Math.random() * 900000);
  
  const modalHTML = `
    <div class="modal fade" id="confirmationModal" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-body text-center p-5">
            <div class="confirmation-icon mb-4">
              <i class="bi bi-check-circle-fill text-success" style="font-size: 4rem;"></i>
            </div>
            <h3 class="mb-3">Booking Confirmed!</h3>
            <p class="mb-1">Your booking has been confirmed and tickets have been sent to your email.</p>
            <p class="mb-4">Booking reference: <strong>${bookingNumber}</strong></p>
            <div class="d-grid gap-2">
              <button type="button" class="btn btn-primary" data-bs-dismiss="modal">View My Booking</button>
              <a href="index.html" class="btn btn-outline-primary">Return to Home</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  
  // Add modal to the document
  document.body.insertAdjacentHTML('beforeend', modalHTML);
  
  // Add animation styles
  const animationStyles = document.createElement('style');
  animationStyles.textContent = `
    @keyframes checkmark {
      0% {
        transform: scale(0);
        opacity: 0;
      }
      50% {
        transform: scale(1.2);
      }
      100% {
        transform: scale(1);
        opacity: 1;
      }
    }
    
    .confirmation-icon i {
      animation: checkmark 0.5s ease-in-out forwards;
    }
  `;
  
  document.head.appendChild(animationStyles);
  
  // Show the modal
  const modal = new bootstrap.Modal(document.getElementById('confirmationModal'));
  modal.show();
}

// Toast notification function
function showToast(message, type = 'info') {
  // Create toast element
  const toast = document.createElement('div');
  toast.className = `toast-notification toast-${type}`;
  toast.innerHTML = message;
  
  // Append to body
  document.body.appendChild(toast);
  
  // Show toast
  setTimeout(() => {
    toast.classList.add('show');
  }, 100);
  
  // Hide and remove toast after 3 seconds
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      document.body.removeChild(toast);
    }, 300);
  }, 3000);
}