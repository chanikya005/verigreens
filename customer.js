// Customer Panel Implementation
function loadCustomerPanel() {
    const panelContent = document.getElementById('panelContent');
    
    panelContent.innerHTML = `
        <!-- Customer Alerts Section -->
        <div class="glassmorphism rounded-xl p-4 mb-6">
            <h3 class="text-lg font-bold text-white mb-3 flex items-center">
                <i class="fas fa-bell text-blue-400 mr-2"></i>
                Customer Alerts & Notifications
            </h3>
            <div id="customerAlerts" class="space-y-2">
                <!-- Customer-specific alerts will appear here -->
            </div>
        </div>
        
        <div class="mb-20">
            <!-- Search and Filters -->
            <div class="glassmorphism rounded-xl p-6 mb-6">
                <div class="flex flex-col lg:flex-row gap-4">
                    <div class="flex-1">
                        <div class="relative">
                            <input type="text" id="searchInput" placeholder="Search for fresh produce..." 
                                class="w-full pl-10 pr-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500">
                            <i class="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                        </div>
                    </div>
                    
                    <div class="flex gap-2">
                        <select id="categoryFilter" class="px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500">
                            <option value="">All Categories</option>
                            <option value="Grains">Grains</option>
                            <option value="Vegetables">Vegetables</option>
                            <option value="Fruits">Fruits</option>
                            <option value="Dairy">Dairy</option>
                            <option value="Herbs">Herbs</option>
                            <option value="Spices">Spices</option>
                        </select>
                        
                        <select id="sortBy" class="px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500">
                            <option value="newest">Newest First</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="name">Name: A-Z</option>
                        </select>
                    </div>
                </div>
            </div>
            
            <!-- Products Grid -->
            <div id="productsGrid" class="products-grid mb-6">
                <!-- Products will be loaded here -->
            </div>
        </div>
        
        <!-- Shopping Cart Drawer -->
        <div id="cartDrawer" class="fixed right-0 top-0 h-full w-96 bg-black/90 backdrop-blur-lg transform translate-x-full transition-transform duration-300 z-40">
            <div class="p-6 h-full flex flex-col">
                <div class="flex justify-between items-center mb-6">
                    <h3 class="text-xl font-bold text-white flex items-center">
                        <i class="fas fa-shopping-cart mr-2 emerald-green"></i>
                        Your Cart
                        <span id="cartCount" class="ml-2 px-2 py-1 bg-emerald-500 text-white text-xs rounded-full">0</span>
                    </h3>
                    <button onclick="toggleCart()" class="text-gray-400 hover:text-white btn-scale">
                        <i class="fas fa-times text-xl"></i>
                    </button>
                </div>
                
                <div id="cartItems" class="flex-1 overflow-y-auto space-y-3">
                    <!-- Cart items will be loaded here -->
                </div>
                
                <div class="border-t border-white/20 pt-4 mt-4">
                    <div class="flex justify-between items-center mb-4">
                        <span class="text-white font-semibold">Total:</span>
                        <span id="cartTotal" class="text-xl font-bold text-emerald-400">₹0</span>
                    </div>
                    
                    <button onclick="checkout()" class="w-full nature-tech-gradient text-white font-semibold py-3 rounded-lg btn-scale hover:opacity-90 transition-opacity">
                        <i class="fas fa-credit-card mr-2"></i>Checkout
                    </button>
                </div>
            </div>
        </div>
        
        <!-- Traceability Modal -->
        <div id="traceabilityModal" class="fixed inset-0 bg-black/50 backdrop-blur-sm hidden z-50 flex items-center justify-center p-4">
            <div class="glassmorphism rounded-xl p-6 max-w-3xl w-full max-h-[90vh] overflow-y-auto">
                <div class="flex justify-between items-center mb-6">
                    <h3 class="text-2xl font-bold text-white flex items-center">
                        <i class="fas fa-certificate mr-3 emerald-green"></i>
                        Product Traceability
                    </h3>
                    <button onclick="closeTraceabilityModal()" class="text-gray-400 hover:text-white btn-scale">
                        <i class="fas fa-times text-xl"></i>
                    </button>
                </div>
                
                <div id="traceabilityContent">
                    <!-- Traceability details will be loaded here -->
                </div>
            </div>
        </div>
        
        <!-- Live Tracking Drawer -->
        <div id="trackingDrawer" class="fixed right-0 top-0 h-full w-96 bg-black/90 backdrop-blur-lg transform translate-x-full transition-transform duration-300 z-40">
            <div class="p-6 h-full flex flex-col">
                <div class="flex justify-between items-center mb-6">
                    <h3 class="text-xl font-bold text-white flex items-center">
                        <i class="fas fa-map-marked-alt mr-2 emerald-green"></i>
                        Live Tracking
                    </h3>
                    <button onclick="toggleTracking()" class="text-gray-400 hover:text-white btn-scale">
                        <i class="fas fa-times text-xl"></i>
                    </button>
                </div>
                
                <div id="trackingContent" class="flex-1 overflow-y-auto">
                    <!-- Tracking content will be loaded here -->
                </div>
            </div>
        </div>
        
        <!-- Floating Cart Button -->
        <button onclick="toggleCart()" class="fixed bottom-24 right-6 w-14 h-14 bg-emerald-500 text-white rounded-full shadow-lg btn-scale hover:bg-emerald-600 transition-colors z-30 flex items-center justify-center">
            <i class="fas fa-shopping-cart"></i>
            <span id="floatingCartCount" class="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">0</span>
        </button>
    `;
    
    // Initialize customer panel
    initializeCustomerPanel();
    
    // Load products
    loadProducts();
    
    // Load cart
    loadCart();
    
    // Start customer alerts monitoring
    startCustomerAlerts();
}

function startCustomerAlerts() {
    // Monitor for customer-specific events and show alerts
    setInterval(() => {
        const customer = VeriFarmState.currentUser;
        if (!customer || customer.role !== 'customer') return;
        
        const alerts = document.getElementById('customerAlerts');
        if (!alerts) return;
        
        // Check for recent orders
        const customerOrders = VeriFarmState.getOrdersByCustomer(customer.id);
        const recentOrders = customerOrders.filter(order => 
            new Date(order.createdAt) > new Date(Date.now() - 300000) // Within last 5 minutes
        );
        
        if (recentOrders.length > 0) {
            const latestOrder = recentOrders[recentOrders.length - 1];
            alerts.innerHTML = `
                <div class="bg-blue-500/20 border border-blue-500/30 rounded-lg p-3 flex items-center">
                    <i class="fas fa-shopping-bag text-blue-400 mr-2"></i>
                    <div>
                        <p class="text-white font-medium">🛒 New Order Placed!</p>
                        <p class="text-blue-300 text-sm">Your order for ${latestOrder.items.length} items (₹${latestOrder.totalAmount}) is being prepared</p>
                    </div>
                </div>
            `;
            
            // Auto-hide after 5 seconds
            setTimeout(() => {
                alerts.innerHTML = '<!-- Customer-specific alerts will appear here -->';
            }, 5000);
        }
    }, 4000); // Check every 4 seconds
}

function initializeCustomerPanel() {
    // Add event listeners
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const sortBy = document.getElementById('sortBy');
    
    if (searchInput) {
        searchInput.addEventListener('input', debounce(() => loadProducts(), 300));
    }
    
    if (categoryFilter) {
        categoryFilter.addEventListener('change', () => loadProducts());
    }
    
    if (sortBy) {
        sortBy.addEventListener('change', () => loadProducts());
    }
}

function loadProducts() {
    const container = document.getElementById('productsGrid');
    if (!container) return;
    
    let products = VeriFarmState.verifiedProducts;
    
    // Apply filters
    const searchTerm = document.getElementById('searchInput')?.value.toLowerCase() || '';
    const category = document.getElementById('categoryFilter')?.value || '';
    
    if (searchTerm) {
        products = products.filter(p => 
            p.name.toLowerCase().includes(searchTerm) ||
            p.description.toLowerCase().includes(searchTerm) ||
            p.farmerName.toLowerCase().includes(searchTerm)
        );
    }
    
    if (category) {
        products = products.filter(p => p.category === category);
    }
    
    // Apply sorting
    const sortByValue = document.getElementById('sortBy')?.value || 'newest';
    
    switch(sortByValue) {
        case 'price-low':
            products.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            products.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            products.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'newest':
        default:
            products.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
    
    if (products.length === 0) {
        container.innerHTML = `
            <div class="col-span-full text-center py-12">
                <i class="fas fa-inbox text-6xl text-gray-400 mb-4"></i>
                <p class="text-gray-400 text-lg">No products found</p>
                <p class="text-gray-500 text-sm mt-2">Try adjusting your filters or search terms</p>
            </div>
        `;
        return;
    }
    
    container.className = 'products-grid';
    
    container.innerHTML = products.map((product, index) => `
        <div class="glassmorphism card product-card overflow-hidden hover:transform hover:scale-105 transition-all duration-300 stagger-in" style="animation-delay: ${index * 0.1}s">
            <div class="relative">
                <div class="product-image bg-gradient-to-br from-emerald-500/20 to-green-600/20 flex items-center justify-center">
                    <i class="fas fa-leaf text-6xl text-emerald-400/50"></i>
                </div>
                <div class="absolute top-2 right-2">
                    <span class="px-2 py-1 bg-emerald-500/20 text-emerald-400 text-xs rounded-full flex items-center verified-glow">
                        <i class="fas fa-check-circle mr-1"></i>Verified
                    </span>
                </div>
            </div>
            
            <div class="p-4 flex flex-col flex-1">
                <div class="flex-1">
                    <h4 class="text-white font-semibold text-lg mb-2 card-title">${product.name}</h4>
                    <p class="text-gray-400 text-sm mb-3 card-text">${product.description}</p>
                    
                    <div class="space-y-2 mb-4">
                        <div class="flex justify-between text-sm">
                            <span class="text-gray-400">Farmer:</span>
                            <span class="text-white">${product.farmerName}</span>
                        </div>
                        <div class="flex justify-between text-sm">
                            <span class="text-gray-400">Category:</span>
                            <span class="text-white">${product.category}</span>
                        </div>
                        <div class="flex justify-between text-sm">
                            <span class="text-gray-400">Available:</span>
                            <span class="text-white">${product.quantity}${product.unit}</span>
                        </div>
                        <div class="flex justify-between text-lg">
                            <span class="text-gray-400">Price:</span>
                            <span class="text-emerald-400 font-bold">${formatCurrency(product.price)}/${product.unit}</span>
                        </div>
                    </div>
                </div>
                
                <div class="card-actions flex gap-2">
                    <button onclick="addToCart('${product.id}')" 
                        class="flex-1 px-3 py-2 bg-emerald-500/20 text-emerald-400 rounded-lg text-sm btn-scale hover:bg-emerald-500/30 transition-colors input-glow">
                        <i class="fas fa-cart-plus mr-1"></i>Add to Cart
                    </button>
                    <button onclick="showTraceability('${product.id}')" 
                        class="px-3 py-2 bg-blue-500/20 text-blue-400 rounded-lg text-sm btn-scale hover:bg-blue-500/30 transition-colors">
                        <i class="fas fa-qrcode"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function addToCart(productId) {
    const product = VeriFarmState.verifiedProducts.find(p => p.id === productId);
    if (!product) return;
    
    let cart = JSON.parse(localStorage.getItem('customerCart') || '[]');
    
    const existingItem = cart.find(item => item.productId === productId);
    
    if (existingItem) {
        if (existingItem.quantity < product.quantity) {
            existingItem.quantity += 1;
            showNotification('Added to cart!', 'success');
        } else {
            showNotification('Maximum available quantity reached', 'warning');
        }
    } else {
        cart.push({
            productId,
            name: product.name,
            price: product.price,
            farmerName: product.farmerName,
            quantity: 1,
            maxQuantity: product.quantity,
            unit: product.unit
        });
        showNotification('Added to cart!', 'success');
    }
    
    localStorage.setItem('customerCart', JSON.stringify(cart));
    loadCart();
}

function loadCart() {
    const cart = JSON.parse(localStorage.getItem('customerCart') || '[]');
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const floatingCartCount = document.getElementById('floatingCartCount');
    const cartTotal = document.getElementById('cartTotal');
    
    if (!cartItems) return;
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    if (cartCount) cartCount.textContent = totalItems;
    if (floatingCartCount) floatingCartCount.textContent = totalItems;
    if (cartTotal) cartTotal.textContent = formatCurrency(totalPrice);
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="text-center py-8">
                <i class="fas fa-shopping-cart text-4xl text-gray-400 mb-3"></i>
                <p class="text-gray-400">Your cart is empty</p>
            </div>
        `;
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="bg-white/5 rounded-lg p-3">
            <div class="flex justify-between items-start mb-2">
                <div>
                    <h5 class="text-white font-medium">${item.name}</h5>
                    <p class="text-gray-400 text-sm">${item.farmerName}</p>
                </div>
                <button onclick="removeFromCart('${item.productId}')" class="text-red-400 hover:text-red-300 btn-scale">
                    <i class="fas fa-trash text-sm"></i>
                </button>
            </div>
            
            <div class="flex justify-between items-center">
                <div class="flex items-center space-x-2">
                    <button onclick="updateCartQuantity('${item.productId}', -1)" 
                        class="w-6 h-6 bg-white/10 rounded text-white btn-scale hover:bg-white/20">-</button>
                    <span class="text-white w-8 text-center">${item.quantity}</span>
                    <button onclick="updateCartQuantity('${item.productId}', 1)" 
                        class="w-6 h-6 bg-white/10 rounded text-white btn-scale hover:bg-white/20">+</button>
                    <span class="text-gray-400 text-sm ml-2">${item.unit}</span>
                </div>
                <span class="text-emerald-400 font-medium">${formatCurrency(item.price * item.quantity)}</span>
            </div>
        </div>
    `).join('');
}

function updateCartQuantity(productId, change) {
    let cart = JSON.parse(localStorage.getItem('customerCart') || '[]');
    const item = cart.find(item => item.productId === productId);
    
    if (item) {
        const newQuantity = item.quantity + change;
        if (newQuantity > 0 && newQuantity <= item.maxQuantity) {
            item.quantity = newQuantity;
            localStorage.setItem('customerCart', JSON.stringify(cart));
            loadCart();
        } else if (newQuantity <= 0) {
            removeFromCart(productId);
        } else {
            showNotification('Maximum available quantity reached', 'warning');
        }
    }
}

function removeFromCart(productId) {
    let cart = JSON.parse(localStorage.getItem('customerCart') || '[]');
    cart = cart.filter(item => item.productId !== productId);
    localStorage.setItem('customerCart', JSON.stringify(cart));
    loadCart();
    showNotification('Removed from cart', 'info');
}

function toggleCart() {
    const cartDrawer = document.getElementById('cartDrawer');
    if (cartDrawer) {
        cartDrawer.classList.toggle('translate-x-full');
    }
}

function checkout() {
    const cart = JSON.parse(localStorage.getItem('customerCart') || '[]');
    
    if (cart.length === 0) {
        showNotification('Your cart is empty', 'warning');
        return;
    }
    
    const customer = VeriFarmState.currentUser;
    const orderItems = cart.map(item => ({
        productId: item.productId,
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        unit: item.unit
    }));
    
    const order = VeriFarmState.createOrder(customer.id, orderItems);
    
    // Clear cart
    localStorage.removeItem('customerCart');
    loadCart();
    toggleCart();
    
    showNotification(`Order placed successfully! Order #${order.id.slice(-3)}`, 'success');
}

function showTraceability(productId) {
    const product = VeriFarmState.products.find(p => p.id === productId);
    if (!product) return;
    
    const modal = document.getElementById('traceabilityModal');
    const content = document.getElementById('traceabilityContent');
    
    content.innerHTML = `
        <div class="space-y-6">
            <!-- Product Timeline -->
            <div>
                <h4 class="text-white font-semibold mb-4 flex items-center">
                    <i class="fas fa-route mr-2 emerald-green"></i>
                    Product Journey
                </h4>
                
                <div class="relative">
                    <div class="absolute left-4 top-0 bottom-0 w-0.5 bg-emerald-500/30"></div>
                    
                    <div class="space-y-6">
                        <div class="flex items-start space-x-4">
                            <div class="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
                                <i class="fas fa-seedling text-white text-xs"></i>
                            </div>
                            <div class="flex-1">
                                <h5 class="text-white font-medium">Cultivation Started</h5>
                                <p class="text-gray-400 text-sm">${product.location}</p>
                                <p class="text-gray-500 text-xs">${formatDate(product.harvestDate)}</p>
                            </div>
                        </div>
                        
                        <div class="flex items-start space-x-4">
                            <div class="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
                                <i class="fas fa-hand-holding-heart text-white text-xs"></i>
                            </div>
                            <div class="flex-1">
                                <h5 class="text-white font-medium">Harvested with Care</h5>
                                <p class="text-gray-400 text-sm">Hand-picked at peak freshness</p>
                                <p class="text-gray-500 text-xs">${formatDate(product.harvestDate)}</p>
                            </div>
                        </div>
                        
                        <div class="flex items-start space-x-4">
                            <div class="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
                                <i class="fas fa-upload text-white text-xs"></i>
                            </div>
                            <div class="flex-1">
                                <h5 class="text-white font-medium">Uploaded to VeriFarm</h5>
                                <p class="text-gray-400 text-sm">Quality documentation provided</p>
                                <p class="text-gray-500 text-xs">${formatDateTime(product.createdAt)}</p>
                            </div>
                        </div>
                        
                        <div class="flex items-start space-x-4">
                            <div class="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 verified-badge">
                                <i class="fas fa-check text-white text-xs"></i>
                            </div>
                            <div class="flex-1">
                                <h5 class="text-white font-medium">Verified by Admin</h5>
                                <p class="text-gray-400 text-sm">Quality checks passed</p>
                                <p class="text-gray-500 text-xs">${formatDateTime(product.verifiedAt)}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Farmer Information -->
            <div>
                <h4 class="text-white font-semibold mb-4 flex items-center">
                    <i class="fas fa-user-tie mr-2 emerald-green"></i>
                    Farmer Information
                </h4>
                
                <div class="bg-white/5 rounded-lg p-4">
                    <div class="flex items-center space-x-4 mb-4">
                        <div class="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center">
                            <i class="fas fa-user text-emerald-400 text-2xl"></i>
                        </div>
                        <div>
                            <h5 class="text-white font-medium text-lg">${product.farmerName}</h5>
                            <p class="text-gray-400">Certified Organic Farmer</p>
                            <div class="flex items-center space-x-2 mt-1">
                                <i class="fas fa-map-marker-alt text-gray-400 text-xs"></i>
                                <span class="text-gray-400 text-sm">${product.location}</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <span class="text-gray-400">Experience:</span>
                            <span class="text-white ml-2">10+ years</span>
                        </div>
                        <div>
                            <span class="text-gray-400">Farm Size:</span>
                            <span class="text-white ml-2">5 acres</span>
                        </div>
                        <div>
                            <span class="text-gray-400">Certification:</span>
                            <span class="text-white ml-2">Organic Certified</span>
                        </div>
                        <div>
                            <span class="text-gray-400">Rating:</span>
                            <span class="text-white ml-2">⭐ 4.8/5</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Quality Proof -->
            <div>
                <h4 class="text-white font-semibold mb-4 flex items-center">
                    <i class="fas fa-certificate mr-2 emerald-green"></i>
                    Quality Proof
                </h4>
                
                <div class="products-grid">
                    <div class="bg-white/5 rounded-lg p-4">
                        <h5 class="text-white font-medium mb-2">Video Evidence</h5>
                        <div class="bg-black/30 rounded-lg p-8 text-center">
                            <i class="fas fa-video text-emerald-400 text-3xl mb-2"></i>
                            <p class="text-gray-400 text-sm">${product.proof.video}</p>
                            <button class="mt-2 px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded text-sm btn-scale hover:bg-emerald-500/30">
                                <i class="fas fa-play mr-1"></i>Play Video
                            </button>
                        </div>
                    </div>
                    
                    <div class="bg-white/5 rounded-lg p-4">
                        <h5 class="text-white font-medium mb-2">Photo Gallery</h5>
                        <div class="grid grid-cols-3 gap-2">
                            ${product.proof.images.map((img, index) => `
                                <div class="bg-black/30 rounded-lg p-4 text-center">
                                    <i class="fas fa-image text-gray-400 text-lg"></i>
                                    <p class="text-gray-500 text-xs mt-1">Photo ${index + 1}</p>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
                
                <div class="mt-4 bg-white/5 rounded-lg p-4">
                    <h5 class="text-white font-medium mb-2">Cultivation Summary</h5>
                    <div class="bg-black/30 rounded p-3 text-sm text-gray-300 font-mono">
                        ${product.proof.summary.replace(/\n/g, '<br>')}
                    </div>
                </div>
            </div>
        </div>
    `;
    
    modal.classList.remove('hidden');
}

function closeTraceabilityModal() {
    document.getElementById('traceabilityModal').classList.add('hidden');
}

function toggleTracking() {
    const trackingDrawer = document.getElementById('trackingDrawer');
    if (trackingDrawer) {
        trackingDrawer.classList.toggle('translate-x-full');
        if (!trackingDrawer.classList.contains('translate-x-full')) {
            loadTrackingData();
        }
    }
}

function loadTrackingData() {
    const customer = VeriFarmState.currentUser;
    const customerOrders = VeriFarmState.getOrdersByCustomer(customer.id);
    const activeDeliveries = customerOrders
        .filter(order => order.status === 'assigned' || order.status === 'in_transit')
        .map(order => {
            const delivery = VeriFarmState.activeDeliveries.find(d => d.orderId === order.id);
            return { ...order, delivery };
        });
    
    const content = document.getElementById('trackingContent');
    if (!content) return;
    
    if (activeDeliveries.length === 0) {
        content.innerHTML = `
            <div class="text-center py-8">
                <i class="fas fa-truck text-4xl text-gray-400 mb-3"></i>
                <p class="text-gray-400">No active deliveries</p>
            </div>
        `;
        return;
    }
    
    content.innerHTML = activeDeliveries.map(order => `
        <div class="bg-white/5 rounded-lg p-4 mb-4">
            <div class="flex justify-between items-start mb-3">
                <div>
                    <h5 class="text-white font-medium">Order #${order.id.slice(-3)}</h5>
                    <p class="text-gray-400 text-sm">${formatDate(order.createdAt)}</p>
                </div>
                <span class="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded-full">
                    ${order.delivery?.status || 'Pending'}
                </span>
            </div>
            
            <div class="space-y-2">
                <div class="flex justify-between text-sm">
                    <span class="text-gray-400">Items:</span>
                    <span class="text-white">${order.items.length} products</span>
                </div>
                <div class="flex justify-between text-sm">
                    <span class="text-gray-400">Total:</span>
                    <span class="text-emerald-400">${formatCurrency(order.totalAmount)}</span>
                </div>
                <div class="flex justify-between text-sm">
                    <span class="text-gray-400">Est. Delivery:</span>
                    <span class="text-white">${order.delivery ? formatDateTime(order.delivery.estimatedDelivery) : 'Calculating...'}</span>
                </div>
            </div>
            
            ${order.delivery ? `
                <div class="mt-4 pt-4 border-t border-white/10">
                    <div class="flex items-center justify-between mb-2">
                        <span class="text-gray-400 text-sm">Delivery Progress</span>
                        <span class="text-emerald-400 text-sm">2 mins away</span>
                    </div>
                    <div class="w-full bg-white/20 rounded-full h-2">
                        <div class="bg-emerald-500 h-2 rounded-full transition-all duration-500" style="width: 75%"></div>
                    </div>
                </div>
            ` : ''}
        </div>
    `).join('');
}
