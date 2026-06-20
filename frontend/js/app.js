/**
 * ShopVerse E-Commerce Common Application Scripts
 * Shared logic loaded on every HTML page.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Render Navigation Bar
    renderNavbar();

    // 2. Initial Cart Badge Update
    updateCartBadge();
});

/**
 * Dynamically builds and inserts the global navbar based on user session status
 */
function renderNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    const isLoggedIn = window.authUtils?.isLoggedIn();
    const user = window.authUtils?.getUser();

    const navHTML = `
        <div class="container" style="display:flex;align-items:center;justify-content:space-between;height:100%;">
            <!-- Brand Logo -->
            <a href="index.html" class="nav-logo">
                🛍️ <span>ShopVerse</span>
            </a>

            <!-- Desktop Nav Links -->
            <div class="nav-links">
                <a href="index.html" class="${isActivePage('index.html') ? 'active' : ''}">Home</a>
                <a href="products.html" class="${isActivePage('products.html') || isActivePage('product.html') ? 'active' : ''}">Products</a>
                <a href="cart.html" class="nav-cart">
                    🛒
                    <span class="cart-badge" id="cart-badge">0</span>
                </a>
            </div>

            <!-- Auth Section -->
            <div class="nav-auth">
                ${isLoggedIn && user ? `
                    <div class="nav-user">
                        <span>👤 Hi, ${escapeHTML(user.name)}</span>
                        <button class="nav-logout-btn" id="logout-btn">Logout</button>
                    </div>
                ` : `
                    <a href="login.html">Login</a>
                    <a href="register.html" class="btn btn-primary btn-sm">Register</a>
                `}
            </div>

            <!-- Hamburger for Mobile -->
            <div class="hamburger" id="hamburger">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>

        <!-- Mobile Navigation Overlay -->
        <div class="nav-mobile" id="nav-mobile">
            <a href="index.html">Home</a>
            <a href="products.html">Products</a>
            <a href="cart.html">🛒 Cart</a>
            ${isLoggedIn && user ? `
                <span style="color:var(--primary-light);font-weight:600;">👤 ${escapeHTML(user.name)}</span>
                <button class="nav-logout-btn" id="mobile-logout-btn">Logout</button>
            ` : `
                <a href="login.html">Login</a>
                <a href="register.html">Register</a>
            `}
        </div>
    `;

    navbar.innerHTML = navHTML;

    // Attach Hamburger Toggle Event
    const hamburger = document.getElementById('hamburger');
    const navMobile = document.getElementById('nav-mobile');
    if (hamburger && navMobile) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMobile.classList.toggle('active');
        });
    }

    // Attach Logout Event Listeners
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            window.authUtils?.logout();
        });
    }
    const mobileLogoutBtn = document.getElementById('mobile-logout-btn');
    if (mobileLogoutBtn) {
        mobileLogoutBtn.addEventListener('click', () => {
            window.authUtils?.logout();
        });
    }
}

/**
 * Updates the navbar cart badge with current item count
 */
function updateCartBadge() {
    const badge = document.getElementById('cart-badge');
    if (!badge) return;

    const count = window.cartUtils?.getCartCount() || 0;
    badge.textContent = count;

    // Add micro-animation bounce effect
    badge.classList.remove('bounce');
    void badge.offsetWidth; // Trigger reflow
    badge.classList.add('bounce');

    // Hide badge if cart is empty
    badge.style.display = count === 0 ? 'none' : 'flex';
}

/**
 * Generates and shows a temporary toast alert on the screen
 * @param {string} message - Text message to show
 * @param {'success'|'error'} type - Style type
 */
function showToast(message, type = 'success') {
    // Create toast container if not already exists
    let toastContainer = document.getElementById('toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.id = 'toast-container';
        toastContainer.className = 'toast-container';
        document.body.appendChild(toastContainer);
    }

    // Create single toast element
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const icon = type === 'success' ? '✅' : '❌';

    toast.innerHTML = `
        <span class="toast__icon">${icon}</span>
        <span class="toast__message">${escapeHTML(message)}</span>
    `;

    toastContainer.appendChild(toast);

    // Remove toast after animation completes (3 seconds total)
    setTimeout(() => {
        toast.classList.add('toast-out');
        toast.addEventListener('animationend', () => {
            toast.remove();
        });
    }, 2500);
}

/**
 * Helper to check if current filename matches
 * @param {string} page - Target page name
 * @returns {boolean} True if matching
 */
function isActivePage(page) {
    const path = window.location.pathname;
    if (page === 'index.html' && (path === '/' || path.endsWith('/index.html') || path.endsWith('/'))) {
        return true;
    }
    return path.endsWith(page);
}

/**
 * Helper to escape HTML to prevent XSS
 */
function escapeHTML(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

// Expose functions to window object
window.updateCartBadge = updateCartBadge;
window.showToast = showToast;
window.escapeHTML = escapeHTML;
