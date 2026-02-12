document.addEventListener('DOMContentLoaded', function() {
    const selectedSeats = [];
    const maxSeats = 6;
    const pricePerSeat = 850;

    const seats = document.querySelectorAll('.seat.available');
    const selectedSeatsDisplay = document.getElementById('selectedSeatsDisplay');
    const seatCountDisplay = document.getElementById('seatCount');
    const totalAmountDisplay = document.getElementById('totalAmount');
    const proceedBtn = document.getElementById('proceedBtn');

    seats.forEach(seat => {
        seat.addEventListener('click', function() {
            const seatNumber = this.getAttribute('data-seat');

            if (this.classList.contains('selected')) {
                this.classList.remove('selected');
                this.classList.add('available');
                const index = selectedSeats.indexOf(seatNumber);
                if (index > -1) {
                    selectedSeats.splice(index, 1);
                }
            } else {
                if (selectedSeats.length >= maxSeats) {
                    alert(`You can select a maximum of ${maxSeats} seats per booking.`);
                    return;
                }

                this.classList.remove('available');
                this.classList.add('selected');
                selectedSeats.push(seatNumber);
            }

            updateBookingSummary();
        });
    });

    function updateBookingSummary() {
        if (selectedSeats.length > 0) {
            selectedSeatsDisplay.textContent = selectedSeats.join(', ');
            seatCountDisplay.textContent = selectedSeats.length;
            const totalAmount = selectedSeats.length * pricePerSeat;
            totalAmountDisplay.textContent = `₹${totalAmount.toLocaleString('en-IN')}`;
            proceedBtn.disabled = false;
        } else {
            selectedSeatsDisplay.textContent = 'None';
            seatCountDisplay.textContent = '0';
            totalAmountDisplay.textContent = '₹0';
            proceedBtn.disabled = true;
        }
    }

    proceedBtn.addEventListener('click', function() {
        if (selectedSeats.length > 0) {
            const passengerForm = document.getElementById('passengerForm');
            passengerForm.style.display = 'block';
            passengerForm.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

            alert(`Proceeding with seats: ${selectedSeats.join(', ')}\nTotal Amount: ₹${(selectedSeats.length * pricePerSeat).toLocaleString('en-IN')}`);
        }
    });

    const animatedElements = document.querySelectorAll('.animate-fade-in');
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        setTimeout(() => {
            el.style.opacity = '1';
        }, index * 100);
    });
});
