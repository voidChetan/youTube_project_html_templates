document.addEventListener('DOMContentLoaded', function() {
    const searchForm = document.getElementById('searchForm');
    const travelDateInput = document.getElementById('travelDate');

    const today = new Date().toISOString().split('T')[0];
    travelDateInput.setAttribute('min', today);

    searchForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const fromLocation = document.getElementById('fromLocation').value;
        const toLocation = document.getElementById('toLocation').value;
        const travelDate = document.getElementById('travelDate').value;

        if (fromLocation === toLocation) {
            alert('Departure and destination cities cannot be the same!');
            return;
        }

        const searchParams = new URLSearchParams({
            from: fromLocation,
            to: toLocation,
            date: travelDate
        });

        window.location.href = `bus-results.html?${searchParams.toString()}`;
    });

    const animatedElements = document.querySelectorAll('.animate-fade-in, .animate-slide-up');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
            }
        });
    }, {
        threshold: 0.1
    });

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
});
