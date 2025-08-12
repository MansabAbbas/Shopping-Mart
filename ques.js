// Cart Data Structure
let cart = [];

// Get elements
const cartItemsList = document.getElementById("cart-items");
const totalPriceElem = document.getElementById("total-price");
const clearCartBtn = document.getElementById("clear-cart");

// Function to update cart display and total price
function updateCart() {
    // Clear current cart items
    cartItemsList.innerHTML = '';

    // Add each item to the cart
    cart.forEach(item => {
        const li = document.createElement("li");
        li.innerHTML = `${item.name} - $${item.price} <button class="remove-item" data-id="${item.id}">Remove</button>`;
        cartItemsList.appendChild(li);
    });

    // Update total price
    const total = cart.reduce((sum, item) => sum + parseFloat(item.price), 0);
    totalPriceElem.textContent = total.toFixed(2);
}

// Event listener to add items to cart
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', (event) => {
        const productId = event.target.getAttribute('data-id');
        const productName = event.target.getAttribute('data-name');
        const productPrice = event.target.getAttribute('data-price');

        // Add product to cart
        cart.push({ id: productId, name: productName, price: productPrice });
        updateCart();
    });
});

// Event listener to remove items from cart
cartItemsList.addEventListener('click', (event) => {
    if (event.target.classList.contains('remove-item')) {
        const productId = event.target.getAttribute('data-id');
        cart = cart.filter(item => item.id !== productId);
        updateCart();
    }
});

// Event listener to clear cart
clearCartBtn.addEventListener('click', () => {
    cart = [];
    updateCart();
});

// Initial update
updateCart();
