// This file contains the JavaScript code for the rental housing website.
// It handles interactivity, such as form submissions, dynamic content updates, and other client-side logic.

document.addEventListener('DOMContentLoaded', () => {
    const rentalForm = document.getElementById('rental-form');
    const rentalList = document.getElementById('rental-list');

    rentalForm.addEventListener('submit', (event) => {
        event.preventDefault();
        
        const formData = new FormData(rentalForm);
        const rentalItem = {
            title: formData.get('title'),
            location: formData.get('location'),
            price: formData.get('price'),
            description: formData.get('description')
        };

        addRentalToList(rentalItem);
        rentalForm.reset();
    });

    function addRentalToList(item) {
        const listItem = document.createElement('li');
        listItem.innerHTML = `
            <h3>${item.title}</h3>
            <p>Location: ${item.location}</p>
            <p>Price: $${item.price}</p>
            <p>${item.description}</p>
        `;
        rentalList.appendChild(listItem);
    }
});