// Cart system
var cartCount = 0;
var cartItems = [];

function addToCart(productName) {
    cartCount++;
    cartItems.push(productName);
    document.getElementById('cart-count').textContent = cartCount;
    updateCartPopup();
    alert(productName + " added to cart!");
}

// Show / Hide cart
function toggleCart() {
    var cartPopup = document.getElementById('cart-popup');
    if(cartPopup.style.display === "block") {
        cartPopup.style.display = "none";
    } else {
        cartPopup.style.display = "block";
    }
}

// Close cart popup
function closeCart() {
    document.getElementById('cart-popup').style.display = "none";
}

// Update cart items in popup
function updateCartPopup() {
    var cartList = document.getElementById('cart-items');
    cartList.innerHTML = "";
    for(var i = 0; i < cartItems.length; i++) {
        var li = document.createElement('li');
        li.textContent = cartItems[i];
        cartList.appendChild(li);
    }
}

// Scroll to Products
function scrollToProducts() {
    window.location.href = "#products";
}

// Contact Form
function contactForm(event) {
    event.preventDefault();
    alert("Thank you for contacting us!");
    event.target.reset();
}