// Authentication and Role Management
function login() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const role = document.getElementById('role').value;
    
    if (!email || !password || !role) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    // Mock authentication - in real app, this would validate against backend
    const user = {
        email,
        role,
        name: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1),
        id: `${role}_${Date.now()}`
    };
    
    VeriFarmState.currentUser = user;
    
    // Hide auth gateway and show dashboard
    document.getElementById('authGateway').classList.add('hidden');
    document.getElementById('dashboardContainer').classList.remove('hidden');
    
    // Update header with user info and role badge
    const userRoleEl = document.getElementById('userRole');
    const currentUserRoleEl = document.getElementById('currentUserRole');
    
    if (userRoleEl) {
        userRoleEl.textContent = `${user.name} (${role.charAt(0).toUpperCase() + role.slice(1)})`;
    }
    
    if (currentUserRoleEl) {
        const roleColors = {
            admin: 'bg-red-500/20 text-red-400',
            farmer: 'bg-green-500/20 text-green-400',
            customer: 'bg-blue-500/20 text-blue-400',
            delivery: 'bg-yellow-500/20 text-yellow-400'
        };
        
        const roleIcons = {
            admin: 'fa-shield-alt',
            farmer: 'fa-seedling',
            customer: 'fa-shopping-cart',
            delivery: 'fa-truck'
        };
        
        currentUserRoleEl.className = `px-2 py-1 rounded-full text-xs font-medium ${roleColors[role]}`;
        currentUserRoleEl.innerHTML = `<i class="fas ${roleIcons[role]} mr-1"></i>${role.charAt(0).toUpperCase() + role.slice(1)}`;
    }
    
    // Load appropriate panel
    loadPanel(role);
    
    // Add role-specific system log entry
    const roleMessages = {
        admin: '🔍 Admin logged in - ready to verify products',
        farmer: '🌱 Farmer logged in - ready to upload harvest',
        customer: '🛒 Customer logged in - ready to shop fresh produce',
        delivery: '🚚 Delivery Partner logged in - ready for deliveries'
    };
    
    VeriFarmState.addLog(roleMessages[role] || `${user.name} logged in as ${role}`);
    
    showNotification(`Welcome back, ${user.name}!`, 'success');
}

function logout() {
    if (VeriFarmState.currentUser) {
        VeriFarmState.addLog(`${VeriFarmState.currentUser.name} logged out`);
    }
    
    VeriFarmState.currentUser = null;
    
    // Show auth gateway and hide dashboard
    document.getElementById('authGateway').classList.remove('hidden');
    document.getElementById('dashboardContainer').classList.add('hidden');
    
    // Clear form
    document.getElementById('email').value = '';
    document.getElementById('password').value = '';
    
    showNotification('Logged out successfully', 'info');
}

function loadPanel(role) {
    const panelContent = document.getElementById('panelContent');
    
    switch(role) {
        case 'farmer':
            loadFarmerPanel();
            break;
        case 'admin':
            loadAdminPanel();
            break;
        case 'customer':
            loadCustomerPanel();
            break;
        case 'delivery':
            loadDeliveryPanel();
            break;
        default:
            panelContent.innerHTML = '<div class="text-white text-center">Invalid role</div>';
    }
}

// Dark mode toggle
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
    
    // Update icon
    const icon = document.querySelector('button[onclick="toggleDarkMode()"] i');
    icon.className = isDarkMode ? 'fas fa-sun' : 'fas fa-moon';
}

// Load dark mode preference
document.addEventListener('DOMContentLoaded', () => {
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        const icon = document.querySelector('button[onclick="toggleDarkMode()"] i');
        if (icon) icon.className = 'fas fa-sun';
    }
});

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-4 z-50 p-4 rounded-lg glassmorphism text-white slide-in max-w-sm`;
    
    const bgColor = {
        success: 'bg-green-500/20 border-green-500',
        error: 'bg-red-500/20 border-red-500',
        info: 'bg-blue-500/20 border-blue-500',
        warning: 'bg-yellow-500/20 border-yellow-500'
    }[type] || 'bg-gray-500/20 border-gray-500';
    
    notification.classList.add(...bgColor.split(' '));
    
    const icon = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        info: 'fa-info-circle',
        warning: 'fa-exclamation-triangle'
    }[type] || 'fa-info-circle';
    
    notification.innerHTML = `
        <div class="flex items-center space-x-3">
            <i class="fas ${icon} text-lg"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Clear system log
function clearLog() {
    VeriFarmState.systemLogs = [];
    VeriFarmState.saveToStorage();
    VeriFarmState.updateLogDisplay();
}

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0
    }).format(amount);
}

// Format date
function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Format datetime
function formatDateTime(dateString) {
    return new Date(dateString).toLocaleString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Generate unique ID
function generateId(prefix) {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// Debounce function for search inputs
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}
