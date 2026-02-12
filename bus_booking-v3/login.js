document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const togglePasswordBtn = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('passwordInput');
    const userTypeBtns = document.querySelectorAll('.user-type-btn');

    let selectedUserType = 'customer';

    userTypeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            userTypeBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            selectedUserType = this.getAttribute('data-type');
        });
    });

    togglePasswordBtn.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type');
        if (type === 'password') {
            passwordInput.setAttribute('type', 'text');
            this.innerHTML = '<i class="bi bi-eye-slash"></i>';
        } else {
            passwordInput.setAttribute('type', 'password');
            this.innerHTML = '<i class="bi bi-eye"></i>';
        }
    });

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const email = this.querySelector('input[type="email"]').value;
        const password = passwordInput.value;
        const rememberMe = document.getElementById('rememberMe').checked;

        console.log('Login attempt:', {
            userType: selectedUserType,
            email: email,
            rememberMe: rememberMe
        });

        alert(`Login successful as ${selectedUserType}!\nEmail: ${email}`);

        window.location.href = 'index.html';
    });

    const animatedElements = document.querySelectorAll('.animate-fade-in');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        setTimeout(() => {
            el.style.opacity = '1';
        }, 100);
    });
});
