document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const fromCity = urlParams.get('from') || 'Mumbai';
    const toCity = urlParams.get('to') || 'Pune';
    const date = urlParams.get('date') || new Date().toISOString().split('T')[0];

    document.getElementById('fromCity').textContent = fromCity;
    document.getElementById('toCity').textContent = toCity;

    const dateObj = new Date(date);
    const options = { day: 'numeric', month: 'short', year: 'numeric' };
    document.getElementById('journeyDate').textContent = dateObj.toLocaleDateString('en-IN', options);

    const sortSelect = document.getElementById('sortBy');
    sortSelect.addEventListener('change', function() {
        const sortValue = this.value;
        console.log('Sorting by:', sortValue);
    });

    const filterCheckboxes = document.querySelectorAll('.filters-card input[type="checkbox"]');
    filterCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            console.log('Filter changed:', this.id, this.checked);
        });
    });

    const animatedElements = document.querySelectorAll('.animate-fade-in');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
    });

    setTimeout(() => {
        animatedElements.forEach((el, index) => {
            setTimeout(() => {
                el.style.opacity = '1';
            }, index * 100);
        });
    }, 100);
});

function selectBus(busId) {
    const searchParams = new URLSearchParams(window.location.search);
    searchParams.set('busId', busId);
    window.location.href = `seat-selection.html?${searchParams.toString()}`;
}
