/**
 * ShopVerse E-Commerce Checkout Page Script
 */

// State to hold configured payment details
let cardDetails = null;
let upiDetails = null;
let lastSelectedPaymentMethod = 'Cash on Delivery';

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

    // 5. Setup Payment Modals and Toggle logic
    const paymentContainer = document.getElementById('payment-details-container');
    const cardSummary = document.getElementById('card-summary');
    const upiSummary = document.getElementById('upi-summary');
    const paymentRadios = document.querySelectorAll('input[name="paymentMethod"]');
    
    const cardModal = document.getElementById('card-modal');
    const upiModal = document.getElementById('upi-modal');
    
    const cardModalForm = document.getElementById('card-modal-form');
    const upiModalForm = document.getElementById('upi-modal-form');
    
    const cardModalCancel = document.getElementById('card-modal-cancel');
    const upiModalCancel = document.getElementById('upi-modal-cancel');

    // Input formatting/restrictions
    const cardNumInput = document.getElementById('modalCardNumber');
    const cardExpiryInput = document.getElementById('modalCardExpiry');
    const cardCvvInput = document.getElementById('modalCardCvv');

    if (cardNumInput) {
        cardNumInput.addEventListener('input', (e) => {
            let val = e.target.value.replace(/\D/g, '');
            let formatted = '';
            for (let i = 0; i < val.length && i < 16; i++) {
                if (i > 0 && i % 4 === 0) {
                    formatted += ' ';
                }
                formatted += val[i];
            }
            e.target.value = formatted;
        });
    }

    if (cardExpiryInput) {
        cardExpiryInput.addEventListener('input', (e) => {
            let val = e.target.value.replace(/\D/g, '');
            if (val.length > 2) {
                e.target.value = val.slice(0, 2) + '/' + val.slice(2, 4);
            } else {
                e.target.value = val;
            }
        });
    }

    if (cardCvvInput) {
        cardCvvInput.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/\D/g, '').slice(0, 3);
        });
    }

    // Modal forms submission handlers
    if (cardModalForm) {
        cardModalForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const num = cardNumInput.value.trim();
            const expiry = cardExpiryInput.value.trim();
            const cvv = cardCvvInput.value.trim();

            if (num.replace(/\s/g, '').length !== 16) {
                window.showToast?.('Card Number must be 16 digits', 'error');
                return;
            }
            if (!/^(0[1-9]|1[0-2])\/[0-9]{2}$/.test(expiry)) {
                window.showToast?.('Expiry Date must be in MM/YY format', 'error');
                return;
            }
            if (cvv.length !== 3) {
                window.showToast?.('CVV must be 3 digits', 'error');
                return;
            }

            cardDetails = { num, expiry, cvv };
            document.getElementById('card-summary-text').textContent = `Card ending in **** ${num.slice(-4)}`;
            
            // Show summary block
            paymentContainer.style.display = 'block';
            cardSummary.style.display = 'flex';
            upiSummary.style.display = 'none';
            lastSelectedPaymentMethod = 'Card Payment';
            
            cardModal.classList.remove('active');
        });
    }

    if (upiModalForm) {
        upiModalForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const upiIdVal = document.getElementById('modalUpiId').value.trim();

            if (!/^[\w.-]+@[\w.-]+$/.test(upiIdVal)) {
                window.showToast?.('Please enter a valid UPI ID (e.g. username@upi)', 'error');
                return;
            }

            upiDetails = { upiId: upiIdVal };
            document.getElementById('upi-summary-text').textContent = upiIdVal;

            // Show summary block
            paymentContainer.style.display = 'block';
            cardSummary.style.display = 'none';
            upiSummary.style.display = 'flex';
            lastSelectedPaymentMethod = 'UPI Payment';

            upiModal.classList.remove('active');
        });
    }

    // Modal Cancel handlers
    const resetRadioSelection = () => {
        paymentRadios.forEach(radio => {
            radio.checked = (radio.value === lastSelectedPaymentMethod);
        });
        
        // Hide/show details summary container appropriately
        if (lastSelectedPaymentMethod === 'Cash on Delivery') {
            paymentContainer.style.display = 'none';
            cardSummary.style.display = 'none';
            upiSummary.style.display = 'none';
        } else if (lastSelectedPaymentMethod === 'Card Payment') {
            paymentContainer.style.display = 'block';
            cardSummary.style.display = 'flex';
            upiSummary.style.display = 'none';
        } else if (lastSelectedPaymentMethod === 'UPI Payment') {
            paymentContainer.style.display = 'block';
            cardSummary.style.display = 'none';
            upiSummary.style.display = 'flex';
        }
    };

    if (cardModalCancel) {
        cardModalCancel.addEventListener('click', () => {
            cardModal.classList.remove('active');
            resetRadioSelection();
        });
    }

    if (upiModalCancel) {
        upiModalCancel.addEventListener('click', () => {
            upiModal.classList.remove('active');
            resetRadioSelection();
        });
    }

    // Edit button click handlers
    const editCardBtn = document.getElementById('edit-card-btn');
    if (editCardBtn) {
        editCardBtn.addEventListener('click', () => {
            cardModal.classList.add('active');
        });
    }

    const editUpiBtn = document.getElementById('edit-upi-btn');
    if (editUpiBtn) {
        editUpiBtn.addEventListener('click', () => {
            upiModal.classList.add('active');
        });
    }

    // Radio change handler to trigger modals
    paymentRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            const method = e.target.value;
            if (method === 'Card Payment') {
                if (!cardDetails) {
                    cardModal.classList.add('active');
                } else {
                    // Already configured
                    paymentContainer.style.display = 'block';
                    cardSummary.style.display = 'flex';
                    upiSummary.style.display = 'none';
                    lastSelectedPaymentMethod = 'Card Payment';
                }
            } else if (method === 'UPI Payment') {
                if (!upiDetails) {
                    upiModal.classList.add('active');
                } else {
                    // Already configured
                    paymentContainer.style.display = 'block';
                    cardSummary.style.display = 'none';
                    upiSummary.style.display = 'flex';
                    lastSelectedPaymentMethod = 'UPI Payment';
                }
            } else {
                // COD
                paymentContainer.style.display = 'none';
                cardSummary.style.display = 'none';
                upiSummary.style.display = 'none';
                lastSelectedPaymentMethod = 'Cash on Delivery';
            }
        });
    });
});

/**
 * Renders list of products and totals in the side order summary box
 */
function renderOrderSummary(cart) {
    const summaryContainer = document.getElementById('order-summary');
    if (!summaryContainer) return;

    const subtotal = window.cartUtils?.getCartTotal() || 0;
    const shipping = subtotal > 999 ? 0 : 99;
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
                <span class="checkout-item-price">₹${(item.price * item.quantity).toFixed(2)}</span>
            </div>
        `;
    });

    summaryHTML += `
            </div>
            
            <div class="summary-divider"></div>
            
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
                <span>Total Amount</span>
                <span class="grand-total-amount">₹${grandTotal.toFixed(2)}</span>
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

    // Extract payment method value
    const paymentMethodActive = document.querySelector('input[name="paymentMethod"]:checked');
    const paymentMethod = paymentMethodActive ? paymentMethodActive.value : 'Cash on Delivery';

    let paymentDetails = {};

    if (paymentMethod === 'Card Payment') {
        if (!cardDetails) {
            window.showToast?.('Please configure your Card details', 'error');
            document.getElementById('card-modal').classList.add('active');
            return;
        }
        paymentDetails = {
            cardNumber: cardDetails.num,
            cardExpiry: cardDetails.expiry,
            cardCvv: cardDetails.cvv
        };
    } else if (paymentMethod === 'UPI Payment') {
        if (!upiDetails) {
            window.showToast?.('Please enter your UPI ID', 'error');
            document.getElementById('upi-modal').classList.add('active');
            return;
        }
        paymentDetails = {
            upiId: upiDetails.upiId
        };
    }

    const cart = window.cartUtils?.getCart() || [];
    const subtotal = window.cartUtils?.getCartTotal() || 0;
    const shipping = subtotal > 999 ? 0 : 99;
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
        paymentMethod,
        paymentDetails,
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
    document.getElementById('modal-total-amount').textContent = `₹${order.totalAmount.toFixed(2)}`;
    
    const address = order.shippingAddress;
    document.getElementById('modal-shipping-details').innerHTML = `
        <strong>${escapeHTML(address.fullName)}</strong><br>
        ${escapeHTML(address.address)}<br>
        ${escapeHTML(address.city)}, ${escapeHTML(address.state)} ${escapeHTML(address.zipCode)}<br>
        Phone: ${escapeHTML(address.phone)}
    `;

    // Display modal
    modal.classList.add('active');

    // Attach click handler for closing modal/redirecting
    const continueBtn = document.getElementById('continue-shopping-btn');
    if (continueBtn) {
        continueBtn.addEventListener('click', () => {
            modal.classList.remove('active');
            window.location.href = 'products.html';
        });
    }
}
