// Utility Functions and Main App Controller

// Main app controller
const VeriFarmApp = {
    init() {
        // Check if user is already logged in
        const savedUser = localStorage.getItem('verifarm_user');
        if (savedUser) {
            try {
                VeriFarmState.currentUser = JSON.parse(savedUser);
                document.getElementById('authGateway').classList.add('hidden');
                document.getElementById('dashboardContainer').classList.remove('hidden');
                document.getElementById('userRole').textContent = 
                    `${VeriFarmState.currentUser.name} (${VeriFarmState.currentUser.role.charAt(0).toUpperCase() + VeriFarmState.currentUser.role.slice(1)})`;
                loadPanel(VeriFarmState.currentUser.role);
            } catch (error) {
                console.error('Error loading saved user:', error);
                localStorage.removeItem('verifarm_user');
            }
        }
        
        // Load dark mode preference
        const isDarkMode = localStorage.getItem('darkMode') === 'true';
        if (isDarkMode) {
            document.body.classList.add('dark-mode');
            const icon = document.querySelector('button[onclick="toggleDarkMode()"] i');
            if (icon) icon.className = 'fas fa-sun';
        }
        
        // Start live feed simulation
        this.startLiveFeedSimulation();
        
        // Add keyboard shortcuts
        this.addKeyboardShortcuts();
    },
    
    startLiveFeedSimulation() {
        // Simulate role-relevant system activities
        const activities = {
            // Admin-specific activities
            admin: [
                { message: '🔍 Admin is reviewing pending products...' },
                { message: '✅ Admin approved {product} from {farmer}' },
                { message: '❌ Admin rejected {product} - {reason}' },
                { message: '📊 Admin completed {count} verifications today' },
                { message: '🚚 New delivery partner registered: {partner}' }
            ],
            // Farmer-specific activities
            farmer: [
                { message: '🌱 {farmer} uploaded {quantity} of {product}' },
                { message: '✅ {farmer}\'s {product} was approved!' },
                { message: '❌ {farmer}\'s {product} was rejected - {reason}' },
                { message: '📈 {farmer}\'s harvest cycle updated: {stage}' },
                { message: '💰 {farmer} earned ₹{amount} from sales' }
            ],
            // Customer-specific activities
            customer: [
                { message: '🛒 Customer placed order for {product} (₹{amount})' },
                { message: '📦 Order #{order} is being prepared' },
                { message: '🚚 Order #{order} out for delivery' },
                { message: '✅ Order #{order} delivered successfully' },
                { message: '⭐ Customer rated {farmer} {stars} stars' },
                { message: '🔍 Customer searched for {product}' }
            ],
            // Delivery-specific activities
            delivery: [
                { message: '📦 New order assigned: #{order}' },
                { message: '🚚 {partner} started delivery for order #{order}' },
                { message: '📍 {partner} is {time} mins away from customer' },
                { message: '✅ {partner} completed delivery for order #{order}' },
                { message: '💰 {partner} earned ₹{amount} delivery fee' },
                { message: '⛽ {partner} is now available for new orders' }
            ]
        };
        
        const farmerNames = ['Rahul Kumar', 'Priya Sharma', 'Amit Patel', 'Suresh Kumar', 'Meera Singh'];
        const products = ['Organic Spinach', 'Fresh Tomatoes', 'Organic Wheat', 'Fresh Milk', 'Pure Honey', 'Green Tea', 'Turmeric'];
        const locations = ['Pune Farm', 'Mumbai Fields', 'Delhi Gardens', 'Bangalore Organic'];
        const reasons = ['Quality standards not met', 'Missing documentation', 'Insufficient verification details'];
        const stages = ['Seeding', 'Growing', 'Harvesting', 'Processing'];
        
        setInterval(() => {
            if (Math.random() > 0.6) { // 40% chance every 3 seconds for more activity
                const currentUser = VeriFarmState.currentUser;
                if (!currentUser) return;
                
                let message = '';
                
                // Get role-specific activities
                const roleActivities = activities[currentUser.role] || activities.admin;
                const activity = roleActivities[Math.floor(Math.random() * roleActivities.length)];
                
                // Build message based on activity type
                switch (currentUser.role) {
                    case 'admin':
                        message = activity.message
                            .replace('{product}', products[Math.floor(Math.random() * products.length)])
                            .replace('{farmer}', farmerNames[Math.floor(Math.random() * farmerNames.length)])
                            .replace('{partner}', 'Partner ' + Math.floor(Math.random() * 100 + 1))
                            .replace('{count}', Math.floor(Math.random() * 10 + 5));
                        break;
                        
                    case 'farmer':
                        message = activity.message
                            .replace('{farmer}', currentUser.name)
                            .replace('{product}', products[Math.floor(Math.random() * products.length)])
                            .replace('{quantity}', `${Math.floor(Math.random() * 50 + 10)}kg`)
                            .replace('{reason}', reasons[Math.floor(Math.random() * reasons.length)])
                            .replace('{stage}', stages[Math.floor(Math.random() * stages.length)])
                            .replace('{amount}', Math.floor(Math.random() * 5000 + 1000));
                        break;
                        
                    case 'customer':
                        message = activity.message
                            .replace('{product}', products[Math.floor(Math.random() * products.length)])
                            .replace('{order}', `#${Math.floor(Math.random() * 900 + 100)}`)
                            .replace('{amount}', Math.floor(Math.random() * 2000 + 500))
                            .replace('{farmer}', farmerNames[Math.floor(Math.random() * farmerNames.length)])
                            .replace('{stars}', (Math.random() * 2 + 3).toFixed(1));
                        break;
                        
                    case 'delivery':
                        message = activity.message
                            .replace('{partner}', currentUser.name)
                            .replace('{order}', `#${Math.floor(Math.random() * 900 + 100)}`)
                            .replace('{time}', Math.floor(Math.random() * 30 + 5))
                            .replace('{amount}', Math.floor(Math.random() * 200 + 50));
                        break;
                        
                    default:
                        // Generic activities for unknown roles
                        message = activity.message
                            .replace('{name}', farmerNames[Math.floor(Math.random() * farmerNames.length)])
                            .replace('{product}', products[Math.floor(Math.random() * products.length)])
                            .replace('{quantity}', `${Math.floor(Math.random() * 50 + 10)}kg`)
                            .replace('{batch}', `${Math.floor(Math.random() * 900 + 100)}`)
                            .replace('{time}', Math.floor(Math.random() * 30 + 5))
                            .replace('{amount}', `₹${Math.floor(Math.random() * 2000 + 500)}`)
                            .replace('{location}', locations[Math.floor(Math.random() * locations.length)]);
                }
                
                VeriFarmState.addLog(message);
            }
        }, 3000); // Update every 3 seconds for more activity
    },
    
    addKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + K for search (when in customer panel)
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                const searchInput = document.getElementById('searchInput');
                if (searchInput) {
                    searchInput.focus();
                }
            }
            
            // Escape to close modals
            if (e.key === 'Escape') {
                const modals = ['productModal', 'traceabilityModal', 'deliveryModal'];
                modals.forEach(modalId => {
                    const modal = document.getElementById(modalId);
                    if (modal && !modal.classList.contains('hidden')) {
                        modal.classList.add('hidden');
                    }
                });
                
                // Close drawers
                const drawers = ['cartDrawer', 'trackingDrawer'];
                drawers.forEach(drawerId => {
                    const drawer = document.getElementById(drawerId);
                    if (drawer && !drawer.classList.contains('translate-x-full')) {
                        drawer.classList.add('translate-x-full');
                    }
                });
            }
            
            // Ctrl/Cmd + D for dark mode toggle
            if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
                e.preventDefault();
                toggleDarkMode();
            }
        });
    }
};

// Enhanced notification system with toast queue
const NotificationQueue = {
    notifications: [],
    maxVisible: 3,
    
    show(message, type = 'info', duration = 3000) {
        const notification = {
            id: `notification_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            message,
            type,
            duration
        };
        
        this.notifications.push(notification);
        this.render();
        
        // Auto remove after duration
        setTimeout(() => {
            this.remove(notification.id);
        }, duration);
    },
    
    remove(id) {
        this.notifications = this.notifications.filter(n => n.id !== id);
        this.render();
    },
    
    render() {
        // Remove existing notifications
        document.querySelectorAll('.notification-toast').forEach(el => el.remove());
        
        // Show up to maxVisible notifications
        this.notifications.slice(-this.maxVisible).forEach((notification, index) => {
            const toast = document.createElement('div');
            toast.className = `notification-toast fixed top-20 right-4 z-50 p-4 rounded-lg glassmorphism text-white slide-in max-w-sm`;
            toast.style.animationDelay = `${index * 0.1}s`;
            
            const bgColor = {
                success: 'bg-green-500/20 border-green-500',
                error: 'bg-red-500/20 border-red-500',
                info: 'bg-blue-500/20 border-blue-500',
                warning: 'bg-yellow-500/20 border-yellow-500'
            }[notification.type] || 'bg-gray-500/20 border-gray-500';
            
            toast.classList.add(...bgColor.split(' '));
            
            const icon = {
                success: 'fa-check-circle',
                error: 'fa-exclamation-circle',
                info: 'fa-info-circle',
                warning: 'fa-exclamation-triangle'
            }[notification.type] || 'fa-info-circle';
            
            toast.innerHTML = `
                <div class="flex items-center justify-between">
                    <div class="flex items-center space-x-3">
                        <i class="fas ${icon} text-lg"></i>
                        <span>${notification.message}</span>
                    </div>
                    <button onclick="NotificationQueue.remove('${notification.id}')" class="ml-4 text-gray-400 hover:text-white">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            `;
            
            document.body.appendChild(toast);
        });
    }
};

// Enhanced showNotification function
function showNotification(message, type = 'info', duration = 3000) {
    NotificationQueue.show(message, type, duration);
}

// Data export/import utilities
const DataExport = {
    exportAll() {
        const data = {
            products: VeriFarmState.products,
            orders: VeriFarmState.orders,
            deliveryPartners: VeriFarmState.deliveryPartners,
            systemLogs: VeriFarmState.systemLogs,
            exportDate: new Date().toISOString()
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `verifarm_data_${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
        
        showNotification('Data exported successfully', 'success');
    },
    
    importData(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
                
                // Validate data structure
                if (data.products && Array.isArray(data.products)) {
                    VeriFarmState.products = data.products;
                    VeriFarmState.pendingProducts = data.products.filter(p => p.status === 'pending');
                    VeriFarmState.verifiedProducts = data.products.filter(p => p.status === 'verified');
                }
                
                if (data.orders && Array.isArray(data.orders)) {
                    VeriFarmState.orders = data.orders;
                }
                
                if (data.deliveryPartners && Array.isArray(data.deliveryPartners)) {
                    VeriFarmState.deliveryPartners = data.deliveryPartners;
                }
                
                if (data.systemLogs && Array.isArray(data.systemLogs)) {
                    VeriFarmState.systemLogs = data.systemLogs;
                }
                
                VeriFarmState.saveToStorage();
                
                // Refresh current panel
                if (VeriFarmState.currentUser) {
                    loadPanel(VeriFarmState.currentUser.role);
                }
                
                showNotification('Data imported successfully', 'success');
            } catch (error) {
                console.error('Error importing data:', error);
                showNotification('Failed to import data', 'error');
            }
        };
        reader.readAsText(file);
    }
};

// Performance monitoring
const PerformanceMonitor = {
    startTime: Date.now(),
    
    logPerformance() {
        const loadTime = Date.now() - this.startTime;
        console.log(`VeriFarm loaded in ${loadTime}ms`);
        
        // Log memory usage if available
        if (performance.memory) {
            const memoryMB = (performance.memory.usedJSHeapSize / 1048576).toFixed(2);
            console.log(`Memory usage: ${memoryMB} MB`);
        }
    },
    
    init() {
        window.addEventListener('load', () => {
            setTimeout(() => this.logPerformance(), 1000);
        });
    }
};

// Error handling
const ErrorHandler = {
    handle(error, context = 'Unknown') {
        console.error(`Error in ${context}:`, error);
        showNotification(`An error occurred: ${error.message}`, 'error');
        
        // Log to system
        VeriFarmState.addLog(`System error in ${context}: ${error.message}`);
    },
    
    init() {
        window.addEventListener('error', (e) => {
            this.handle(e.error, 'Global');
        });
        
        window.addEventListener('unhandledrejection', (e) => {
            this.handle(e.reason, 'Promise');
        });
    }
};

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    VeriFarmApp.init();
    PerformanceMonitor.init();
    ErrorHandler.init();
    
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Add loading animation removal
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Export for debugging
window.VeriFarmDebug = {
    state: VeriFarmState,
    export: DataExport.exportAll.bind(DataExport),
    import: DataExport.importData.bind(DataExport),
    clearStorage: () => {
        localStorage.clear();
        location.reload();
    }
};

// Add print styles for reports
const printStyles = `
@media print {
    .glassmorphism {
        background: white !important;
        color: black !important;
        border: 1px solid #ccc !important;
    }
    
    .fixed, .btn-scale, button {
        display: none !important;
    }
    
    .system-log {
        display: none !important;
    }
}
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = printStyles;
document.head.appendChild(styleSheet);
