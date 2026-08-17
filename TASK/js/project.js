const categorySelect = document.getElementById('category_select');
const projectCards = document.querySelectorAll('.grid .box');

categorySelect.addEventListener('change', function() {
    const selectedValue = this.value;

    projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');

        if (selectedValue === 'all' || cardCategory === selectedValue) {
            card.style.display = 'block'; 
        } else {
            card.style.display = 'none';  
        }
    });
});
