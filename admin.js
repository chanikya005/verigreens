// Admin Panel Implementation
function loadAdminPanel() {
    const panelContent = document.getElementById('panelContent');
    
    panelContent.innerHTML = `
        <div class="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-20">
            <!-- Verification Queue -->
            <div class="xl:col-span-2">
                <div class="glassmorphism rounded-xl p-6">
                    <h2 class="text-2xl font-bold text-white mb-6 flex items-center">
                        <i class="fas fa-clipboard-check mr-3 emerald-green"></i>
                        Verification Queue
                    </h2>
                    
                    <div class="mb-4 flex space-x-4">
                        <button onclick="filterProducts('all')" class="filter-btn px-4 py-2 rounded-lg bg-white/10 text-white btn-scale hover:bg-white/20 transition-colors" data-filter="all">
                            All Products
                        </button>
                        <button onclick="filterProducts('pending')" class="filter-btn px-4 py-2 rounded-lg bg-white/10 text-white btn-scale hover:bg-white/20 transition-colors" data-filter="pending">
                            Pending
                        </button>
                        <button onclick="filterProducts('verified')" class="filter-btn px-4 py-2 rounded-lg bg-white/10 text-white btn-scale hover:bg-white/20 transition-colors" data-filter="verified">
                            Verified
                        </button>
                        <button onclick="filterProducts('rejected')" class="filter-btn px-4 py-2 rounded-lg bg-white/10 text-white btn-scale hover:bg-white/20 transition-colors" data-filter="rejected">
                            Rejected
                        </button>
                    </div>
                    
                    <div id="verificationQueue" class="space-y-4">
                        <!-- Products will be loaded here -->
                    </div>
                </div>
            </div>
            
            <!-- Sidebar -->
            <div class="space-y-6">
                <!-- Admin Alerts Section -->
                <div class="glassmorphism rounded-xl p-6 mb-6">
                    <h3 class="text-lg font-bold text-white mb-4 flex items-center">
                        <i class="fas fa-shield-alt mr-2 text-red-400"></i>
                        Admin Alerts & Notifications
                    </h3>
                    <div id="adminAlerts" class="space-y-2">
                        <!-- Admin-specific alerts will appear here -->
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
                            <div class="text-2xl font-bold text-emerald-400" id="verifiedCount">0</div>
                            <div class="text-xs text-gray-300">Verified</div>
                        </div>
                        <div class="text-center">
                            <div class="text-2xl font-bold text-yellow-400" id="rejectedCount">0</div>
                            <div class="text-xs text-gray-300">Rejected</div>
                        </div>
                        <div class="text-center">
                            <div class="text-2xl font-bold text-blue-400" id="totalFarmers">0</div>
                            <div class="text-xs text-gray-300">Farmers</div>
                        </div>
                        <div class="text-center">
                            <div class="text-2xl font-bold text-purple-400" id="totalRevenue">₹0</div>
                            <div class="text-xs text-gray-300">Revenue</div>
                        </div>
                    </div>
                </div>
                
                <!-- Logistics Map -->
                <div class="glassmorphism rounded-xl p-6">
                    <h3 class="text-lg font-bold text-white mb-4 flex items-center">
                        <i class="fas fa-map-marked-alt mr-2 emerald-green"></i>
                        Live Logistics
                    </h3>
                    
                    <div id="logisticsMap" class="h-64 bg-white/5 rounded-lg mb-4 relative">
                        <!-- Map will be rendered here -->
                    </div>
                    
                    <div class="space-y-2">
                        <h4 class="text-white font-medium text-sm">Active Delivery Partners</h4>
                        <div id="deliveryPartnersList" class="space-y-2">
                            <!-- Delivery partners will be listed here -->
                        </div>
                    </div>
                </div>
                
                <!-- Recent Activity -->
                <div class="glassmorphism rounded-xl p-6">
                    <h3 class="text-lg font-bold text-white mb-4 flex items-center">
                        <i class="fas fa-history mr-2 emerald-green"></i>
                        Recent Activity
                    </h3>
                    
                    <div id="recentActivity" class="space-y-3">
                        <!-- Recent activities will be listed here -->
                    </div>
                </div>
            </div>
        </div>
        
        <!-- Product Detail Modal -->
        <div id="productModal" class="fixed inset-0 bg-black/50 backdrop-blur-sm hidden z-50 flex items-center justify-center p-4">
            <div class="glassmorphism rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div class="flex justify-between items-center mb-4">
                    <h3 class="text-xl font-bold text-white">Product Verification Details</h3>
                    <button onclick="closeProductModal()" class="text-gray-400 hover:text-white btn-scale">
                        <i class="fas fa-times text-xl"></i>
                    </button>
                </div>
                
                <div id="productModalContent">
                    <!-- Product details will be loaded here -->
                </div>
            </div>
        </div>
    `;
    
    // Load initial data
    loadVerificationQueue('all');
    updateAdminStats();
    loadDeliveryPartners();
    loadRecentActivity();
    initializeLogisticsMap();
}

function loadVerificationQueue(filter = 'all') {
    const container = document.getElementById('verificationQueue');
    if (!container) return;
    
    let products = VeriFarmState.products;
    
    if (filter !== 'all') {
        products = products.filter(p => p.status === filter);
    }
    
    // Sort by creation date (newest first)
    products.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    if (products.length === 0) {
        container.innerHTML = `
            <div class="text-center py-8">
                <i class="fas fa-inbox text-4xl text-gray-400 mb-3"></i>
                <p class="text-gray-400">No products found</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = products.map(product => `
        <div class="glassmorphism card rounded-lg p-4 border border-white/10 hover:border-emerald-500/50 transition-all product-card ${product.status === 'pending' ? 'pulse-animation' : ''}" data-product-id="${product.id}">
            <div class="flex justify-between items-start mb-3">
                <div class="flex-1">
                    <div class="flex items-center space-x-3 mb-2">
                        <h4 class="text-white font-semibold">${product.name}</h4>
                        <span class="px-2 py-1 rounded-full text-xs font-medium ${getStatusClass(product.status)}">
                            ${product.status.charAt(0).toUpperCase() + product.status.slice(1)}
                        </span>
                        ${product.status === 'verified' ? '<i class="fas fa-check-circle text-emerald-400 verified-badge"></i>' : ''}
                    </div>
                    <div class="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                        <div>
                            <span class="text-gray-400">Farmer:</span>
                            <span class="text-white ml-1">${product.farmerName}</span>
                        </div>
                        <div>
                            <span class="text-gray-400">Category:</span>
                            <span class="text-white ml-1">${product.category}</span>
                        </div>
                        <div>
                            <span class="text-gray-400">Quantity:</span>
                            <span class="text-white ml-1">${product.quantity}${product.unit}</span>
                        </div>
                        <div>
                            <span class="text-gray-400">Price:</span>
                            <span class="text-white ml-1">${formatCurrency(product.price)}/${product.unit}</span>
                        </div>
                    </div>
                    <p class="text-gray-300 text-sm mt-2">${product.description}</p>
                </div>
            </div>
            
            <div class="flex justify-between items-center">
                <div class="text-xs text-gray-400">
                    <i class="fas fa-calendar mr-1"></i>
                    Uploaded: ${formatDateTime(product.createdAt)}
                    ${product.verifiedAt ? `<br><i class="fas fa-check mr-1"></i> Verified: ${formatDateTime(product.verifiedAt)}` : ''}
                </div>
                
                <div class="flex space-x-2">
                    <button onclick="viewProductDetails('${product.id}')" 
                        class="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-lg text-sm btn-scale hover:bg-blue-500/30 transition-colors">
                        <i class="fas fa-eye mr-1"></i>View
                    </button>
                    
                    ${product.status === 'pending' ? `
                        <button onclick="approveProduct('${product.id}')" 
                            class="px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-lg text-sm btn-scale hover:bg-emerald-500/30 transition-colors">
                            <i class="fas fa-check mr-1"></i>Approve
                        </button>
                        <button onclick="rejectProduct('${product.id}')" 
                            class="px-3 py-1 bg-red-500/20 text-red-400 rounded-lg text-sm btn-scale hover:bg-red-500/30 transition-colors">
                            <i class="fas fa-times mr-1"></i>Reject
                        </button>
                    ` : ''}
                </div>
            </div>
        </div>
    `).join('');
    
    // Add stagger animation
    container.querySelectorAll('.product-card').forEach((el, index) => {
        el.style.animationDelay = `${index * 0.1}s`;
        el.classList.add('stagger-in');
    });
}

function viewProductDetails(productId) {
    const product = VeriFarmState.products.find(p => p.id === productId);
    if (!product) return;
    
    const modal = document.getElementById('productModal');
    const content = document.getElementById('productModalContent');
    
    content.innerHTML = `
        <div class="space-y-6">
            <!-- Basic Info -->
            <div>
                <h4 class="text-white font-semibold mb-3">Product Information</h4>
                <div class="grid grid-cols-2 gap-4 text-sm">
                    <div>
                        <span class="text-gray-400">Name:</span>
                        <span class="text-white ml-2">${product.name}</span>
                    </div>
                    <div>
                        <span class="text-gray-400">Category:</span>
                        <span class="text-white ml-2">${product.category}</span>
                    </div>
                    <div>
                        <span class="text-gray-400">Quantity:</span>
                        <span class="text-white ml-2">${product.quantity}${product.unit}</span>
                    </div>
                    <div>
                        <span class="text-gray-400">Price:</span>
                        <span class="text-white ml-2">${formatCurrency(product.price)}/${product.unit}</span>
                    </div>
                    <div>
                        <span class="text-gray-400">Location:</span>
                        <span class="text-white ml-2">${product.location}</span>
                    </div>
                    <div>
                        <span class="text-gray-400">Harvest Date:</span>
                        <span class="text-white ml-2">${formatDate(product.harvestDate)}</span>
                    </div>
                </div>
                <div class="mt-3">
                    <span class="text-gray-400">Description:</span>
                    <p class="text-white mt-1">${product.description}</p>
                </div>
            </div>
            
            <!-- Cultivation Proof -->
            <div>
                <h4 class="text-white font-semibold mb-3">Cultivation Proof</h4>
                <div class="space-y-3">
                    <div class="bg-white/5 rounded-lg p-3">
                        <span class="text-gray-400 text-sm">Video Evidence:</span>
                        <div class="flex items-center mt-2">
                            <i class="fas fa-video text-emerald-400 mr-2"></i>
                            <span class="text-white text-sm">${product.proof.video}</span>
                            <button class="ml-auto text-blue-400 text-sm hover:text-blue-300">
                                <i class="fas fa-play mr-1"></i>Play
                            </button>
                        </div>
                    </div>
                    
                    <div class="bg-white/5 rounded-lg p-3">
                        <span class="text-gray-400 text-sm">Photo Evidence:</span>
                        <div class="grid grid-cols-3 gap-2 mt-2">
                            ${product.proof.images.map((img, index) => `
                                <div class="bg-white/10 rounded-lg p-2 text-center">
                                    <i class="fas fa-image text-gray-400 text-2xl mb-1"></i>
                                    <p class="text-xs text-gray-300">Photo ${index + 1}</p>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    
                    <div class="bg-white/5 rounded-lg p-3">
                        <span class="text-gray-400 text-sm">Cultivation Summary:</span>
                        <div class="mt-2 p-3 bg-black/30 rounded text-sm text-white font-mono">
                            ${product.proof.summary.replace(/\n/g, '<br>')}
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Status Information -->
            <div>
                <h4 class="text-white font-semibold mb-3">Status Information</h4>
                <div class="grid grid-cols-2 gap-4 text-sm">
                    <div>
                        <span class="text-gray-400">Current Status:</span>
                        <span class="ml-2 px-2 py-1 rounded-full text-xs font-medium ${getStatusClass(product.status)}">
                            ${product.status.charAt(0).toUpperCase() + product.status.slice(1)}
                        </span>
                    </div>
                    <div>
                        <span class="text-gray-400">Uploaded:</span>
                        <span class="text-white ml-2">${formatDateTime(product.createdAt)}</span>
                    </div>
                    ${product.verifiedAt ? `
                        <div>
                            <span class="text-gray-400">Verified At:</span>
                            <span class="text-white ml-2">${formatDateTime(product.verifiedAt)}</span>
                        </div>
                        <div>
                            <span class="text-gray-400">Verified By:</span>
                            <span class="text-white ml-2">Admin</span>
                        </div>
                    ` : ''}
                    ${product.rejectionReason ? `
                        <div class="col-span-2">
                            <span class="text-gray-400">Rejection Reason:</span>
                            <p class="text-red-400 mt-1">${product.rejectionReason}</p>
                        </div>
                    ` : ''}
                </div>
            </div>
            
            <!-- Action Buttons -->
            ${product.status === 'pending' ? `
                <div class="flex space-x-3 pt-4 border-t border-white/10">
                    <button onclick="approveProduct('${product.id}'); closeProductModal();" 
                        class="flex-1 px-4 py-2 bg-emerald-500/20 text-emerald-400 rounded-lg btn-scale hover:bg-emerald-500/30 transition-colors">
                        <i class="fas fa-check mr-2"></i>Approve Product
                    </button>
                    <button onclick="rejectProduct('${product.id}'); closeProductModal();" 
                        class="flex-1 px-4 py-2 bg-red-500/20 text-red-400 rounded-lg btn-scale hover:bg-red-500/30 transition-colors">
                        <i class="fas fa-times mr-2"></i>Reject Product
                    </button>
                </div>
            ` : ''}
        </div>
    `;
    
    modal.classList.remove('hidden');
}

function closeProductModal() {
    document.getElementById('productModal').classList.add('hidden');
}

function approveProduct(productId) {
    const success = VeriFarmState.approveProduct(productId, VeriFarmState.currentUser.id);
    if (success) {
        showNotification('Product approved successfully!', 'success');
        loadVerificationQueue('all');
        updateAdminStats();
    } else {
        showNotification('Failed to approve product', 'error');
    }
}

function rejectProduct(productId) {
    const reason = prompt('Please provide a reason for rejection:');
    if (reason) {
        const success = VeriFarmState.rejectProduct(productId, reason);
        if (success) {
            showNotification('Product rejected', 'warning');
            loadVerificationQueue('all');
            updateAdminStats();
        } else {
            showNotification('Failed to reject product', 'error');
        }
    }
}

function filterProducts(filter) {
    // Update button styles
    document.querySelectorAll('.filter-btn').forEach(btn => {
        if (btn.dataset.filter === filter) {
            btn.classList.remove('bg-white/10');
            btn.classList.add('bg-emerald-500/20', 'text-emerald-400');
        } else {
            btn.classList.add('bg-white/10');
            btn.classList.remove('bg-emerald-500/20', 'text-emerald-400');
        }
    });
    
    loadVerificationQueue(filter);
}

function updateAdminStats() {
    const pending = VeriFarmState.products.filter(p => p.status === 'pending').length;
    const verified = VeriFarmState.products.filter(p => p.status === 'verified').length;
    const rejected = VeriFarmState.products.filter(p => p.status === 'rejected').length;
    const farmers = [...new Set(VeriFarmState.products.map(p => p.farmerId))].length;
    
    const elements = {
        pendingCount: pending,
        verifiedCount: verified,
        rejectedCount: rejected,
        totalFarmers: farmers
    };
    
    Object.entries(elements).forEach(([id, value]) => {
        const el = document.getElementById(id);
        if (el) el.textContent = value;
    });
}

function loadDeliveryPartners() {
    const container = document.getElementById('deliveryPartnersList');
    if (!container) return;
    
    container.innerHTML = VeriFarmState.deliveryPartners.map(partner => `
        <div class="flex items-center justify-between bg-white/5 rounded-lg p-2">
            <div class="flex items-center space-x-2">
                <div class="w-2 h-2 rounded-full ${partner.status === 'available' ? 'bg-emerald-400' : 'bg-yellow-400'}"></div>
                <div>
                    <p class="text-white text-sm font-medium">${partner.name}</p>
                    <p class="text-gray-400 text-xs">${partner.status}</p>
                </div>
            </div>
            <i class="fas fa-map-marker-alt text-gray-400 text-xs"></i>
        </div>
    `).join('');
}

function loadRecentActivity() {
    const container = document.getElementById('recentActivity');
    if (!container) return;
    
    const recentLogs = VeriFarmState.systemLogs.slice(0, 5);
    
    if (recentLogs.length === 0) {
        container.innerHTML = '<p class="text-gray-400 text-sm">No recent activity</p>';
        return;
    }
    
    container.innerHTML = recentLogs.map(log => `
        <div class="flex items-start space-x-2">
            <i class="fas fa-circle text-emerald-400 text-xs mt-1"></i>
            <div>
                <p class="text-gray-300 text-sm">${log.message}</p>
                <p class="text-gray-500 text-xs">${log.timestamp}</p>
            </div>
        </div>
    `).join('');
}

function initializeLogisticsMap() {
    const mapContainer = document.getElementById('logisticsMap');
    if (!mapContainer) return;
    
    // Create a simple SVG map representation
    mapContainer.innerHTML = `
        <svg class="w-full h-full" viewBox="0 0 400 200">
            <!-- Simple map background -->
            <rect width="400" height="200" fill="#1a1a2e" opacity="0.5"/>
            
            <!-- Grid lines -->
            <g stroke="#ffffff" stroke-width="0.5" opacity="0.1">
                <line x1="0" y1="50" x2="400" y2="50"/>
                <line x1="0" y1="100" x2="400" y2="100"/>
                <line x1="0" y1="150" x2="400" y2="150"/>
                <line x1="100" y1="0" x2="100" y2="200"/>
                <line x1="200" y1="0" x2="200" y2="200"/>
                <line x1="300" y1="0" x2="300" y2="200"/>
            </g>
            
            <!-- Delivery partner locations -->
            ${VeriFarmState.deliveryPartners.map((partner, index) => {
                const x = 50 + (index * 120);
                const y = 50 + (index * 30);
                const color = partner.status === 'available' ? '#10B981' : '#F59E0B';
                
                return `
                    <g class="delivery-marker" data-partner="${partner.id}">
                        <circle cx="${x}" cy="${y}" r="8" fill="${color}" opacity="0.8">
                            <animate attributeName="r" values="8;12;8" dur="2s" repeatCount="indefinite"/>
                            <animate attributeName="opacity" values="0.8;0.4;0.8" dur="2s" repeatCount="indefinite"/>
                        </circle>
                        <text x="${x}" y="${y - 12}" fill="white" font-size="10" text-anchor="middle">${partner.name.split(' ')[0]}</text>
                    </g>
                `;
            }).join('')}
            
            <!-- Active delivery routes -->
            ${VeriFarmState.activeDeliveries.map((delivery, index) => {
                const startX = 50 + (index * 100);
                const startY = 100;
                const endX = startX + 80;
                const endY = 80;
                
                return `
                    <g>
                        <line x1="${startX}" y1="${startY}" x2="${endX}" y2="${endY}" 
                            stroke="#10B981" stroke-width="2" opacity="0.6" stroke-dasharray="5,5">
                            <animate attributeName="stroke-dashoffset" values="0;10" dur="1s" repeatCount="indefinite"/>
                        </line>
                        <circle cx="${endX}" cy="${endY}" r="4" fill="#EF4444"/>
                    </g>
                `;
            }).join('')}
        </svg>
    `;
}
