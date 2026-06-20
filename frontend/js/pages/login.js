/**
 * ShopVerse E-Commerce Login Page Script
 */

document.addEventListener('DOMContentLoaded', () => {
    // Redirect if already logged in
    if (window.authUtils?.isLoggedIn()) {
        window.location.href = 'products.html';
        return;
    }

    const loginForm = document.getElementById('login-form');
    if (!loginForm) return;

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Form elements
        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');
        const submitBtn = loginForm.querySelector('button[type="submit"]');

        const email = emailInput.value.trim();
        const password = passwordInput.value;

        // Basic client-side validation
        if (!email || !password) {
            window.showToast?.('Please fill in all fields', 'error');
            return;
        }

        try {
            // Set loading state on button
            setLoadingState(submitBtn, true);

            // Call login API
            const responseData = await authAPI.login({ email, password });

            // Save token and user details
            window.authUtils?.saveAuth(responseData);

            window.showToast?.('Login successful! Welcome back.', 'success');

            // Redirect after a brief delay
            setTimeout(() => {
                window.location.href = 'products.html';
            }, 1000);

        } catch (error) {
            console.error('Login error:', error);
            window.showToast?.(error.message || 'Login failed. Please check credentials.', 'error');
            setLoadingState(submitBtn, false);
        }
    });
});

/**
 * Handles button loading state
 */
function setLoadingState(button, isLoading) {
    if (!button) return;
    if (isLoading) {
        button.disabled = true;
        button.dataset.originalText = button.innerHTML;
        button.innerHTML = '<span class="spinner"></span> Signing In...';
    } else {
        button.disabled = false;
        button.innerHTML = button.dataset.originalText || 'Sign In';
    }
}
