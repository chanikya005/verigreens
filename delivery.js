// Delivery Panel Implementation
function loadDeliveryPanel() {
    const panelContent = document.getElementById('panelContent');
    const deliveryPartner = VeriFarmState.currentUser;
    
    panelContent.innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-20">
            <!-- Job Board -->
            <div class="lg:col-span-2">
                <div class="glassmorphism rounded-xl p-6">
                    <h2 class="text-2xl font-bold text-white mb-6 flex items-center">
                        <i class="fas fa-clipboard-list mr-3 emerald-green"></i>
                        Delivery Job Board
                    </h2>
                    
                    <div class="mb-4 flex space-x-4">
                        <button onclick="filterOrders('available')" class="filter-btn px-4 py-2 rounded-lg bg-emerald-500/20 text-emerald-400 btn-scale hover:bg-emerald-500/30 transition-colors" data-filter="available">
                            Available Orders
                        </button>
                        <button onclick="filterOrders('active')" class="filter-btn px-4 py-2 rounded-lg bg-white/10 text-white btn-scale hover:bg-white/20 transition-colors" data-filter="active">
                            Active Deliveries
                        </button>
                        <button onclick="filterOrders('completed')" class="filter-btn px-4 py-2 rounded-lg bg-white/10 text-white btn-scale hover:bg-white/20 transition-colors" data-filter="completed">
                            Completed
                        </button>
                    </div>
                    
                    <div id="jobBoard" class="space-y-4">
                        <!-- Orders will be loaded here -->
                    </div>
                </div>
            </div>
            
            <!-- Sidebar -->
            <div class="space-y-6">
                <!-- Profile Status -->
                <div class="glassmorphism rounded-xl p-6">
                    <h3 class="text-lg font-bold text-white mb-4 flex items-center">
                        <i class="fas fa-user-circle mr-2 emerald-green"></i>
                        Delivery Profile
                    </h3>
                    
                    <div class="text-center mb-4">
                        <div class="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                            <i class="fas fa-motorcycle text-emerald-400 text-3xl"></i>
                        </div>
                        <h4 class="text-white font-semibold">${deliveryPartner.name}</h4>
                        <span class="px-2 py-1 bg-emerald-500/20 text-emerald-400 text-xs rounded-full">
                            Available
                        </span>
                    </div>
                    
                    <div class="space-y-3 text-sm">
                        <div class="flex justify-between">
                            <span class="text-gray-400">Phone:</span>
                            <span class="text-white">${deliveryPartner.phone || '+91-9876543210'}</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-gray-400">Rating:</span>
                            <span class="text-white">⭐ 4.7/5</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-gray-400">Total Deliveries:</span>
                            <span class="text-white" id="totalDeliveries">0</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-gray-400">Earnings Today:</span>
                            <span class="text-emerald-400" id="earningsToday">₹0</span>
                        </div>
                    </div>
                </div>
                
                <!-- GPS Simulation -->
                <div class="glassmorphism rounded-xl p-6">
                    <h3 class="text-lg font-bold text-white mb-4 flex items-center">
                        <i class="fas fa-map-marked-alt mr-2 emerald-green"></i>
                        GPS Simulation
                    </h3>
                    
                    <div id="gpsMap" class="h-48 bg-white/5 rounded-lg mb-4 relative">
                        <!-- GPS map will be rendered here -->
                    </div>
                    
                    <div class="space-y-2">
                        <div class="flex justify-between text-sm">
                            <span class="text-gray-400">Current Location:</span>
                            <span class="text-white" id="currentLocation">Delhi, India</span>
                        </div>
                        <div class="flex justify-between text-sm">
                            <span class="text-gray-400">Speed:</span>
                            <span class="text-white" id="currentSpeed">0 km/h</span>
                        </div>
                        <div class="flex justify-between text-sm">
                            <span class="text-gray-400">Distance Today:</span>
                            <span class="text-white" id="distanceToday">0 km</span>
                        </div>
                    </div>
                </div>
                
                <!-- Quick Stats -->
                <div class="glassmorphism rounded-xl p-6">
                    <h3 class="text-lg font-bold text-white mb-4 flex items-center">
                        <i class="fas fa-chart-line mr-2 emerald-green"></i>
                        Today's Stats
                    </h3>
                    
                    <div class="grid grid-cols-2 gap-4">
                        <div class="text-center">
                            <div class="text-2xl font-bold text-emerald-400" id="ordersCompleted">0</div>
                            <div class="text-xs text-gray-300">Completed</div>
                        </div>
                        <div class="text-center">
                            <div class="text-2xl font-bold text-blue-400" id="avgDeliveryTime">0m</div>
                            <div class="text-xs text-gray-300">Avg Time</div>
                        </div>
                        <div class="text-center">
                            <div class="text-2xl font-bold text-yellow-400" id="fuelSaved">0L</div>
                            <div class="text-xs text-gray-300">Fuel Saved</div>
                        </div>
                        <div class="text-center">
                            <div class="text-2xl font-bold text-purple-400" id="co2Reduced">0kg</div>
                            <div class="text-xs text-gray-300">CO₂ Reduced</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <!-- Delivery Progress Modal -->
        <div id="deliveryModal" class="fixed inset-0 bg-black/50 backdrop-blur-sm hidden z-50 flex items-center justify-center p-4">
            <div class="glassmorphism rounded-xl p-6 max-w-md w-full">
                <div class="text-center">
                    <div class="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <i class="fas fa-motorcycle text-emerald-400 text-3xl animate-pulse"></i>
                    </div>
                    
                    <h3 class="text-xl font-bold text-white mb-2">Delivery in Progress</h3>
                    <p class="text-gray-400 mb-6">Order #<span id="modalOrderId"></span></p>
                    
                    <div class="space-y-4">
                        <div>
                            <div class="flex justify-between text-sm mb-2">
                                <span class="text-gray-400">Progress</span>
                                <span class="text-emerald-400" id="progressPercent">0%</span>
                            </div>
                            <div class="w-full bg-white/20 rounded-full h-3">
                                <div id="progressBar" class="bg-emerald-500 h-3 rounded-full transition-all duration-500" style="width: 0%"></div>
                            </div>
                        </div>
                        
                        <div class="grid grid-cols-2 gap-4 text-sm">
                            <div>
                                <span class="text-gray-400">Time Elapsed:</span>
                                <span class="text-white ml-1" id="timeElapsed">0m</span>
                            </div>
                            <div>
                                <span class="text-gray-400">ETA:</span>
                                <span class="text-white ml-1" id="eta">30m</span>
                            </div>
                        </div>
                        
                        <button onclick="completeDelivery()" class="w-full nature-tech-gradient text-white font-semibold py-3 rounded-lg btn-scale hover:opacity-90 transition-opacity">
                            <i class="fas fa-check-circle mr-2"></i>Complete Delivery
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Initialize delivery panel
    loadJobBoard('available');
    updateDeliveryStats();
    initializeGPSMap();
    
    // Start delivery alerts monitoring
    startDeliveryAlerts();
}

function startDeliveryAlerts() {
    // Monitor for delivery-specific events and show alerts
    setInterval(() => {
        const deliveryPartner = VeriFarmState.currentUser;
        if (!deliveryPartner || deliveryPartner.role !== 'delivery') return;
        
        const alerts = document.getElementById('deliveryAlerts');
        if (!alerts) return;
        
        // Check for new order assignments
        const partnerDeliveries = VeriFarmState.getActiveDeliveriesByPartner(deliveryPartner.id);
        const newAssignments = partnerDeliveries.filter(delivery => 
            new Date(delivery.startedAt) > new Date(Date.now() - 60000) // Within last minute
        );
        
        if (newAssignments.length > 0) {
            const latestDelivery = newAssignments[newAssignments.length - 1];
            alerts.innerHTML = `
                <div class="bg-yellow-500/20 border border-yellow-500/30 rounded-lg p-3 flex items-center">
                    <i class="fas fa-bell text-yellow-400 mr-2"></i>
                    <div>
                        <p class="text-white font-medium">📦 New Order Assigned!</p>
                        <p class="text-yellow-300 text-sm">Order #${latestDelivery.orderId.slice(-3)} is ready for pickup</p>
                    </div>
                </div>
            `;
            
            // Auto-hide after 5 seconds
            setTimeout(() => {
                alerts.innerHTML = '<!-- Delivery-specific alerts will appear here -->';
            }, 5000);
        }
    }, 3000); // Check every 3 seconds
}

function loadJobBoard(filter = 'available') {
    const container = document.getElementById('jobBoard');
    if (!container) return;
    
    let orders = [];
    
    switch(filter) {
        case 'available':
            // Get pending orders that haven't been assigned
            orders = VeriFarmState.orders.filter(order => order.status === 'pending');
            break;
        case 'active':
            // Get orders assigned to this delivery partner
            const deliveryPartner = VeriFarmState.currentUser;
            orders = VeriFarmState.activeDeliveries
                .filter(delivery => delivery.deliveryPartnerId === deliveryPartner.id)
                .map(delivery => ({
                    ...VeriFarmState.orders.find(o => o.id === delivery.orderId),
                    delivery
                }));
            break;
        case 'completed':
            // Get completed orders for this delivery partner
            const partner = VeriFarmState.currentUser;
            orders = VeriFarmState.orders.filter(order => 
                order.status === 'delivered' && 
                order.deliveryPartnerId === partner.id
            );
            break;
    }
    
    if (orders.length === 0) {
        container.innerHTML = `
            <div class="text-center py-8">
                <i class="fas fa-inbox text-4xl text-gray-400 mb-3"></i>
                <p class="text-gray-400">No ${filter} orders</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = orders.map((order, index) => {
        if (filter === 'available') {
            return `
                <div class="glassmorphism card rounded-lg p-4 border border-white/10 hover:border-emerald-500/50 transition-all order-card stagger-in" style="animation-delay: ${index * 0.1}s">
                    <div class="flex justify-between items-start mb-3">
                        <div>
                            <h4 class="text-white font-semibold">Order #${order.id.slice(-3)}</h4>
                            <p class="text-gray-400 text-sm">${formatDate(order.createdAt)}</p>
                        </div>
                        <span class="px-2 py-1 bg-yellow-500/20 text-yellow-400 text-xs rounded-full">
                            Pending Assignment
                        </span>
                    </div>
                    
                    <div class="space-y-2 mb-4">
                        <div class="flex justify-between text-sm">
                            <span class="text-gray-400">Items:</span>
                            <span class="text-white">${order.items.length} products</span>
                        </div>
                        <div class="flex justify-between text-sm">
                            <span class="text-gray-400">Total Amount:</span>
                            <span class="text-emerald-400">${formatCurrency(order.totalAmount)}</span>
                        </div>
                        <div class="flex justify-between text-sm">
                            <span class="text-gray-400">Delivery Address:</span>
                            <span class="text-white">${order.deliveryAddress}</span>
                        </div>
                    </div>
                    
                    <button onclick="acceptOrder('${order.id}')" 
                        class="w-full px-4 py-2 bg-emerald-500/20 text-emerald-400 rounded-lg btn-scale hover:bg-emerald-500/30 transition-colors">
                        <i class="fas fa-check mr-2"></i>Accept Delivery
                    </button>
                </div>
            `;
        } else if (filter === 'active') {
            return `
                <div class="glassmorphism card rounded-lg p-4 border border-white/10 hover:border-emerald-500/50 transition-all order-card stagger-in" style="animation-delay: ${index * 0.1}s">
                    <div class="flex justify-between items-start mb-3">
                        <div>
                            <h4 class="text-white font-semibold">Order #${order.id.slice(-3)}</h4>
                            <p class="text-gray-400 text-sm">${formatDate(order.createdAt)}</p>
                        </div>
                        <span class="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded-full">
                            ${order.delivery?.status || 'In Progress'}
                        </span>
                    </div>
                    
                    <div class="space-y-2 mb-4">
                        <div class="flex justify-between text-sm">
                            <span class="text-gray-400">Items:</span>
                            <span class="text-white">${order.items.length} products</span>
                        </div>
                        <div class="flex justify-between text-sm">
                            <span class="text-gray-400">Total Amount:</span>
                            <span class="text-emerald-400">${formatCurrency(order.totalAmount)}</span>
                        </div>
                        <div class="flex justify-between text-sm">
                            <span class="text-gray-400">Delivery Address:</span>
                            <span class="text-white">${order.deliveryAddress}</span>
                        </div>
                    </div>
                    
                    <button onclick="startDelivery('${order.id}')" 
                        class="w-full px-4 py-2 bg-blue-500/20 text-blue-400 rounded-lg btn-scale hover:bg-blue-500/30 transition-colors">
                        <i class="fas fa-play mr-2"></i>Start Delivery
                    </button>
                </div>
            `;
        } else {
            return `
                <div class="glassmorphism card rounded-lg p-4 border border-white/10 order-card stagger-in" style="animation-delay: ${index * 0.1}s">
                    <div class="flex justify-between items-start mb-3">
                        <div>
                            <h4 class="text-white font-semibold">Order #${order.id.slice(-3)}</h4>
                            <p class="text-gray-400 text-sm">${formatDate(order.deliveredAt)}</p>
                        </div>
                        <span class="px-2 py-1 bg-emerald-500/20 text-emerald-400 text-xs rounded-full">
                            <i class="fas fa-check mr-1"></i>Completed
                        </span>
                    </div>
                    
                    <div class="space-y-2">
                        <div class="flex justify-between text-sm">
                            <span class="text-gray-400">Items:</span>
                            <span class="text-white">${order.items.length} products</span>
                        </div>
                        <div class="flex justify-between text-sm">
                            <span class="text-gray-400">Total Amount:</span>
                            <span class="text-emerald-400">${formatCurrency(order.totalAmount)}</span>
                        </div>
                        <div class="flex justify-between text-sm">
                            <span class="text-gray-400">Delivery Fee:</span>
                            <span class="text-emerald-400">${formatCurrency(Math.floor(order.totalAmount * 0.05))}</span>
                        </div>
                    </div>
                </div>
            `;
        }
    }).join('');
}

function filterOrders(filter) {
    // Update button styles
    document.querySelectorAll('.filter-btn').forEach(btn => {
        if (btn.dataset.filter === filter) {
            btn.classList.remove('bg-white/10', 'text-white');
            btn.classList.add('bg-emerald-500/20', 'text-emerald-400');
        } else {
            btn.classList.add('bg-white/10', 'text-white');
            btn.classList.remove('bg-emerald-500/20', 'text-emerald-400');
        }
    });
    
    loadJobBoard(filter);
}

function acceptOrder(orderId) {
    const deliveryPartner = VeriFarmState.currentUser;
    const delivery = VeriFarmState.assignDelivery(orderId, deliveryPartner.id);
    
    if (delivery) {
        showNotification('Order assigned successfully!', 'success');
        loadJobBoard('active');
        updateDeliveryStats();
    } else {
        showNotification('Failed to accept order', 'error');
    }
}

function startDelivery(orderId) {
    const modal = document.getElementById('deliveryModal');
    const orderIdSpan = document.getElementById('modalOrderId');
    
    if (orderIdSpan) {
        orderIdSpan.textContent = orderId.slice(-3);
    }
    
    modal.classList.remove('hidden');
    
    // Start simulation
    simulateDelivery(orderId);
}

function simulateDelivery(orderId) {
    let progress = 0;
    let timeElapsed = 0;
    
    const interval = setInterval(() => {
        progress += Math.random() * 5 + 2; // 2-7% progress per update
        timeElapsed += 1;
        
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            
            // Auto-complete after a delay
            setTimeout(() => {
                completeDelivery();
            }, 1000);
        }
        
        // Update UI
        const progressBar = document.getElementById('progressBar');
        const progressPercent = document.getElementById('progressPercent');
        const timeElapsedEl = document.getElementById('timeElapsed');
        const etaEl = document.getElementById('eta');
        
        if (progressBar) progressBar.style.width = `${progress}%`;
        if (progressPercent) progressPercent.textContent = `${Math.floor(progress)}%`;
        if (timeElapsedEl) timeElapsedEl.textContent = `${timeElapsed}m`;
        if (etaEl) etaEl.textContent = `${Math.max(0, 30 - timeElapsed)}m`;
        
        // Update GPS simulation
        updateGPSSimulation(progress);
        
    }, 1000);
}

function completeDelivery() {
    const modal = document.getElementById('deliveryModal');
    modal.classList.add('hidden');
    
    // Update order status
    const deliveryPartner = VeriFarmState.currentUser;
    const activeDeliveries = VeriFarmState.getActiveDeliveriesByPartner(deliveryPartner.id);
    
    if (activeDeliveries.length > 0) {
        const delivery = activeDeliveries[0];
        VeriFarmState.updateDeliveryStatus(delivery.id, 'completed');
    }
    
    showNotification('Delivery completed successfully!', 'success');
    loadJobBoard('active');
    updateDeliveryStats();
}

function updateDeliveryStats() {
    const deliveryPartner = VeriFarmState.currentUser;
    
    // Get completed orders for this partner
    const completedOrders = VeriFarmState.orders.filter(order => 
        order.status === 'delivered' && 
        order.deliveryPartnerId === deliveryPartner.id
    );
    
    // Get today's completed orders
    const today = new Date().toDateString();
    const todayOrders = completedOrders.filter(order => 
        new Date(order.deliveredAt).toDateString() === today
    );
    
    const totalDeliveries = completedOrders.length;
    const todayDeliveries = todayOrders.length;
    const earningsToday = todayOrders.reduce((sum, order) => 
        sum + Math.floor(order.totalAmount * 0.05), 0
    );
    
    // Update DOM
    const elements = {
        totalDeliveries: totalDeliveries,
        ordersCompleted: todayDeliveries,
        earningsToday: formatCurrency(earningsToday),
        avgDeliveryTime: '28m',
        fuelSaved: '2.5L',
        co2Reduced: '1.2kg'
    };
    
    Object.entries(elements).forEach(([id, value]) => {
        const el = document.getElementById(id);
        if (el) el.textContent = value;
    });
}

function initializeGPSMap() {
    const mapContainer = document.getElementById('gpsMap');
    if (!mapContainer) return;
    
    // Create a simple SVG GPS map
    mapContainer.innerHTML = `
        <svg class="w-full h-full" viewBox="0 0 300 150">
            <!-- Map background -->
            <rect width="300" height="150" fill="#1a1a2e" opacity="0.5"/>
            
            <!-- Grid -->
            <g stroke="#ffffff" stroke-width="0.5" opacity="0.1">
                <line x1="0" y1="50" x2="300" y2="50"/>
                <line x1="0" y1="100" x2="300" y2="100"/>
                <line x1="75" y1="0" x2="75" y2="150"/>
                <line x1="150" y1="0" x2="150" y2="150"/>
                <line x1="225" y1="0" x2="225" y2="150"/>
            </g>
            
            <!-- Route line -->
            <path id="deliveryRoute" d="M 30 75 Q 150 50 270 75" 
                stroke="#10B981" stroke-width="3" fill="none" opacity="0.6" stroke-dasharray="5,5">
                <animate attributeName="stroke-dashoffset" values="0;10" dur="1s" repeatCount="indefinite"/>
            </path>
            
            <!-- Start point -->
            <circle cx="30" cy="75" r="6" fill="#10B981"/>
            <text x="30" y="60" fill="white" font-size="10" text-anchor="middle">Start</text>
            
            <!-- End point -->
            <circle cx="270" cy="75" r="6" fill="#EF4444"/>
            <text x="270" y="60" fill="white" font-size="10" text-anchor="middle">Delivery</text>
            
            <!-- Current position marker -->
            <g id="currentPosition">
                <circle cx="30" cy="75" r="8" fill="#3B82F6" opacity="0.8">
                    <animate attributeName="r" values="8;12;8" dur="2s" repeatCount="indefinite"/>
                    <animate attributeName="opacity" values="0.8;0.4;0.8" dur="2s" repeatCount="indefinite"/>
                </circle>
                <circle cx="30" cy="75" r="4" fill="#3B82F6"/>
            </g>
        </svg>
    `;
}

function updateGPSSimulation(progress) {
    const currentPosition = document.getElementById('currentPosition');
    const routeLength = 240; // From x=30 to x=270
    const currentX = 30 + (routeLength * progress / 100);
    const currentY = 75 - Math.sin((progress / 100) * Math.PI) * 25; // Curved path
    
    if (currentPosition) {
        const circle = currentPosition.querySelector('circle:first-child');
        const innerCircle = currentPosition.querySelector('circle:last-child');
        
        if (circle) {
            circle.setAttribute('cx', currentX);
            circle.setAttribute('cy', currentY);
        }
        if (innerCircle) {
            innerCircle.setAttribute('cx', currentX);
            innerCircle.setAttribute('cy', currentY);
        }
    }
    
    // Update speed and distance
    const speedEl = document.getElementById('currentSpeed');
    const distanceEl = document.getElementById('distanceToday');
    
    if (speedEl) {
        const speed = Math.floor(Math.random() * 20 + 25); // 25-45 km/h
        speedEl.textContent = `${speed} km/h`;
    }
    
    if (distanceEl) {
        const distance = (progress / 100 * 15).toFixed(1); // 15km total distance
        distanceEl.textContent = `${distance} km`;
    }
}
