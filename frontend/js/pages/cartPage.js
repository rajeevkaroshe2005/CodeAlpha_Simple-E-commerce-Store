/**
 * ShopVerse E-Commerce Cart Page Script
 */

document.addEventListener('DOMContentLoaded', () => {
    renderCart();
});

/**
 * Loads cart from localStorage and renders it to the DOM
 */
function renderCart() {
    const cartContainer = document.getElementById('cart-items');
    const cartSummary = document.getElementById('cart-summary');
    if (!cartContainer) return;

    const cart = window.cartUtils?.getCart() || [];

    // If cart is empty
    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart-container fadeInUp">
                <span class="empty-cart-icon">🛒</span>
                <h2>Your Shopping Cart is Empty</h2>
                <p>Browse our products and find premium deals styled just for you!</p>
                <a href="products.html" class="btn btn-primary">🛍️ Start Shopping</a>
            </div>
        `;
        if (cartSummary) {
            cartSummary.style.display = 'none';
        }
        return;
    }

    // Render cart items list
    if (cartSummary) {
        cartSummary.style.display = 'block';
    }

    let itemsHTML = '<div class="cart-items-list">';
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        itemsHTML += `
            <div class="cart-item fadeInUp" data-id="${item.id}">
                <!-- Product Thumbnail -->
                <div class="cart-item__image">
                    <img src="${item.image}" alt="${escapeHTML(item.name)}">
                </div>

                <!-- Product Title and details -->
                <div class="cart-item__info">
                    <h3 class="cart-item__name"><a href="product.html?id=${item.id}">${escapeHTML(item.name)}</a></h3>
                    <span class="cart-item__unit-price">₹${item.price.toFixed(2)} each</span>
                </div>

                <!-- Quantity Adjuster -->
                <div class="cart-item__qty">
                    <button class="qty-btn dec-qty-btn" data-id="${item.id}">−</button>
                    <input type="number" class="qty-num" value="${item.quantity}" readonly>
                    <button class="qty-btn inc-qty-btn" data-id="${item.id}">+</button>
                </div>

                <!-- Line Total -->
                <div class="cart-item__total">
                    ₹${itemTotal.toFixed(2)}
                </div>

                <!-- Remove Button -->
                <button class="cart-item__remove" data-id="${item.id}" aria-label="Remove item">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="pointer-events: none;"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                </button>
            </div>
        `;
    });
    itemsHTML += '</div>';

    cartContainer.innerHTML = itemsHTML;

    // Render Cart Summary values
    renderSummary();

    // Attach Event Listeners to actions
    attachEventListeners();
}

/**
 * Calculates and updates values in the cart summary card
 */
function renderSummary() {
    const cartSummary = document.getElementById('cart-summary');
    if (!cartSummary) return;

    const subtotal = window.cartUtils?.getCartTotal() || 0;
    const shipping = subtotal > 999 || subtotal === 0 ? 0 : 99;
    const grandTotal = subtotal + shipping;

    cartSummary.innerHTML = `
        <div class="cart-summary-card fadeInUp" style="animation-delay: 0.1s">
            <h2 class="summary-title">Order Summary</h2>
            
            <div class="summary-row">
                <span>Subtotal</span>
                <span>₹${subtotal.toFixed(2)}</span>
            </div>
            
            <div class="summary-row">
                <span>Shipping</span>
                <span>${shipping === 0 ? '<span class="free-text">FREE</span>' : `₹${shipping.toFixed(2)}`}</span>
            </div>
            
            <div class="summary-divider"></div>
            
            <div class="summary-row grand-total-row">
                <span>Total</span>
                <span class="grand-total-amount">₹${grandTotal.toFixed(2)}</span>
            </div>
            
            <button class="btn btn-primary btn-lg checkout-btn" id="proceed-checkout-btn">
                Proceed to Secure Checkout 🔒
            </button>
            
            <p class="shipping-info-text">
                ${subtotal > 999 ? '🎉 Free shipping applied to this order!' : 'Add ₹999 or more for FREE shipping (current order: ₹' + subtotal.toFixed(2) + ')'}
            </p>
        </div>
    `;
}

/**
 * Attaches click event listeners for cart mutations
 */
function attachEventListeners() {
    // Quantity decrement
    document.querySelectorAll('.dec-qty-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.currentTarget.getAttribute('data-id');
            const cart = window.cartUtils?.getCart() || [];
            const item = cart.find(i => i.id === id);
            if (item && window.cartUtils) {
                window.cartUtils.updateQuantity(id, item.quantity - 1);
                renderCart();
            }
        });
    });

    // Quantity increment
    document.querySelectorAll('.inc-qty-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.currentTarget.getAttribute('data-id');
            const cart = window.cartUtils?.getCart() || [];
            const item = cart.find(i => i.id === id);
            if (item && window.cartUtils) {
                window.cartUtils.updateQuantity(id, item.quantity + 1);
                renderCart();
            }
        });
    });

    // Remove item
    document.querySelectorAll('.cart-item__remove').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.currentTarget.getAttribute('data-id');
            if (window.cartUtils) {
                window.cartUtils.removeFromCart(id);
                renderCart();
            }
        });
    });

    // Checkout redirect
    const checkoutBtn = document.getElementById('proceed-checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (!window.authUtils?.isLoggedIn()) {
                window.showToast?.('Please log in to proceed with checkout', 'error');
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 1500);
            } else {
                window.location.href = 'checkout.html';
            }
        });
    }
}
