/**
 * ShopVerse E-Commerce Frontend Cart Management
 * Manages shopping cart array in localStorage.
 */

const cartUtils = {
    /**
     * Retrieves cart array from localStorage
     * @returns {Array} List of cart items
     */
    getCart() {
        const cart = localStorage.getItem('cart');
        try {
            return cart ? JSON.parse(cart) : [];
        } catch (e) {
            console.error('Error parsing cart from localStorage:', e);
            return [];
        }
    },

    /**
     * Saves cart array to localStorage
     * @param {Array} cart - Cart array to save
     */
    saveCart(cart) {
        localStorage.setItem('cart', JSON.stringify(cart));
        // Update the navbar badge count if updateCartBadge exists
        window.updateCartBadge?.();
    },

    /**
     * Adds a product to the cart or increments its quantity if it already exists
     * @param {object} product - Product to add (id, name, price, image, stock)
     * @param {number} quantity - Quantity to add (default 1)
     */
    addToCart(product, quantity = 1) {
        const cart = this.getCart();
        const existingItem = cart.find(item => item.id === product._id || item.id === product.id);

        const productId = product._id || product.id;

        if (existingItem) {
            existingItem.quantity += Number(quantity);
            // Limit to stock or a reasonable limit if stock is unspecified
            const maxStock = product.stock !== undefined ? product.stock : 99;
            if (existingItem.quantity > maxStock) {
                existingItem.quantity = maxStock;
                window.showToast?.(`Only ${maxStock} items available in stock`, 'error');
            } else {
                window.showToast?.(`Updated ${product.name} quantity in cart!`, 'success');
            }
        } else {
            cart.push({
                id: productId,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: Number(quantity),
                stock: product.stock
            });
            window.showToast?.(`Added ${product.name} to cart!`, 'success');
        }

        this.saveCart(cart);
        return cart;
    },

    /**
     * Removes an item from the cart by its ID
     * @param {string} productId - ID of product to remove
     */
    removeFromCart(productId) {
        let cart = this.getCart();
        cart = cart.filter(item => item.id !== productId);
        this.saveCart(cart);
        window.showToast?.('Item removed from cart', 'success');
        return cart;
    },

    /**
     * Updates the quantity of a product in the cart
     * @param {string} productId - ID of product to update
     * @param {number} quantity - New quantity value
     */
    updateQuantity(productId, quantity) {
        let cart = this.getCart();
        const item = cart.find(item => item.id === productId);

        if (item) {
            item.quantity = Number(quantity);
            if (item.quantity <= 0) {
                cart = cart.filter(i => i.id !== productId);
                window.showToast?.('Item removed from cart', 'success');
            } else {
                const maxStock = item.stock !== undefined ? item.stock : 99;
                if (item.quantity > maxStock) {
                    item.quantity = maxStock;
                    window.showToast?.(`Only ${maxStock} items available in stock`, 'error');
                }
            }
        }

        this.saveCart(cart);
        return cart;
    },

    /**
     * Calculates the total price of all items in the cart
     * @returns {number} Cart total cost
     */
    getCartTotal() {
        return this.getCart().reduce((sum, item) => sum + (item.price * item.quantity), 0);
    },

    /**
     * Calculates the total number of items in the cart
     * @returns {number} Cart items total count
     */
    getCartCount() {
        return this.getCart().reduce((sum, item) => sum + item.quantity, 0);
    },

    /**
     * Clears all items from the cart
     */
    clearCart() {
        this.saveCart([]);
    }
};

// Make it globally accessible
window.cartUtils = cartUtils;
