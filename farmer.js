// Farmer Panel Implementation
function loadFarmerPanel() {
    const panelContent = document.getElementById('panelContent');
    const farmer = VeriFarmState.currentUser;
    
    panelContent.innerHTML = `
        <!-- Farmer Alerts Section -->
        <div class="glassmorphism rounded-xl p-4 mb-6">
            <h3 class="text-lg font-bold text-white mb-3 flex items-center">
                <i class="fas fa-bell text-emerald-400 mr-2"></i>
                Farm Alerts & Notifications
            </h3>
            <div id="farmerAlerts" class="space-y-2">
                <!-- Farmer-specific alerts will appear here -->
            </div>
        </div>
        
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-20">
            <!-- Product Upload Form -->
            <div class="lg:col-span-2">
                <div class="glassmorphism rounded-xl p-6">
                    <h2 class="text-2xl font-bold text-white mb-6 flex items-center">
                        <i class="fas fa-seedling mr-3 emerald-green"></i>
                        Upload New Product
                    </h2>
                    
                    <form id="productUploadForm" class="space-y-4">
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label class="block text-white text-sm font-medium mb-2">Product Name</label>
                                <input type="text" id="productName" required
                                    class="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                    placeholder="e.g., Organic Spinach">
                            </div>
                            
                            <div>
                                <label class="block text-white text-sm font-medium mb-2">Category</label>
                                <select id="productCategory" required
                                    class="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500">
                                    <option value="">Select Category</option>
                                    <option value="Grains">Grains</option>
                                    <option value="Vegetables">Vegetables</option>
                                    <option value="Fruits">Fruits</option>
                                    <option value="Dairy">Dairy</option>
                                    <option value="Herbs">Herbs</option>
                                    <option value="Spices">Spices</option>
                                </select>
                            </div>
                            
                            <div>
                                <label class="block text-white text-sm font-medium mb-2">Quantity</label>
                                <input type="number" id="productQuantity" required min="1"
                                    class="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                    placeholder="e.g., 20">
                            </div>
                            
                            <div>
                                <label class="block text-white text-sm font-medium mb-2">Unit</label>
                                <select id="productUnit" required
                                    class="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500">
                                    <option value="kg">Kilograms (kg)</option>
                                    <option value="g">Grams (g)</option>
                                    <option value="liters">Liters</option>
                                    <option value="dozens">Dozens</option>
                                    <option value="pieces">Pieces</option>
                                </select>
                            </div>
                            
                            <div>
                                <label class="block text-white text-sm font-medium mb-2">Price per Unit (₹)</label>
                                <input type="number" id="productPrice" required min="1"
                                    class="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                    placeholder="e.g., 40">
                            </div>
                            
                            <div>
                                <label class="block text-white text-sm font-medium mb-2">Harvest Date</label>
                                <input type="date" id="harvestDate" required
                                    class="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500">
                            </div>
                        </div>
                        
                        <div>
                            <label class="block text-white text-sm font-medium mb-2">Farm Location</label>
                            <input type="text" id="farmLocation" required
                                class="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                placeholder="e.g., Pune, Maharashtra">
                        </div>
                        
                        <div>
                            <label class="block text-white text-sm font-medium mb-2">Description</label>
                            <textarea id="productDescription" rows="3" required
                                class="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                placeholder="Describe your product..."></textarea>
                        </div>
                        
                        <button type="submit" 
                            class="w-full nature-tech-gradient text-white font-semibold py-3 rounded-lg btn-scale hover:opacity-90 transition-opacity">
                            <i class="fas fa-upload mr-2"></i>Upload Product
                        </button>
                    </form>
                </div>
                
                <!-- Proof Engine Section -->
                <div class="glassmorphism rounded-xl p-6 mt-6">
                    <h3 class="text-xl font-bold text-white mb-4 flex items-center">
                        <i class="fas fa-certificate mr-3 emerald-green"></i>
                        Cultivation Proof
                    </h3>
                    
                    <div class="space-y-4">
                        <div>
                            <label class="block text-white text-sm font-medium mb-2">Upload Cultivation Video</label>
                            <div class="border-2 border-dashed border-white/30 rounded-lg p-6 text-center">
                                <i class="fas fa-video text-4xl text-gray-400 mb-3"></i>
                                <p class="text-gray-300 mb-2">Click to upload or drag and drop</p>
                                <input type="file" id="cultivationVideo" accept="video/*" class="hidden">
                                <button type="button" onclick="document.getElementById('cultivationVideo').click()"
                                    class="px-4 py-2 bg-white/10 rounded-lg text-white btn-scale hover:bg-white/20">
                                    Choose Video
                                </button>
                            </div>
                        </div>
                        
                        <div>
                            <label class="block text-white text-sm font-medium mb-2">Upload Photos</label>
                            <div class="grid grid-cols-3 gap-3">
                                <div class="border-2 border-dashed border-white/30 rounded-lg p-4 text-center">
                                    <i class="fas fa-camera text-2xl text-gray-400 mb-2"></i>
                                    <p class="text-xs text-gray-400">Photo 1</p>
                                    <input type="file" id="photo1" accept="image/*" class="hidden">
                                    <button type="button" onclick="document.getElementById('photo1').click()"
                                        class="text-xs text-emerald-400 hover:text-emerald-300">Upload</button>
                                </div>
                                <div class="border-2 border-dashed border-white/30 rounded-lg p-4 text-center">
                                    <i class="fas fa-camera text-2xl text-gray-400 mb-2"></i>
                                    <p class="text-xs text-gray-400">Photo 2</p>
                                    <input type="file" id="photo2" accept="image/*" class="hidden">
                                    <button type="button" onclick="document.getElementById('photo2').click()"
                                        class="text-xs text-emerald-400 hover:text-emerald-300">Upload</button>
                                </div>
                                <div class="border-2 border-dashed border-white/30 rounded-lg p-4 text-center">
                                    <i class="fas fa-camera text-2xl text-gray-400 mb-2"></i>
                                    <p class="text-xs text-gray-400">Photo 3</p>
                                    <input type="file" id="photo3" accept="image/*" class="hidden">
                                    <button type="button" onclick="document.getElementById('photo3').click()"
                                        class="text-xs text-emerald-400 hover:text-emerald-300">Upload</button>
                                </div>
                            </div>
                        </div>
                        
                        <div>
                            <label class="block text-white text-sm font-medium mb-2">Cultivation Summary (Markdown)</label>
                            <textarea id="cultivationSummary" rows="8"
                                class="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono text-sm"
                                placeholder="## Cultivation Summary

**Farm Location:** [Your farm location]
**Soil Type:** [Describe soil composition]
**Water Source:** [Irrigation method]
**Harvest Method:** [How you harvest]
**Quality Checks:** [Quality control measures]

**Additional Notes:**
[Add any other relevant information about your cultivation practices]"></textarea>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Sidebar -->
            <div class="space-y-6">
                <!-- Harvest Cycle Tracker -->
                <div class="glassmorphism rounded-xl p-6">
                    <h3 class="text-lg font-bold text-white mb-4 flex items-center">
                        <i class="fas fa-chart-line mr-2 emerald-green"></i>
                        Harvest Cycle Progress
                    </h3>
                    
                    <div class="space-y-3">
                        <div class="cycle-stage">
                            <div class="flex justify-between text-sm mb-1">
                                <span class="text-gray-300">Seeding</span>
                                <span class="text-emerald-400">100%</span>
                            </div>
                            <div class="w-full bg-white/20 rounded-full h-2">
                                <div class="bg-emerald-500 h-2 rounded-full" style="width: 100%"></div>
                            </div>
                        </div>
                        
                        <div class="cycle-stage">
                            <div class="flex justify-between text-sm mb-1">
                                <span class="text-gray-300">Growing</span>
                                <span class="text-emerald-400">100%</span>
                            </div>
                            <div class="w-full bg-white/20 rounded-full h-2">
                                <div class="bg-emerald-500 h-2 rounded-full" style="width: 100%"></div>
                            </div>
                        </div>
                        
                        <div class="cycle-stage">
                            <div class="flex justify-between text-sm mb-1">
                                <span class="text-gray-300">Harvesting</span>
                                <span class="text-yellow-400">75%</span>
                            </div>
                            <div class="w-full bg-white/20 rounded-full h-2">
                                <div class="bg-yellow-500 h-2 rounded-full" style="width: 75%"></div>
                            </div>
                        </div>
                        
                        <div class="cycle-stage">
                            <div class="flex justify-between text-sm mb-1">
                                <span class="text-gray-300">Processing</span>
                                <span class="text-gray-400">0%</span>
                            </div>
                            <div class="w-full bg-white/20 rounded-full h-2">
                                <div class="bg-gray-500 h-2 rounded-full" style="width: 0%"></div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- My Products -->
                <div class="glassmorphism rounded-xl p-6">
                    <h3 class="text-lg font-bold text-white mb-4 flex items-center">
                        <i class="fas fa-box mr-2 emerald-green"></i>
                        My Products
                    </h3>
                    
                    <div id="farmerProductsList" class="space-y-3">
                        <!-- Products will be loaded here -->
                    </div>
                </div>
                
                <!-- Quick Stats -->
                <div class="glassmorphism rounded-xl p-6">
                    <h3 class="text-lg font-bold text-white mb-4 flex items-center">
                        <i class="fas fa-chart-pie mr-2 emerald-green"></i>
                        Quick Stats
                    </h3>
                    
                    <div class="grid grid-cols-2 gap-4">
                        <div class="text-center">
                            <div class="text-2xl font-bold text-emerald-400" id="totalProducts">0</div>
                            <div class="text-xs text-gray-300">Total Products</div>
                        </div>
                        <div class="text-center">
                            <div class="text-2xl font-bold text-yellow-400" id="pendingProducts">0</div>
                            <div class="text-xs text-gray-300">Pending</div>
                        </div>
                        <div class="text-center">
                            <div class="text-2xl font-bold text-blue-400" id="verifiedProducts">0</div>
                            <div class="text-xs text-gray-300">Verified</div>
                        </div>
                        <div class="text-center">
                            <div class="text-2xl font-bold text-purple-400" id="totalRevenue">₹0</div>
                            <div class="text-xs text-gray-300">Revenue</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Initialize form handler
    initializeFarmerForm();
    
    // Load farmer's products
    loadFarmerProducts();
    
    // Update stats
    updateFarmerStats();
    
    // Start farmer alerts monitoring
    startFarmerAlerts();
}

function startFarmerAlerts() {
    // Monitor for farmer-specific events and show alerts
    setInterval(() => {
        const farmer = VeriFarmState.currentUser;
        if (!farmer || farmer.role !== 'farmer') return;
        
        const alerts = document.getElementById('farmerAlerts');
        if (!alerts) return;
        
        // Check for new approvals
        const farmerProducts = VeriFarmState.products.filter(p => p.farmerId === farmer.id);
        const recentApprovals = farmerProducts.filter(p => 
            p.status === 'verified' && 
            new Date(p.verifiedAt) > new Date(Date.now() - 60000) // Within last minute
        );
        
        if (recentApprovals.length > 0) {
            const latestProduct = recentApprovals[recentApprovals.length - 1];
            alerts.innerHTML = `
                <div class="bg-emerald-500/20 border border-emerald-500/30 rounded-lg p-3 flex items-center">
                    <i class="fas fa-check-circle text-emerald-400 mr-2"></i>
                    <div>
                        <p class="text-white font-medium">✅ Product Approved!</p>
                        <p class="text-emerald-300 text-sm">Your ${latestProduct.name} was approved and is now available in the marketplace</p>
                    </div>
                </div>
            `;
            
            // Auto-hide after 5 seconds
            setTimeout(() => {
                alerts.innerHTML = '<!-- Farmer-specific alerts will appear here -->';
            }, 5000);
        }
    }, 3000); // Check every 3 seconds
}

function initializeFarmerForm() {
    const form = document.getElementById('productUploadForm');
    if (form) {
        form.addEventListener('submit', handleProductUpload);
    }
    
    // Set today's date as default harvest date
    const harvestDateInput = document.getElementById('harvestDate');
    if (harvestDateInput) {
        harvestDateInput.valueAsDate = new Date();
    }
}

function handleProductUpload(e) {
    e.preventDefault();
    
    const farmer = VeriFarmState.currentUser;
    
    // Validate form data
    const productName = document.getElementById('productName').value;
    const productCategory = document.getElementById('productCategory').value;
    const productQuantity = parseInt(document.getElementById('productQuantity').value);
    const productPrice = parseInt(document.getElementById('productPrice').value);
    
    if (!productName || !productCategory || !productQuantity || !productPrice) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    // Show simulation notification
    showNotification('📤 Sending product to Admin for verification...', 'info');
    
    const product = {
        farmerId: farmer.id,
        farmerName: farmer.name,
        name: productName,
        category: productCategory,
        quantity: productQuantity,
        unit: document.getElementById('productUnit').value,
        price: productPrice,
        location: document.getElementById('farmLocation').value,
        harvestDate: document.getElementById('harvestDate').value,
        description: document.getElementById('productDescription').value,
        proof: {
            video: document.getElementById('cultivationVideo').files[0]?.name || 'demo_video.mp4',
            images: [
                document.getElementById('photo1').files[0]?.name || 'demo1.jpg',
                document.getElementById('photo2').files[0]?.name || 'demo2.jpg',
                document.getElementById('photo3').files[0]?.name || 'demo3.jpg'
            ].filter(Boolean),
            summary: document.getElementById('cultivationSummary').value || '## Cultivation Summary\n\n**Farm Location:** [Your farm location]\n**Soil Type:** Red soil with organic compost\n**Water Source:** Drip irrigation with filtered water\n**Harvest Method:** Hand-picked at peak freshness\n**Quality Checks:** Daily pest monitoring, soil testing every 15 days'
        }
    };
    
    // Simulate admin processing time
    setTimeout(() => {
        showNotification('📊 Admin is reviewing your product...', 'info');
    }, 2000);
    
    const newProduct = VeriFarmState.addProduct(product);
    
    if (newProduct) {
        showNotification('Product uploaded successfully! Awaiting admin verification.', 'success');
        loadFarmerProducts();
        updateFarmerStats();
    }
    
    // Reset form
    e.target.reset();
    document.getElementById('harvestDate').valueAsDate = new Date();
}

function loadFarmerProducts() {
    const farmer = VeriFarmState.currentUser;
    const farmerProducts = VeriFarmState.products.filter(p => p.farmerId === farmer.id);
    const container = document.getElementById('farmerProductsList');
    
    if (!container) return;
    
    if (farmerProducts.length === 0) {
        container.innerHTML = '<p class="text-gray-400 text-sm">No products uploaded yet</p>';
        return;
    }
    
    container.innerHTML = farmerProducts.map(product => `
        <div class="glassmorphism card rounded-lg p-3 border border-white/10 hover:border-emerald-500/50 transition-colors stagger-in">
            <div class="flex justify-between items-start mb-2">
                <div>
                    <h4 class="text-white font-medium text-sm card-title">${product.name}</h4>
                    <p class="text-gray-400 text-xs">${product.quantity}${product.unit} • ${formatCurrency(product.price)}/${product.unit}</p>
                </div>
                <span class="px-2 py-1 rounded-full text-xs font-medium ${getStatusClass(product.status)}">
                    ${product.status.charAt(0).toUpperCase() + product.status.slice(1)}
                </span>
            </div>
            <div class="flex justify-between items-center">
                <span class="text-gray-400 text-xs">${formatDate(product.harvestDate)}</span>
                ${product.status === 'verified' ? 
                    '<i class="fas fa-check-circle text-emerald-400 text-xs"></i>' : 
                    '<i class="fas fa-clock text-yellow-400 text-xs"></i>'
                }
            </div>
        </div>
    `).join('');
    
    // Add stagger animation
    container.querySelectorAll('.stagger-in').forEach((el, index) => {
        el.style.animationDelay = `${index * 0.1}s`;
    });
}

function updateFarmerStats() {
    const farmer = VeriFarmState.currentUser;
    const farmerProducts = VeriFarmState.products.filter(p => p.farmerId === farmer.id);
    
    const totalProducts = farmerProducts.length;
    const pendingProducts = farmerProducts.filter(p => p.status === 'pending').length;
    const verifiedProducts = farmerProducts.filter(p => p.status === 'verified').length;
    
    // Calculate potential revenue from verified products
    const totalRevenue = farmerProducts
        .filter(p => p.status === 'verified')
        .reduce((sum, p) => sum + (p.quantity * p.price), 0);
    
    // Update DOM
    const totalEl = document.getElementById('totalProducts');
    const pendingEl = document.getElementById('pendingProducts');
    const verifiedEl = document.getElementById('verifiedProducts');
    const revenueEl = document.getElementById('totalRevenue');
    
    if (totalEl) totalEl.textContent = totalProducts;
    if (pendingEl) pendingEl.textContent = pendingProducts;
    if (verifiedEl) verifiedEl.textContent = verifiedProducts;
    if (revenueEl) revenueEl.textContent = formatCurrency(totalRevenue);
}

function getStatusClass(status) {
    const classes = {
        pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
        verified: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
        rejected: 'bg-red-500/20 text-red-400 border-red-500/30'
    };
    return classes[status] || 'bg-gray-500/20 text-gray-400 border-gray-500/30';
}
