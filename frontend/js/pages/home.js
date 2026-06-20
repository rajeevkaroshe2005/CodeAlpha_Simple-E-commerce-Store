/**
 * ShopVerse E-Commerce Home Page Script
 * Fetches and displays featured products on the home page.
 */

document.addEventListener('DOMContentLoaded', async () => {
    const featuredGrid = document.getElementById('featured-products');
    if (!featuredGrid) return;

    try {
        // Fetch all products from API
        const products = await productAPI.getAll();

        // Clear skeleton loaders
        featuredGrid.innerHTML = '';

        if (!products || products.length === 0) {
            featuredGrid.innerHTML = '<p style="text-align:center;color:var(--text-muted);grid-column:1/-1;">No featured products available at this time.</p>';
            return;
        }

        // Display first 4 products as featured
        const featuredProducts = products.slice(0, 4);

        featuredProducts.forEach((product, index) => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.style.animationDelay = `${index * 0.1}s`;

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

            featuredGrid.appendChild(card);
        });

        // Event delegation for "Add to Cart" buttons
        featuredGrid.addEventListener('click', (e) => {
            if (e.target.classList.contains('add-to-cart-btn')) {
                const productId = e.target.getAttribute('data-id');
                const product = products.find(p => p._id === productId);
                if (product && window.cartUtils) {
                    window.cartUtils.addToCart(product, 1);
                }
            }
        });

    } catch (error) {
        console.error('Error fetching featured products:', error);
        featuredGrid.innerHTML = `
            <div style="text-align:center;color:var(--text-muted);grid-column:1/-1;padding:40px;">
                <p>⚠️ Failed to load featured products. Please try again later.</p>
            </div>
        `;
    }
});
