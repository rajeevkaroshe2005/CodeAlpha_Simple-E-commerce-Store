/**
 * ShopVerse E-Commerce Checkout Page Script
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Guard route: redirect to login if not authenticated
    if (!window.authUtils?.isLoggedIn()) {
        window.showToast?.('Please log in to access the checkout', 'error');
        window.location.href = 'login.html';
        return;
    }

    // 2. Guard route: redirect to cart if cart is empty
    const cart = window.cartUtils?.getCart() || [];
    if (cart.length === 0) {
        window.showToast?.('Your cart is empty', 'error');
        window.location.href = 'cart.html';
        return;
    }

    // 3. Render Order Summary
    renderOrderSummary(cart);

    // 4. Handle checkout form submission
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', handleCheckoutSubmit);
    }
});

/**
 * Renders list of products and totals in the side order summary box
 */
function renderOrderSummary(cart) {
    const summaryContainer = document.getElementById('order-summary');
    if (!summaryContainer) return;

    const subtotal = window.cartUtils?.getCartTotal() || 0;
    const shipping = subtotal > 150 ? 0 : 9.99;
    const grandTotal = subtotal + shipping;

    let summaryHTML = `
        <div class="checkout-summary-card fadeInUp">
            <h2 class="summary-title">Your Order</h2>
            <div class="checkout-items-list">
    `;

    cart.forEach(item => {
        summaryHTML += `
            <div class="checkout-item">
                <div class="checkout-item-name-qty">
                    <span class="checkout-item-name">${escapeHTML(item.name)}</span>
                    <span class="checkout-item-qty">x${item.quantity}</span>
                </div>
                <span class="checkout-item-price">$${(item.price * item.quantity).toFixed(2)}</span>
            </div>
        `;
    });

    summaryHTML += `
            </div>
            
            <div class="summary-divider"></div>
            
            <div class="summary-row">
                <span>Subtotal</span>
                <span>$${subtotal.toFixed(2)}</span>
            </div>
            
            <div class="summary-row">
                <span>Shipping</span>
                <span>${shipping === 0 ? '<span class="free-text">FREE</span>' : `$${shipping.toFixed(2)}`}</span>
            </div>
            
            <div class="summary-divider"></div>
            
            <div class="summary-row grand-total-row">
                <span>Total Amount</span>
                <span class="grand-total-amount">$${grandTotal.toFixed(2)}</span>
            </div>
        </div>
    `;

    summaryContainer.innerHTML = summaryHTML;
}

/**
 * Handles placing the order
 */
async function handleCheckoutSubmit(e) {
    e.preventDefault();

    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');

    // Extract form input values
    const fullName = document.getElementById('fullName').value.trim();
    const address = document.getElementById('address').value.trim();
    const city = document.getElementById('city').value.trim();
    const state = document.getElementById('state').value.trim();
    const zipCode = document.getElementById('zipCode').value.trim();
    const phone = document.getElementById('phone').value.trim();

    // Basic fields validation
    if (!fullName || !address || !city || !state || !zipCode || !phone) {
        window.showToast?.('Please fill out all shipping details', 'error');
        return;
    }

    const cart = window.cartUtils?.getCart() || [];
    const subtotal = window.cartUtils?.getCartTotal() || 0;
    const shipping = subtotal > 150 ? 0 : 9.99;
    const totalAmount = subtotal + shipping;

    // Build data matching backend Order Schema
    const orderData = {
        items: cart.map(item => ({
            product: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity
        })),
        shippingAddress: {
            fullName,
            address,
            city,
            state,
            zipCode,
            phone
        },
        totalAmount
    };

    try {
        setLoadingState(submitBtn, true);

        // Place order API request
        const responseOrder = await orderAPI.place(orderData);

        // Success flow:
        // 1. Clear cart
        window.cartUtils?.clearCart();
        window.updateCartBadge?.();

        // 2. Show Success Modal
        showSuccessModal(responseOrder);

    } catch (error) {
        console.error('Checkout error:', error);
        window.showToast?.(error.message || 'Failed to place order. Please try again.', 'error');
        setLoadingState(submitBtn, false);
    }
}

/**
 * Sets button loading state
 */
function setLoadingState(button, isLoading) {
    if (!button) return;
    if (isLoading) {
        button.disabled = true;
        button.dataset.originalText = button.innerHTML;
        button.innerHTML = '<span class="spinner"></span> Placing Order...';
    } else {
        button.disabled = false;
        button.innerHTML = button.dataset.originalText || 'Place Order';
    }
}

/**
 * Displays overlay success modal with checkout details
 */
function showSuccessModal(order) {
    const modal = document.getElementById('success-modal');
    if (!modal) {
        // Fallback alert if modal container is missing
        alert(`Order placed successfully!\nOrder ID: ${order._id}`);
        window.location.href = 'products.html';
        return;
    }

    // Populate modal values
    document.getElementById('modal-order-id').textContent = order._id || 'N/A';
    document.getElementById('modal-total-amount').textContent = `$${order.totalAmount.toFixed(2)}`;
    
    const address = order.shippingAddress;
    document.getElementById('modal-shipping-details').innerHTML = `
        <strong>${escapeHTML(address.fullName)}</strong><br>
        ${escapeHTML(address.address)}<br>
        ${escapeHTML(address.city)}, ${escapeHTML(address.state)} ${escapeHTML(address.zipCode)}<br>
        Phone: ${escapeHTML(address.phone)}
    `;

    // Display modal
    modal.classList.add('show');

    // Attach click handler for closing modal/redirecting
    const continueBtn = document.getElementById('continue-shopping-btn');
    if (continueBtn) {
        continueBtn.addEventListener('click', () => {
            modal.classList.remove('show');
            window.location.href = 'products.html';
        });
    }
}
