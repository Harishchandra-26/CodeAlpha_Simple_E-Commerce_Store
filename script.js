const products = [
    {
        id: 1,
        name: "Wireless Bluetooth Headphones",
        price: 2999,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
        description: "High-quality wireless headphones with noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.",
        rating: 4.5,
        stock: 15,
        features: ["Noise Cancellation", "30hr Battery", "Bluetooth 5.0", "Voice Assistant"]
    },
    {
        id: 2,
        name: "Smart Watch Series 5",
        price: 8999,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
        description: "Advanced smartwatch with fitness tracking, heart rate monitor, sleep tracking, and smartphone notifications.",
        rating: 4.7,
        stock: 8,
        features: ["Heart Rate Monitor", "Sleep Tracking", "GPS", "Water Resistant"]
    },
    {
        id: 3,
        name: "Premium Cotton T-Shirt",
        price: 799,
        category: "fashion",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
        description: "100% premium cotton t-shirt available in multiple colors. Soft, breathable and perfect for everyday wear.",
        rating: 4.3,
        stock: 50,
        features: ["100% Cotton", "Machine Wash", "Multiple Colors", "Regular Fit"]
    },
    {
        id: 4,
        name: "Running Shoes",
        price: 3499,
        category: "fashion",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
        description: "Professional running shoes with advanced cushioning technology and breathable mesh material.",
        rating: 4.6,
        stock: 20,
        features: ["Air Cushion", "Breathable Mesh", "Non-Slip Sole", "Lightweight"]
    },
    {
        id: 5,
        name: "Coffee Maker Machine",
        price: 2499,
        category: "home",
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop",
        description: "Automatic coffee maker with programmable settings, thermal carafe, and multiple brew strength options.",
        rating: 4.4,
        stock: 12,
        features: ["Programmable", "Thermal Carafe", "Auto Shut-off", "24hr Timer"]
    },
    {
        id: 6,
        name: "LED Desk Lamp",
        price: 1299,
        category: "home",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop",
        description: "Adjustable LED desk lamp with touch controls, multiple brightness levels, and eye protection technology.",
        rating: 4.2,
        stock: 25,
        features: ["Adjustable Brightness", "Touch Controls", "Eye Protection", "USB Charging"]
    },
    {
        id: 7,
        name: "JavaScript: The Definitive Guide",
        price: 1899,
        category: "books",
        image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=400&fit=crop",
        description: "Comprehensive guide to JavaScript programming for web development. Covers ES6+ features and modern frameworks.",
        rating: 4.8,
        stock: 30,
        features: ["800+ Pages", "ES6 Coverage", "Real Projects", "PDF Included"]
    },
    {
        id: 8,
        name: "Python Crash Course",
        price: 1599,
        category: "books",
        image: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=400&h=400&fit=crop",
        description: "Hands-on introduction to programming with Python. Perfect for beginners with practical projects.",
        rating: 4.7,
        stock: 40,
        features: ["Beginner Friendly", "Practical Projects", "500+ Exercises", "Online Support"]
    },
    {
        id: 9,
        name: "Wireless Earbuds",
        price: 1999,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1590658165737-15a047b8b5e5?w=400&h=400&fit=crop",
        description: "True wireless earbuds with charging case, touch controls, and IPX7 waterproof rating.",
        rating: 4.4,
        stock: 25,
        features: ["True Wireless", "Charging Case", "IPX7 Waterproof", "24hr Battery"]
    },
    {
        id: 10,
        name: "Gaming Laptop",
        price: 74999,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=400&fit=crop",
        description: "High-performance gaming laptop with RTX graphics, 16GB RAM, and 144Hz display.",
        rating: 4.9,
        stock: 5,
        features: ["RTX 3060", "16GB RAM", "144Hz Display", "1TB SSD"]
    },
    {
        id: 11,
        name: "Leather Jacket",
        price: 4999,
        category: "fashion",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop",
        description: "Genuine leather jacket with premium stitching and multiple pockets.",
        rating: 4.5,
        stock: 15,
        features: ["Genuine Leather", "Multiple Pockets", "All Seasons", "Premium Stitching"]
    },
    {
        id: 12,
        name: "Yoga Mat",
        price: 899,
        category: "home",
        image: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=400&h=400&fit=crop",
        description: "Non-slip yoga mat with carrying strap and alignment markers.",
        rating: 4.3,
        stock: 40,
        features: ["Non-Slip", "Carrying Strap", "Alignment Markers", "Eco-Friendly"]
    }
];


let cart = JSON.parse(localStorage.getItem('cart')) || [];


function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.querySelectorAll('#cart-count').forEach(el => {
        el.textContent = count;
    });
}


function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) {
        showNotification('Product not found!', 'error');
        return;
    }

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        if (existingItem.quantity + quantity > product.stock) {
            showNotification(`Only ${product.stock} items available in stock!`, 'error');
            return;
        }
        existingItem.quantity += quantity;
    } else {
        if (quantity > product.stock) {
            showNotification(`Only ${product.stock} items available in stock!`, 'error');
            return;
        }
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity,
            stock: product.stock
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification(`✓ ${product.name} added to cart!`, 'success');
    
    
    if (document.getElementById('cart-items')) {
        renderCartItems();
        updateCartSummary();
    }
}

// Remove product from cart
function removeFromCart(productId) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        cart = cart.filter(item => item.id !== productId);
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        showNotification(`${item.name} removed from cart`, 'info');
        
        if (document.getElementById('cart-items')) {
            renderCartItems();
            updateCartSummary();
        }
    }
}


function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        const product = products.find(p => p.id === productId);
        const newQuantity = item.quantity + change;
        
        if (newQuantity < 1) {
            removeFromCart(productId);
            return;
        }
        
        if (newQuantity > product.stock) {
            showNotification(`Only ${product.stock} items available!`, 'error');
            return;
        }
        
        item.quantity = newQuantity;
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        
        if (document.getElementById('cart-items')) {
            renderCartItems();
            updateCartSummary();
        }
    }
}


function renderProducts(productsToRender, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (productsToRender.length === 0) {
        container.innerHTML = '<p class="no-products">No products found. Try different search or filter.</p>';
        return;
    }

    container.innerHTML = productsToRender.map(product => `
        <div class="product-card">
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
                ${product.stock < 10 ? '<span class="stock-badge">Low Stock</span>' : ''}
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-category">${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</div>
                <div class="product-rating">
                    ${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}
                    <span class="rating-text">${product.rating}</span>
                </div>
                <p class="product-price">₹${product.price.toLocaleString('en-IN')}</p>
                <div class="product-actions">
                    <a href="product-detail.html?id=${product.id}" class="btn view-details">View Details</a>
                    <button class="btn add-to-cart-btn" onclick="addToCart(${product.id})" 
                            ${product.stock === 0 ? 'disabled' : ''}>
                        <i class="fas fa-shopping-cart"></i> 
                        ${product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}


function renderProductDetail() {
    const container = document.getElementById('product-detail');
    if (!container) return;

    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const product = products.find(p => p.id === productId);

    if (!product) {
        container.innerHTML = `
            <div class="error-message">
                <i class="fas fa-exclamation-triangle"></i>
                <h2>Product Not Found</h2>
                <p>The product you're looking for doesn't exist.</p>
                <a href="products.html" class="btn">Browse Products</a>
            </div>
        `;
        return;
    }

    container.innerHTML = `
        <div class="product-detail">
            <div class="detail-image-section">
                <img src="${product.image}" alt="${product.name}" class="detail-main-image">
                <div class="product-badges">
                    ${product.stock < 10 ? '<span class="badge low-stock">Low Stock</span>' : ''}
                    ${product.rating >= 4.5 ? '<span class="badge top-rated">Top Rated</span>' : ''}
                </div>
            </div>
            
            <div class="detail-info-section">
                <div class="breadcrumb">
                    <a href="index.html">Home</a> > 
                    <a href="products.html">Products</a> > 
                    <span>${product.name}</span>
                </div>
                
                <h1 class="detail-title">${product.name}</h1>
                
                <div class="detail-rating">
                    <div class="stars">
                        ${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}
                    </div>
                    <span class="rating-value">${product.rating}/5</span>
                    <span class="review-count">(${Math.floor(Math.random() * 100) + 50} reviews)</span>
                </div>
                
                <div class="detail-price">
                    <span class="current-price">₹${product.price.toLocaleString('en-IN')}</span>
                    ${product.price > 2000 ? `<span class="original-price">₹${Math.round(product.price * 1.2).toLocaleString('en-IN')}</span>` : ''}
                </div>
                
                <div class="stock-info">
                    <i class="fas ${product.stock > 0 ? 'fa-check-circle in-stock' : 'fa-times-circle out-of-stock'}"></i>
                    <span>${product.stock > 0 ? `${product.stock} items in stock` : 'Out of Stock'}</span>
                </div>
                
                <div class="detail-description">
                    <h3>Description</h3>
                    <p>${product.description}</p>
                </div>
                
                <div class="product-features">
                    <h3>Key Features</h3>
                    <ul>
                        ${product.features.map(feature => `<li><i class="fas fa-check"></i> ${feature}</li>`).join('')}
                    </ul>
                </div>
                
                <div class="action-section">
                    <div class="quantity-control">
                        <label>Quantity:</label>
                        <div class="quantity-selector">
                            <button class="qty-btn minus" onclick="updateDetailQuantity(-1)">-</button>
                            <input type="number" id="detail-quantity" value="1" min="1" max="${product.stock}">
                            <button class="qty-btn plus" onclick="updateDetailQuantity(1)">+</button>
                        </div>
                        <div class="max-stock">Max: ${product.stock}</div>
                    </div>
                    
                    <div class="action-buttons">
                        <button class="btn primary-btn add-to-cart-detail" onclick="addToCartDetail(${product.id})"
                                ${product.stock === 0 ? 'disabled' : ''}>
                            <i class="fas fa-shopping-cart"></i>
                            ${product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                        </button>
                        <button class="btn secondary-btn" onclick="addToWishlist(${product.id})">
                            <i class="far fa-heart"></i> Wishlist
                        </button>
                    </div>
                </div>
                
                <div class="delivery-info">
                    <div class="info-item">
                        <i class="fas fa-shipping-fast"></i>
                        <div>
                            <strong>Free Delivery</strong>
                            <p>Delivery in 3-5 business days</p>
                        </div>
                    </div>
                    <div class="info-item">
                        <i class="fas fa-undo"></i>
                        <div>
                            <strong>Easy Returns</strong>
                            <p>30-day return policy</p>
                        </div>
                    </div>
                    <div class="info-item">
                        <i class="fas fa-shield-alt"></i>
                        <div>
                            <strong>Warranty</strong>
                            <p>1 year manufacturer warranty</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}


function updateDetailQuantity(change) {
    const input = document.getElementById('detail-quantity');
    const productId = new URLSearchParams(window.location.search).get('id');
    const product = products.find(p => p.id === parseInt(productId));
    
    let newValue = parseInt(input.value) + change;
    newValue = Math.max(1, Math.min(newValue, product.stock));
    input.value = newValue;
}


function addToCartDetail(productId) {
    const quantity = parseInt(document.getElementById('detail-quantity').value);
    addToCart(productId, quantity);
}


function addToWishlist(productId) {
    showNotification('Added to wishlist!', 'success');
}

// Render shopping cart items
function renderCartItems() {
    const container = document.getElementById('cart-items');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h3>Your cart is empty</h3>
                <p>Add some products to get started!</p>
                <a href="products.html" class="btn">Start Shopping</a>
            </div>
        `;
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-details">
                <h4 class="cart-item-title">${item.name}</h4>
                <p class="cart-item-price">₹${item.price.toLocaleString('en-IN')}</p>
                <div class="cart-item-stock">Available: ${item.stock}</div>
                
                <div class="cart-item-quantity">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span class="qty-value">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
            <div class="cart-item-actions">
                <div class="item-total">
                    ₹${(item.price * item.quantity).toLocaleString('en-IN')}
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})" title="Remove item">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}


function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 999 ? 0 : 99;
    const tax = Math.round(subtotal * 0.18);
    const total = subtotal + shipping + tax;

    if (document.getElementById('subtotal')) {
        document.getElementById('subtotal').textContent = `₹${subtotal.toLocaleString('en-IN')}`;
    }
    if (document.getElementById('shipping')) {
        document.getElementById('shipping').textContent = shipping === 0 ? 'FREE' : `₹${shipping}`;
        document.getElementById('shipping').className = shipping === 0 ? 'free' : '';
    }
    if (document.getElementById('tax')) {
        document.getElementById('tax').textContent = `₹${tax.toLocaleString('en-IN')}`;
    }
    if (document.getElementById('total')) {
        document.getElementById('total').textContent = `₹${total.toLocaleString('en-IN')}`;
    }
    
    
    if (document.getElementById('checkout-total')) {
        document.getElementById('checkout-total').textContent = `₹${total.toLocaleString('en-IN')}`;
    }
}

// Proceed to checkout
function proceedToCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty! Add some products first.', 'error');
        return;
    }
    window.location.href = 'checkout.html';
}

// Render checkout items
function renderCheckoutItems() {
    const container = document.getElementById('checkout-items');
    if (!container) return;

    container.innerHTML = cart.map(item => `
        <div class="checkout-item">
            <div class="checkout-item-info">
                <span class="checkout-item-name">${item.name} × ${item.quantity}</span>
                <span class="checkout-item-price">₹${(item.price * item.quantity).toLocaleString('en-IN')}</span>
            </div>
        </div>
    `).join('');

    updateCartSummary();
}


function placeOrder() {
    const form = document.getElementById('checkout-form');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    // Validate form fields
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const address = document.getElementById('address').value;
    const city = document.getElementById('city').value;
    const pincode = document.getElementById('pincode').value;
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;

    // Simple validation
    if (!name || !email || !phone || !address || !city || !pincode) {
        showNotification('Please fill all required fields!', 'error');
        return;
    }

    // Generate order ID
    const orderId = 'ORD' + Date.now().toString().slice(-8);
    const orderDate = new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    });

   
    document.getElementById('order-id').textContent = orderId;
    document.getElementById('order-date').textContent = orderDate;
    document.getElementById('order-total').textContent = document.getElementById('checkout-total').textContent;
    
    // Store order in localStorage
    const order = {
        id: orderId,
        date: new Date().toISOString(),
        items: [...cart],
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + 99,
        shipping: {
            name,
            email,
            phone,
            address,
            city,
            pincode
        },
        payment: paymentMethod
    };
    
    let orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    // Clear cart
    cart = [];
    localStorage.removeItem('cart');
    updateCartCount();
    
    // Show modal
    document.getElementById('order-modal').style.display = 'block';
}


function closeModal() {
    document.getElementById('order-modal').style.display = 'none';
    window.location.href = 'index.html';
}

function showNotification(message, type = 'success') {
   
    document.querySelectorAll('.notification').forEach(el => el.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
        <span>${message}</span>
        <button class="close-notification" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    document.body.appendChild(notification);
    

    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}


function searchProducts(searchTerm) {
    const term = searchTerm.toLowerCase().trim();
    if (!term) return products;
    
    return products.filter(product => 
        product.name.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term)
    );
}


function filterProducts(category) {
    if (category === 'all') return products;
    return products.filter(product => product.category === category);
}


function sortProducts(productsToSort, sortBy) {
    const sorted = [...productsToSort];
    switch(sortBy) {
        case 'price-low':
            return sorted.sort((a, b) => a.price - b.price);
        case 'price-high':
            return sorted.sort((a, b) => b.price - a.price);
        case 'name':
            return sorted.sort((a, b) => a.name.localeCompare(b.name));
        case 'rating':
            return sorted.sort((a, b) => b.rating - a.rating);
        default:
            return sorted;
    }
}


document.addEventListener('DOMContentLoaded', function() {
   
    updateCartCount();
    
   
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('show');
        });
    }
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (navLinks && navLinks.classList.contains('show') && 
            !e.target.closest('.nav-links') && 
            !e.target.closest('.menu-toggle')) {
            navLinks.classList.remove('show');
        }
    });
    
  
    if (document.getElementById('featured-products')) {
        const featured = products.slice(0, 6);
        renderProducts(featured, 'featured-products');
    }
    
    
    if (document.getElementById('products-container')) {
        renderProducts(products, 'products-container');
        
       
        const searchInput = document.getElementById('search');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                const filtered = searchProducts(e.target.value);
                renderProducts(filtered, 'products-container');
            });
        }
        
       
        const categoryFilter = document.getElementById('category-filter');
        if (categoryFilter) {
            categoryFilter.addEventListener('change', (e) => {
                const filtered = filterProducts(e.target.value);
                const searchTerm = searchInput ? searchInput.value : '';
                const searched = searchProducts(searchTerm);
                const intersection = filtered.filter(p => searched.includes(p));
                renderProducts(intersection, 'products-container');
            });
        }
        
       
        const sortSelect = document.getElementById('sort');
        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => {
                const category = categoryFilter ? categoryFilter.value : 'all';
                const searchTerm = searchInput ? searchInput.value : '';
                
                let filtered = category === 'all' ? products : filterProducts(category);
                if (searchTerm) {
                    filtered = searchProducts(searchTerm).filter(p => filtered.includes(p));
                }
                
                const sorted = sortProducts(filtered, e.target.value);
                renderProducts(sorted, 'products-container');
            });
        }
    }
    
    
    if (document.getElementById('product-detail')) {
        renderProductDetail();
    }
    

    if (document.getElementById('cart-items')) {
        renderCartItems();
        updateCartSummary();
    }
    
    
    if (document.getElementById('checkout-items')) {
        renderCheckoutItems();
        
   
        const form = document.getElementById('checkout-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                placeOrder();
            });
        }
        
        
        const isTesting = false; 
        if (isTesting && !localStorage.getItem('demo-filled')) {
            document.getElementById('name').value = 'John Doe';
            document.getElementById('email').value = 'john@example.com';
            document.getElementById('phone').value = '9876543210';
            document.getElementById('address').value = '123 Main Street, City Center';
            document.getElementById('city').value = 'Mumbai';
            document.getElementById('pincode').value = '400001';
            localStorage.setItem('demo-filled', 'true');
        }
    }
});

// Add CSS for new elements
const additionalStyles = `
/* Notification Styles */
.notification {
    position: fixed;
    top: 20px;
    right: 20px;
    background: white;
    color: #333;
    padding: 1rem 1.5rem;
    border-radius: 8px;
    box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    display: flex;
    align-items: center;
    gap: 10px;
    z-index: 10000;
    animation: slideIn 0.3s ease;
    max-width: 350px;
}

.notification.success {
    border-left: 4px solid #2ecc71;
}

.notification.error {
    border-left: 4px solid #e74c3c;
}

.notification.info {
    border-left: 4px solid #3498db;
}

.notification i {
    font-size: 1.2rem;
}

.notification.success i {
    color: #2ecc71;
}

.notification.error i {
    color: #e74c3c;
}

.notification.info i {
    color: #3498db;
}

.close-notification {
    background: none;
    border: none;
    color: #666;
    cursor: pointer;
    margin-left: auto;
    padding: 0;
    font-size: 0.9rem;
}

@keyframes slideIn {
    from {
        transform: translateX(100%);
        opacity: 0;
    }
    to {
        transform: translateX(0);
        opacity: 1;
    }
}

@keyframes slideOut {
    from {
        transform: translateX(0);
        opacity: 1;
    }
    to {
        transform: translateX(100%);
        opacity: 0;
    }
}

/* Product Card Enhancements */
.product-image-container {
    position: relative;
    overflow: hidden;
    border-radius: 8px 8px 0 0;
}

.stock-badge {
    position: absolute;
    top: 10px;
    right: 10px;
    background: #e74c3c;
    color: white;
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 0.8rem;
    font-weight: bold;
}

.product-category {
    color: #666;
    font-size: 0.9rem;
    margin: 5px 0;
}

.product-rating {
    color: #f39c12;
    margin: 8px 0;
}

.rating-text {
    color: #666;
    margin-left: 5px;
}

.product-actions {
    display: flex;
    gap: 10px;
    margin-top: 15px;
}

.view-details {
    flex: 1;
    background: #f8f9fa;
    color: #333;
    border: 1px solid #ddd;
}

.view-details:hover {
    background: #e9ecef;
}

.add-to-cart-btn:disabled {
    background: #95a5a6;
    cursor: not-allowed;
}

/* Product Detail Styles */
.detail-image-section {
    position: relative;
}

.product-badges {
    position: absolute;
    top: 15px;
    left: 15px;
    display: flex;
    gap: 10px;
}

.badge {
    padding: 5px 10px;
    border-radius: 4px;
    font-size: 0.9rem;
    font-weight: bold;
    color: white;
}

.badge.low-stock {
    background: #e74c3c;
}

.badge.top-rated {
    background: #f39c12;
}

.breadcrumb {
    color: #666;
    margin-bottom: 15px;
    font-size: 0.9rem;
}

.breadcrumb a {
    color: #3498db;
    text-decoration: none;
}

.breadcrumb a:hover {
    text-decoration: underline;
}

.detail-title {
    font-size: 2rem;
    margin: 10px 0;
    color: #2c3e50;
}

.detail-price {
    margin: 20px 0;
}

.current-price {
    font-size: 2rem;
    font-weight: bold;
    color: #e74c3c;
}

.original-price {
    font-size: 1.2rem;
    color: #666;
    text-decoration: line-through;
    margin-left: 10px;
}

.stock-info {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 15px 0;
    font-size: 1.1rem;
}

.in-stock {
    color: #2ecc71;
}

.out-of-stock {
    color: #e74c3c;
}

.product-features ul {
    list-style: none;
    padding: 0;
}

.product-features li {
    padding: 8px 0;
    display: flex;
    align-items: center;
    gap: 10px;
}

.product-features i {
    color: #2ecc71;
}

.quantity-control {
    margin: 25px 0;
}

.quantity-selector {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-top: 10px;
}

.qty-btn {
    width: 40px;
    height: 40px;
    border: 1px solid #ddd;
    background: white;
    font-size: 1.2rem;
    cursor: pointer;
    border-radius: 4px;
}

#detail-quantity {
    width: 60px;
    height: 40px;
    text-align: center;
    border: 1px solid #ddd;
    border-radius: 4px;
}

.max-stock {
    color: #666;
    font-size: 0.9rem;
    margin-top: 5px;
}

.action-buttons {
    display: flex;
    gap: 15px;
    margin: 25px 0;
}

.primary-btn {
    flex: 2;
    background: #3498db;
}

.secondary-btn {
    flex: 1;
    background: #f8f9fa;
    color: #333;
    border: 1px solid #ddd;
}

.secondary-btn:hover {
    background: #e9ecef;
}

.delivery-info {
    background: #f8f9fa;
    padding: 20px;
    border-radius: 8px;
    margin-top: 30px;
}

.info-item {
    display: flex;
    align-items: center;
    gap: 15px;
    margin-bottom: 15px;
}

.info-item i {
    font-size: 1.5rem;
    color: #3498db;
}

/* Cart Page Enhancements */
.empty-cart {
    text-align: center;
    padding: 50px 20px;
}

.empty-cart i {
    font-size: 4rem;
    color: #ddd;
    margin-bottom: 20px;
}

.empty-cart h3 {
    color: #666;
    margin-bottom: 10px;
}

.cart-item {
    display: grid;
    grid-template-columns: auto 1fr auto;
    gap: 20px;
    padding: 20px;
    border-bottom: 1px solid #eee;
    align-items: start;
}

.cart-item-image {
    width: 100px;
    height: 100px;
}

.cart-item-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 8px;
}

.cart-item-details {
    flex: 1;
}

.cart-item-title {
    margin: 0 0 10px 0;
    color: #2c3e50;
}

.cart-item-price {
    color: #e74c3c;
    font-weight: bold;
    font-size: 1.2rem;
    margin: 5px 0;
}

.cart-item-stock {
    color: #666;
    font-size: 0.9rem;
    margin: 5px 0;
}

.cart-item-quantity {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-top: 15px;
}

.cart-item-quantity .qty-btn {
    width: 35px;
    height: 35px;
}

.qty-value {
    min-width: 30px;
    text-align: center;
    font-weight: bold;
}

.cart-item-actions {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 15px;
}

.item-total {
    font-size: 1.3rem;
    font-weight: bold;
    color: #2c3e50;
}

.remove-btn {
    background: none;
    border: none;
    color: #e74c3c;
    cursor: pointer;
    font-size: 1.2rem;
    padding: 5px;
}

/* Checkout Page Styles */
.checkout-item {
    padding: 15px 0;
    border-bottom: 1px solid #eee;
}

.checkout-item-info {
    display: flex;
    justify-content: space-between;
}

.checkout-item-name {
    color: #2c3e50;
}

.checkout-item-price {
    font-weight: bold;
    color: #e74c3c;
}

/* Modal Styles */
.modal-content {
    max-width: 500px;
    width: 90%;
}

.success-icon {
    font-size: 4rem;
    color: #2ecc71;
    margin: 20px 0;
}

/* Responsive Design */
@media (max-width: 768px) {
    .product-detail {
        grid-template-columns: 1fr;
        gap: 20px;
    }
    
    .cart-item {
        grid-template-columns: 1fr;
        text-align: center;
    }
    
    .cart-item-actions {
        align-items: center;
    }
    
    .action-buttons {
        flex-direction: column;
    }
    
    .checkout-container {
        grid-template-columns: 1fr;
    }
    
    .product-actions {
        flex-direction: column;
    }
    
    .notification {
        left: 20px;
        right: 20px;
        max-width: none;
    }
}
`;


if (!document.querySelector('#additional-styles')) {
    const styleSheet = document.createElement('style');
    styleSheet.id = 'additional-styles';
    styleSheet.textContent = additionalStyles;
    document.head.appendChild(styleSheet);
}


window.addEventListener('load', function() {
    updateCartCount();
    
   
    document.body.classList.add('loaded');
    

    document.querySelectorAll('[title]').forEach(el => {
        el.addEventListener('mouseenter', function(e) {
            
        });
    });
});