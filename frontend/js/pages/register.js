/**
 * ShopVerse E-Commerce Registration Page Script
 */

document.addEventListener('DOMContentLoaded', () => {
    // Redirect if already logged in
    if (window.authUtils?.isLoggedIn()) {
        window.location.href = 'products.html';
        return;
    }

    const registerForm = document.getElementById('register-form');
    if (!registerForm) return;

    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Form elements
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');
        const confirmPasswordInput = document.getElementById('confirmPassword');
        const submitBtn = registerForm.querySelector('button[type="submit"]');

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const password = passwordInput.value;
        const confirmPassword = confirmPasswordInput.value;

        // Basic client-side validation
        if (!name || !email || !password || !confirmPassword) {
            window.showToast?.('Please fill in all fields', 'error');
            return;
        }

        if (password.length < 6) {
            window.showToast?.('Password must be at least 6 characters long', 'error');
            return;
        }

        if (password !== confirmPassword) {
            window.showToast?.('Passwords do not match', 'error');
            return;
        }

        try {
            // Set loading state on button
            setLoadingState(submitBtn, true);

            // Call register API
            const responseData = await authAPI.register({ name, email, password });

            // Save token and user details
            window.authUtils?.saveAuth(responseData);

            window.showToast?.('Account created successfully!', 'success');

            // Redirect after a brief delay
            setTimeout(() => {
                window.location.href = 'products.html';
            }, 1000);

        } catch (error) {
            console.error('Registration error:', error);
            window.showToast?.(error.message || 'Registration failed. Please try again.', 'error');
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
        button.innerHTML = '<span class="spinner"></span> Creating Account...';
    } else {
        button.disabled = false;
        button.innerHTML = button.dataset.originalText || 'Create Account';
    }
}
