/**
 * ShopVerse E-Commerce Frontend Authentication Helpers
 * Manages token and user profile in localStorage.
 */

const authUtils = {
    /**
     * Saves user authentication data (token and profile)
     * @param {object} data - Response from login/register API containing token and user
     */
    saveAuth(data) {
        if (data.token) {
            localStorage.setItem('token', data.token);
        }
        if (data.user) {
            localStorage.setItem('user', JSON.stringify(data.user));
        }
    },

    /**
     * Retrieves the stored JWT token
     * @returns {string|null} JWT token
     */
    getToken() {
        return localStorage.getItem('token');
    },

    /**
     * Retrieves the stored user profile
     * @returns {object|null} User profile object
     */
    getUser() {
        const user = localStorage.getItem('user');
        try {
            return user ? JSON.parse(user) : null;
        } catch (e) {
            console.error('Error parsing user from localStorage:', e);
            return null;
        }
    },

    /**
     * Checks if the user is currently authenticated
     * @returns {boolean} True if logged in
     */
    isLoggedIn() {
        return !!this.getToken();
    },

    /**
     * Logs out the user by clearing storage and redirecting to login page
     */
    logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.showToast?.('Logged out successfully', 'success');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1000);
    }
};

// Make it globally accessible
window.authUtils = authUtils;
