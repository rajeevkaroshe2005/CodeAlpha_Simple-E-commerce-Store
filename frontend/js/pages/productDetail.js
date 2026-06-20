/**
 * ShopVerse E-Commerce Product Details Page Script
 * Fetches and displays a single product's full details.
 */

document.addEventListener('DOMContentLoaded', async () => {
    const detailContainer = document.getElementById('product-detail');
    if (!detailContainer) return;

    // 1. Get product ID from query parameter
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    if (!productId) {
        detailContainer.innerHTML = `
            <div style="text-align:center;padding:80px 20px;color:var(--text-muted);">
                <p>⚠️ No product ID provided. <a href="products.html" class="btn btn-secondary btn-sm">Back to Products</a></p>
            </div>
        `;
        return;
    }

    try {
        // 2. Fetch product by ID
        const product = await productAPI.getById(productId);

        // Clear skeleton
        detailContainer.innerHTML = '';

        // 3. Determine stock status
        const isOutOfStock = product.stock <= 0;

        // 4. Render product details using CSS BEM classes
        const productHTML = `
            <div class="product-detail">
                <!-- Product Image -->
                <div class="product-detail__image-wrap">
                    <img src="${product.image}" alt="${escapeHTML(product.name)}">
                </div>

                <!-- Product Info -->
                <div class="product-detail__info">
                    <span class="product-detail__category">${escapeHTML(product.category)}</span>
                    <h1 class="product-detail__name">${escapeHTML(product.name)}</h1>
                    <p class="product-detail__price">$${product.price.toFixed(2)}</p>

                    <div class="product-detail__stock ${isOutOfStock ? 'out-of-stock' : 'in-stock'}">
                        ${isOutOfStock ? '❌ Out of Stock' : `✅ In Stock (${product.stock} available)`}
                    </div>

                    <p class="product-detail__desc">${escapeHTML(product.description)}</p>

                    <!-- Cart Actions -->
                    ${!isOutOfStock ? `
                        <div class="quantity-selector">
                            <button id="qty-minus" aria-label="Decrease quantity">−</button>
                            <span class="qty-value" id="qty-value">1</span>
                            <button id="qty-plus" aria-label="Increase quantity">+</button>
                        </div>
                        <button class="btn btn-primary product-detail__add-btn" id="add-to-cart-btn">
                            🛒 Add to Cart
                        </button>
                    ` : `
                        <button class="btn btn-secondary btn-lg" disabled>Out of Stock</button>
                    `}

                    <div style="margin-top:24px;">
                        <a href="products.html" style="color:var(--primary-light);font-size:0.9rem;">← Back to Products</a>
                    </div>
                </div>
            </div>
        `;

        detailContainer.innerHTML = productHTML;

        // 5. Attach event listeners for quantity and add-to-cart
        if (!isOutOfStock) {
            const qtyValue = document.getElementById('qty-value');
            const qtyMinus = document.getElementById('qty-minus');
            const qtyPlus = document.getElementById('qty-plus');
            const addToCartBtn = document.getElementById('add-to-cart-btn');

            let currentQty = 1;
            const maxQuantity = Math.min(product.stock, 10);

            qtyMinus.addEventListener('click', () => {
                if (currentQty > 1) {
                    currentQty--;
                    qtyValue.textContent = currentQty;
                }
            });

            qtyPlus.addEventListener('click', () => {
                if (currentQty < maxQuantity) {
                    currentQty++;
                    qtyValue.textContent = currentQty;
                } else {
                    window.showToast?.(`Maximum purchase quantity is ${maxQuantity}`, 'error');
                }
            });

            addToCartBtn.addEventListener('click', () => {
                if (window.cartUtils) {
                    window.cartUtils.addToCart(product, currentQty);
                }
            });
        }

    } catch (error) {
        console.error('Error fetching product details:', error);
        detailContainer.innerHTML = `
            <div style="text-align:center;padding:80px 20px;color:var(--text-muted);">
                <p>⚠️ Product not found or server error.</p>
                <a href="products.html" class="btn btn-secondary btn-sm" style="margin-top:16px;">Return to Products</a>
            </div>
        `;
    }
});
