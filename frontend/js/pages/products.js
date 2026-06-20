/**
 * ShopVerse E-Commerce Product Listing Page Script
 * Fetches and displays all products in a grid.
 */

document.addEventListener('DOMContentLoaded', async () => {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;

    try {
        // Fetch all products from API
        const products = await productAPI.getAll();

        // Clear skeleton loaders
        productsGrid.innerHTML = '';

        if (!products || products.length === 0) {
            productsGrid.innerHTML = `
                <div style="text-align:center;color:var(--text-muted);grid-column:1/-1;padding:60px 20px;">
                    <p>No products found. Please seed the database first.</p>
                </div>
            `;
            return;
        }

        // Render product cards
        products.forEach((product, index) => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.style.animationDelay = `${(index % 8) * 0.08}s`;

            card.innerHTML = `
                <div class="product-card__image">
                    <span class="product-card__badge">${escapeHTML(product.category)}</span>
                    <img src="${product.image}" alt="${escapeHTML(product.name)}" loading="lazy">
                </div>
                <div class="product-card__info">
                    <h3 class="product-card__name">${escapeHTML(product.name)}</h3>
                    <p class="product-card__price">₹${product.price.toFixed(2)}</p>
                    <p class="product-card__desc">${escapeHTML(product.description)}</p>
                    <div class="product-card__actions">
                        <a href="product.html?id=${product._id}" class="btn btn-secondary btn-sm">Details</a>
                        <button class="btn btn-primary btn-sm add-to-cart-btn" data-id="${product._id}">🛒 Add</button>
                    </div>
                </div>
            `;

            productsGrid.appendChild(card);
        });

        // Event delegation for "Add to Cart" buttons
        productsGrid.addEventListener('click', (e) => {
            if (e.target.classList.contains('add-to-cart-btn')) {
                const productId = e.target.getAttribute('data-id');
                const product = products.find(p => p._id === productId);
                if (product && window.cartUtils) {
                    window.cartUtils.addToCart(product, 1);
                }
            }
        });

    } catch (error) {
        console.error('Error loading products:', error);
        productsGrid.innerHTML = `
            <div style="text-align:center;color:var(--text-muted);grid-column:1/-1;padding:60px 20px;">
                <p>⚠️ Failed to load products. Please ensure the server is running and database is connected.</p>
            </div>
        `;
    }
});
