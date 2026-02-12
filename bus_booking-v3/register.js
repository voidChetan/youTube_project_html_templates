document.addEventListener('DOMContentLoaded', function() {
    const registerForm = document.getElementById('registerForm');
    const passwordInputs = registerForm.querySelectorAll('input[type="password"]');

    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const password = passwordInputs[0].value;
        const confirmPassword = passwordInputs[1].value;

        if (password.length < 8) {
            alert('Password must be at least 8 characters long!');
            return;
        }

        if (password !== confirmPassword) {
            alert('Passwords do not match!');
            return;
        }

        const termsCheck = document.getElementById('termsCheck');
        if (!termsCheck.checked) {
            alert('Please accept the Terms & Conditions to proceed.');
            return;
        }

        const formData = {
            companyName: this.querySelector('input[placeholder="Enter company name"]').value,
            registrationNumber: this.querySelector('input[placeholder="Enter registration number"]').value,
            contactNumber: this.querySelector('input[placeholder="Enter contact number"]').value,
            email: this.querySelector('input[placeholder="Enter email address"]').value,
            address: this.querySelector('textarea[placeholder="Enter complete address"]').value,
            city: this.querySelector('input[placeholder="Enter city"]').value,
            state: this.querySelector('select').value,
            pinCode: this.querySelector('input[placeholder="Enter PIN code"]').value,
            ownerName: this.querySelectorAll('input[type="text"]')[5].value,
            designation: this.querySelector('input[placeholder="e.g., Owner, Manager"]').value,
            numberOfBuses: this.querySelector('input[placeholder="Enter number of buses"]').value,
            yearsInOperation: this.querySelector('input[placeholder="Enter years"]').value
        };

        console.log('Registration data:', formData);

        alert('Registration submitted successfully!\nOur team will review your application and contact you within 2-3 business days.');

        window.location.href = 'login.html';
    });

    const animatedElements = document.querySelectorAll('.animate-fade-in, .benefit-item');
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        setTimeout(() => {
            el.style.opacity = '1';
        }, index * 50);
    });

    const benefitItems = document.querySelectorAll('.benefit-item');
    benefitItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
    });
});
