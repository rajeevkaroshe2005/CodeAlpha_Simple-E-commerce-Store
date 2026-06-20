/**
 * ShopVerse E-Commerce Frontend API Helper
 * Manages communication between frontend and backend APIs.
 */

const API_BASE = '/api';

/**
 * Generic API request wrapper
 * @param {string} endpoint - API route (e.g. '/products')
 * @param {object} options - Request options (method, body, headers, etc.)
 * @returns {Promise<any>} Response JSON data
 */
async function apiRequest(endpoint, options = {}) {
    const token = localStorage.getItem('token');
    
    const config = {
        headers: {
            'Content-Type': 'application/json',
            ...(token && { 'Authorization': `Bearer ${token}` }),
            ...options.headers
        },
        ...options
    };

    try {
        const response = await fetch(`${API_BASE}${endpoint}`, config);
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || 'Something went wrong');
        }
        return data;
    } catch (error) {
        console.error(`API Error on ${endpoint}:`, error);
        throw error;
    }
}

// Authentication endpoints
const authAPI = {
    register: (userData) => apiRequest('/auth/register', { method: 'POST', body: JSON.stringify(userData) }),
    login: (credentials) => apiRequest('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
    getProfile: () => apiRequest('/auth/profile')
};

// Product endpoints
const productAPI = {
    getAll: () => apiRequest('/products'),
    getById: (id) => apiRequest(`/products/${id}`)
};

// Order endpoints
const orderAPI = {
    place: (orderData) => apiRequest('/orders', { method: 'POST', body: JSON.stringify(orderData) }),
    getMine: () => apiRequest('/orders/my')
};
