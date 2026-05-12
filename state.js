// Central State Management - Global Database Simulation
const VeriFarmState = {
    // User management
    currentUser: null,
    users: {
        'farmer@example.com': { role: 'farmer', name: 'Rahul Kumar', id: 'farmer_001' },
        'admin@example.com': { role: 'admin', name: 'Admin User', id: 'admin_001' },
        'customer@example.com': { role: 'customer', name: 'Priya Sharma', id: 'customer_001' },
        'delivery@example.com': { role: 'delivery', name: 'Raj Singh', id: 'delivery_001' }
    },
    
    // Product management
    products: [],
    pendingProducts: [],
    verifiedProducts: [],
    
    // Order management
    orders: [],
    activeDeliveries: [],
    
    // Delivery partners
    deliveryPartners: [
        { id: 'delivery_001', name: 'Raj Singh', lat: 28.6139, lng: 77.2090, status: 'available', phone: '+91-9876543210' },
        { id: 'delivery_002', name: 'Amit Kumar', lat: 28.7041, lng: 77.1025, status: 'busy', phone: '+91-9876543211' },
        { id: 'delivery_003', name: 'Suresh Patel', lat: 28.5355, lng: 77.3910, status: 'available', phone: '+91-9876543212' }
    ],
    
    // System logs
    systemLogs: [],
    
    // Initialize with sample data
    initialize() {
        if (this.products.length === 0) {
            this.addSampleData();
        }
    },
    
    // Trigger farmer alerts function
    triggerFarmerAlert(farmerId, productName) {
        // This function will be called when admin approves a product
        if (typeof this.triggerFarmerAlert === 'function') {
            this.triggerFarmerAlert = () => {};
        }
        
        this.triggerFarmerAlert[farmerId] = productName;
    },
    
    // Add sample products for demonstration
    addSampleData() {
        if (this.products.length === 0) {
            const sampleProducts = [
                {
                    id: 'prod_001',
                    farmerId: 'farmer_001',
                    farmerName: 'Rahul Kumar',
                    name: 'Organic Spinach',
                    category: 'Vegetables',
                    quantity: 25,
                    unit: 'kg',
                    price: 40,
                    location: 'Pune, Maharashtra',
                    harvestDate: '2024-05-10',
                    description: 'Fresh organic spinach grown without pesticides',
                    proof: {
                        video: 'spinach_harvest.mp4',
                        images: ['spinach1.jpg', 'spinach2.jpg'],
                        summary: '## Cultivation Summary\n\n**Farm Location:** Pune, Maharashtra\n**Soil Type:** Red soil with organic compost\n**Water Source:** Drip irrigation with filtered water\n**Harvest Method:** Hand-picked at peak freshness\n**Quality Checks:** Daily pest monitoring, soil testing every 15 days'
                    },
                    status: 'verified',
                    verifiedAt: '2024-05-11T10:30:00Z',
                    verifiedBy: 'admin_001',
                    createdAt: '2024-05-10T08:00:00Z'
                },
                {
                    id: 'prod_002',
                    farmerId: 'farmer_001',
                    farmerName: 'Rahul Kumar',
                    name: 'Fresh Tomatoes',
                    category: 'Vegetables',
                    quantity: 50,
                    unit: 'kg',
                    price: 30,
                    location: 'Pune, Maharashtra',
                    harvestDate: '2024-05-09',
                    description: 'Vine-ripened tomatoes with natural sweetness',
                    proof: {
                        video: 'tomato_harvest.mp4',
                        images: ['tomato1.jpg', 'tomato2.jpg'],
                        summary: '## Cultivation Summary\n\n**Farm Location:** Pune, Maharashtra\n**Variety:** Hybrid tomato variety\n**Growing Method:** Greenhouse cultivation\n**Harvest Stage:** Fully ripe on vine\n**Quality:** No chemical ripening agents used'
                    },
                    status: 'verified',
                    verifiedAt: '2024-05-11T11:00:00Z',
                    verifiedBy: 'admin_001',
                    createdAt: '2024-05-09T14:00:00Z'
                },
                {
                    id: 'prod_003',
                    farmerId: 'farmer_002',
                    farmerName: 'Priya Sharma',
                    name: 'Fresh Milk',
                    category: 'Dairy',
                    quantity: 100,
                    unit: 'liters',
                    price: 55,
                    location: 'Mumbai, Maharashtra',
                    harvestDate: '2024-05-11',
                    description: 'Pure farm-fresh milk from grass-fed cows',
                    proof: {
                        video: 'milking_process.mp4',
                        images: ['milk1.jpg', 'milk2.jpg'],
                        summary: '## Cultivation Summary\n\n**Farm Location:** Mumbai, Maharashtra\n**Cattle Type:** Holstein Friesian cows\n**Feeding:** Natural grass and organic feed\n**Milking Process:** Automated milking system\n**Quality:** Daily quality checks, no preservatives'
                    },
                    status: 'verified',
                    verifiedAt: '2024-05-11T12:00:00Z',
                    verifiedBy: 'admin_001',
                    createdAt: '2024-05-11T06:00:00Z'
                },
                {
                    id: 'prod_004',
                    farmerId: 'farmer_003',
                    farmerName: 'Amit Patel',
                    name: 'Organic Basmati Rice',
                    category: 'Grains',
                    quantity: 200,
                    unit: 'kg',
                    price: 120,
                    location: 'Punjab',
                    harvestDate: '2024-04-15',
                    description: 'Premium quality basmati rice with natural aroma',
                    proof: {
                        video: 'rice_harvest.mp4',
                        images: ['rice1.jpg', 'rice2.jpg'],
                        summary: '## Cultivation Summary\n\n**Farm Location:** Punjab\n**Variety:** Traditional Basmati 1121\n**Growing Method:** Organic farming practices\n**Water Source:** Canal irrigation\n**Harvest Method:** Mechanical harvesting with quality sorting'
                    },
                    status: 'verified',
                    verifiedAt: '2024-05-01T10:00:00Z',
                    verifiedBy: 'admin_001',
                    createdAt: '2024-04-20T09:00:00Z'
                },
                {
                    id: 'prod_005',
                    farmerId: 'farmer_004',
                    farmerName: 'Suresh Kumar',
                    name: 'Fresh Apples',
                    category: 'Fruits',
                    quantity: 80,
                    unit: 'kg',
                    price: 150,
                    location: 'Kashmir',
                    harvestDate: '2024-05-08',
                    description: 'Crispy and sweet apples from Kashmir valley',
                    proof: {
                        video: 'apple_harvest.mp4',
                        images: ['apple1.jpg', 'apple2.jpg'],
                        summary: '## Cultivation Summary\n\n**Farm Location:** Kashmir Valley\n**Variety:** Royal Delicious\n**Growing Method:** Traditional orchard farming\n**Altitude:** 6,000 feet above sea level\n**Quality:** Hand-picked, naturally ripened'
                    },
                    status: 'verified',
                    verifiedAt: '2024-05-09T11:00:00Z',
                    verifiedBy: 'admin_001',
                    createdAt: '2024-05-08T15:00:00Z'
                },
                {
                    id: 'prod_006',
                    farmerId: 'farmer_005',
                    farmerName: 'Meera Singh',
                    name: 'Organic Honey',
                    category: 'Spices',
                    quantity: 25,
                    unit: 'kg',
                    price: 450,
                    location: 'Uttarakhand',
                    harvestDate: '2024-04-20',
                    description: 'Pure wild honey from Himalayan forests',
                    proof: {
                        video: 'honey_collection.mp4',
                        images: ['honey1.jpg', 'honey2.jpg'],
                        summary: '## Cultivation Summary\n\n**Location:** Himalayan forests, Uttarakhand\n**Source:** Wild flowers and herbs\n**Collection Method:** Traditional beekeeping\n**Processing:** Raw, unprocessed honey\n**Quality:** No additives, pure natural honey'
                    },
                    status: 'verified',
                    verifiedAt: '2024-05-01T14:00:00Z',
                    verifiedBy: 'admin_001',
                    createdAt: '2024-04-25T10:00:00Z'
                },
                {
                    id: 'prod_007',
                    farmerId: 'farmer_006',
                    farmerName: 'Ramesh Yadav',
                    name: 'Fresh Potatoes',
                    category: 'Vegetables',
                    quantity: 150,
                    unit: 'kg',
                    price: 25,
                    location: 'Uttar Pradesh',
                    harvestDate: '2024-05-07',
                    description: 'Farm-fresh potatoes perfect for cooking',
                    proof: {
                        video: 'potato_harvest.mp4',
                        images: ['potato1.jpg', 'potato2.jpg'],
                        summary: '## Cultivation Summary\n\n**Farm Location:** Uttar Pradesh\n**Variety:** Kufri Jyoti\n**Growing Method:** Conventional farming with reduced pesticides\n**Soil Type:** Alluvial soil\n**Harvest Method:** Mechanical harvesting with quality grading'
                    },
                    status: 'verified',
                    verifiedAt: '2024-05-08T09:00:00Z',
                    verifiedBy: 'admin_001',
                    createdAt: '2024-05-07T16:00:00Z'
                },
                {
                    id: 'prod_008',
                    farmerId: 'farmer_007',
                    farmerName: 'Anita Desai',
                    name: 'Fresh Coriander',
                    category: 'Herbs',
                    quantity: 30,
                    unit: 'kg',
                    price: 80,
                    location: 'Gujarat',
                    harvestDate: '2024-05-11',
                    description: 'Aromatic fresh coriander leaves',
                    proof: {
                        video: 'coriander_harvest.mp4',
                        images: ['coriander1.jpg', 'coriander2.jpg'],
                        summary: '## Cultivation Summary\n\n**Farm Location:** Gujarat\n**Growing Method:** Organic farming\n**Water Source:** Drip irrigation\n**Harvest Method:** Hand-cut at peak freshness\n**Quality:** No chemical treatments, natural aroma preserved'
                    },
                    status: 'verified',
                    verifiedAt: '2024-05-11T13:00:00Z',
                    verifiedBy: 'admin_001',
                    createdAt: '2024-05-11T07:00:00Z'
                },
                {
                    id: 'prod_009',
                    farmerId: 'farmer_008',
                    farmerName: 'Vikram Reddy',
                    name: 'Organic Turmeric',
                    category: 'Spices',
                    quantity: 40,
                    unit: 'kg',
                    price: 180,
                    location: 'Andhra Pradesh',
                    harvestDate: '2024-04-25',
                    description: 'High-quality organic turmeric with natural color',
                    proof: {
                        video: 'turmeric_harvest.mp4',
                        images: ['turmeric1.jpg', 'turmeric2.jpg'],
                        summary: '## Cultivation Summary\n\n**Farm Location:** Andhra Pradesh\n**Variety:** Lakadong variety\n**Growing Method:** Organic farming\n**Processing:** Sun-dried and naturally processed\n**Quality:** High curcumin content, no artificial colors'
                    },
                    status: 'verified',
                    verifiedAt: '2024-05-02T10:00:00Z',
                    verifiedBy: 'admin_001',
                    createdAt: '2024-04-30T11:00:00Z'
                },
                {
                    id: 'prod_010',
                    farmerId: 'farmer_009',
                    farmerName: 'Kavita Nair',
                    name: 'Fresh Carrots',
                    category: 'Vegetables',
                    quantity: 60,
                    unit: 'kg',
                    price: 35,
                    location: 'Kerala',
                    harvestDate: '2024-05-10',
                    description: 'Sweet and crunchy carrots rich in beta-carotene',
                    proof: {
                        video: 'carrot_harvest.mp4',
                        images: ['carrot1.jpg', 'carrot2.jpg'],
                        summary: '## Cultivation Summary\n\n**Farm Location:** Kerala\n**Variety:** Nantes variety\n**Growing Method:** Organic farming with natural compost\n**Soil Type:** Red laterite soil\n**Quality:** Hand-selected, no chemical treatments'
                    },
                    status: 'verified',
                    verifiedAt: '2024-05-11T08:00:00Z',
                    verifiedBy: 'admin_001',
                    createdAt: '2024-05-10T14:00:00Z'
                },
                {
                    id: 'prod_011',
                    farmerId: 'farmer_010',
                    farmerName: 'Rajesh Gupta',
                    name: 'Whole Wheat Flour',
                    category: 'Grains',
                    quantity: 100,
                    unit: 'kg',
                    price: 45,
                    location: 'Madhya Pradesh',
                    harvestDate: '2024-04-10',
                    description: 'Stone-ground whole wheat flour',
                    proof: {
                        video: 'wheat_processing.mp4',
                        images: ['wheat1.jpg', 'wheat2.jpg'],
                        summary: '## Cultivation Summary\n\n**Farm Location:** Madhya Pradesh\n**Variety:** Lokwan wheat\n**Growing Method:** Organic farming\n**Processing:** Traditional stone grinding\n**Quality:** No preservatives, high fiber content'
                    },
                    status: 'verified',
                    verifiedAt: '2024-04-15T12:00:00Z',
                    verifiedBy: 'admin_001',
                    createdAt: '2024-04-12T09:00:00Z'
                },
                {
                    id: 'prod_012',
                    farmerId: 'farmer_011',
                    farmerName: 'Sunita Devi',
                    name: 'Fresh Onions',
                    category: 'Vegetables',
                    quantity: 80,
                    unit: 'kg',
                    price: 28,
                    location: 'Maharashtra',
                    harvestDate: '2024-05-09',
                    description: 'Pungent and flavorful red onions',
                    proof: {
                        video: 'onion_harvest.mp4',
                        images: ['onion1.jpg', 'onion2.jpg'],
                        summary: '## Cultivation Summary\n\n**Farm Location:** Maharashtra\n**Variety:** Red Globe\n**Growing Method:** Sustainable farming practices\n**Soil Type:** Black cotton soil\n**Quality:** Naturally cured, proper storage conditions'
                    },
                    status: 'verified',
                    verifiedAt: '2024-05-10T11:00:00Z',
                    verifiedBy: 'admin_001',
                    createdAt: '2024-05-09T16:00:00Z'
                },
                {
                    id: 'prod_013',
                    farmerId: 'farmer_012',
                    farmerName: 'Mohan Singh',
                    name: 'Organic Green Tea',
                    category: 'Spices',
                    quantity: 20,
                    unit: 'kg',
                    price: 800,
                    location: 'Darjeeling',
                    harvestDate: '2024-04-05',
                    description: 'Premium organic green tea leaves',
                    proof: {
                        video: 'tea_plucking.mp4',
                        images: ['tea1.jpg', 'tea2.jpg'],
                        summary: '## Cultivation Summary\n\n**Farm Location:** Darjeeling hills\n**Variety:** Chinese hybrid\n**Altitude:** 4,500 feet\n**Processing:** Traditional hand-rolled\n**Quality:** First flush, organic certification'
                    },
                    status: 'verified',
                    verifiedAt: '2024-04-10T10:00:00Z',
                    verifiedBy: 'admin_001',
                    createdAt: '2024-04-06T08:00:00Z'
                },
                {
                    id: 'prod_014',
                    farmerId: 'farmer_013',
                    farmerName: 'Lakshmi Rao',
                    name: 'Fresh Cabbage',
                    category: 'Vegetables',
                    quantity: 45,
                    unit: 'kg',
                    price: 22,
                    location: 'Karnataka',
                    harvestDate: '2024-05-11',
                    description: 'Crunchy green cabbage perfect for salads',
                    proof: {
                        video: 'cabbage_harvest.mp4',
                        images: ['cabbage1.jpg', 'cabbage2.jpg'],
                        summary: '## Cultivation Summary\n\n**Farm Location:** Karnataka\n**Variety:** Golden Acre\n**Growing Method:** Organic farming\n**Climate:** Cool climate cultivation\n**Quality:** Freshly harvested, no chemical treatments'
                    },
                    status: 'verified',
                    verifiedAt: '2024-05-11T14:00:00Z',
                    verifiedBy: 'admin_001',
                    createdAt: '2024-05-11T06:00:00Z'
                },
                {
                    id: 'prod_015',
                    farmerId: 'farmer_014',
                    farmerName: 'Babu Lal',
                    name: 'Fresh Mangoes',
                    category: 'Fruits',
                    quantity: 120,
                    unit: 'dozens',
                    price: 300,
                    location: 'Uttar Pradesh',
                    harvestDate: '2024-05-08',
                    description: 'Sweet and juicy Alphonso mangoes',
                    proof: {
                        video: 'mango_harvest.mp4',
                        images: ['mango1.jpg', 'mango2.jpg'],
                        summary: '## Cultivation Summary\n\n**Farm Location:** Uttar Pradesh\n**Variety:** Alphonso\n**Growing Method:** Traditional orchard farming\n**Harvest Method:** Hand-picked at perfect ripeness\n**Quality:** Naturally ripened, no artificial ripening'
                    },
                    status: 'verified',
                    verifiedAt: '2024-05-09T12:00:00Z',
                    verifiedBy: 'admin_001',
                    createdAt: '2024-05-08T17:00:00Z'
                },
                {
                    id: 'prod_016',
                    farmerId: 'farmer_015',
                    farmerName: 'Geeta Devi',
                    name: 'Organic Lentils',
                    category: 'Grains',
                    quantity: 75,
                    unit: 'kg',
                    price: 95,
                    location: 'Rajasthan',
                    harvestDate: '2024-04-20',
                    description: 'High-protein organic lentils',
                    proof: {
                        video: 'lentil_harvest.mp4',
                        images: ['lentil1.jpg', 'lentil2.jpg'],
                        summary: '## Cultivation Summary\n\n**Farm Location:** Rajasthan\n**Variety:** Masoor dal\n**Growing Method:** Organic farming\n**Climate:** Arid climate cultivation\n**Quality:** Naturally dried, no artificial processing'
                    },
                    status: 'verified',
                    verifiedAt: '2024-04-25T11:00:00Z',
                    verifiedBy: 'admin_001',
                    createdAt: '2024-04-22T10:00:00Z'
                },
                {
                    id: 'prod_017',
                    farmerId: 'farmer_016',
                    farmerName: 'Pankaj Mishra',
                    name: 'Fresh Garlic',
                    category: 'Spices',
                    quantity: 50,
                    unit: 'kg',
                    price: 120,
                    location: 'Gujarat',
                    harvestDate: '2024-05-06',
                    description: 'Aromatic garlic bulbs with strong flavor',
                    proof: {
                        video: 'garlic_harvest.mp4',
                        images: ['garlic1.jpg', 'garlic2.jpg'],
                        summary: '## Cultivation Summary\n\n**Farm Location:** Gujarat\n**Variety:** Garlic variety\n**Growing Method:** Organic farming\n**Soil Type:** Well-drained loamy soil\n**Quality:** Naturally cured, high allicin content'
                    },
                    status: 'verified',
                    verifiedAt: '2024-05-07T09:00:00Z',
                    verifiedBy: 'admin_001',
                    createdAt: '2024-05-06T15:00:00Z'
                },
                {
                    id: 'prod_018',
                    farmerId: 'farmer_017',
                    farmerName: 'Anjali Sharma',
                    name: 'Fresh Cauliflower',
                    category: 'Vegetables',
                    quantity: 35,
                    unit: 'kg',
                    price: 38,
                    location: 'Himachal Pradesh',
                    harvestDate: '2024-05-10',
                    description: 'Fresh white cauliflower heads',
                    proof: {
                        video: 'cauliflower_harvest.mp4',
                        images: ['cauliflower1.jpg', 'cauliflower2.jpg'],
                        summary: '## Cultivation Summary\n\n**Farm Location:** Himachal Pradesh\n**Climate:** Cool mountain climate\n**Growing Method:** Organic farming\n**Harvest Method:** Hand-cut with proper care\n**Quality:** Fresh, no pesticide residues'
                    },
                    status: 'verified',
                    verifiedAt: '2024-05-11T08:00:00Z',
                    verifiedBy: 'admin_001',
                    createdAt: '2024-05-10T16:00:00Z'
                },
                {
                    id: 'prod_019',
                    farmerId: 'farmer_018',
                    farmerName: 'Ravi Kumar',
                    name: 'Organic Peanuts',
                    category: 'Spices',
                    quantity: 60,
                    unit: 'kg',
                    price: 140,
                    location: 'Gujarat',
                    harvestDate: '2024-04-28',
                    description: 'Crunchy organic peanuts',
                    proof: {
                        video: 'peanut_harvest.mp4',
                        images: ['peanut1.jpg', 'peanut2.jpg'],
                        summary: '## Cultivation Summary\n\n**Farm Location:** Gujarat\n**Variety:** Groundnut variety\n**Growing Method:** Organic farming\n**Soil Type:** Sandy loam soil\n**Quality:** Naturally dried, high protein content'
                    },
                    status: 'verified',
                    verifiedAt: '2024-05-01T13:00:00Z',
                    verifiedBy: 'admin_001',
                    createdAt: '2024-04-30T09:00:00Z'
                },
                {
                    id: 'prod_020',
                    farmerId: 'farmer_019',
                    farmerName: 'Shanti Devi',
                    name: 'Fresh Bell Peppers',
                    category: 'Vegetables',
                    quantity: 40,
                    unit: 'kg',
                    price: 65,
                    location: 'Tamil Nadu',
                    harvestDate: '2024-05-11',
                    description: 'Colorful mix of bell peppers',
                    proof: {
                        video: 'pepper_harvest.mp4',
                        images: ['pepper1.jpg', 'pepper2.jpg'],
                        summary: '## Cultivation Summary\n\n**Farm Location:** Tamil Nadu\n**Variety:** Mixed colored bell peppers\n**Growing Method:** Greenhouse cultivation\n**Harvest Method:** Hand-picked at peak ripeness\n**Quality:** No chemical treatments, natural colors'
                    },
                    status: 'verified',
                    verifiedAt: '2024-05-11T15:00:00Z',
                    verifiedBy: 'admin_001',
                    createdAt: '2024-05-11T08:00:00Z'
                }
            ];
            
            this.products = sampleProducts;
            this.verifiedProducts = sampleProducts;
            this.saveToStorage();
        }
    },
    
    // Product operations
    addProduct(product) {
        const newProduct = {
            ...product,
            id: `prod_${Date.now()}`,
            status: 'pending',
            createdAt: new Date().toISOString()
        };
        
        this.products.push(newProduct);
        this.pendingProducts.push(newProduct);
        this.saveToStorage();
        this.addLog(`Farmer ${product.farmerName} uploaded ${product.quantity}${product.unit} of ${product.name}`);
        return newProduct;
    },
    
    approveProduct(productId, adminId) {
        const product = this.products.find(p => p.id === productId);
        if (product) {
            product.status = 'verified';
            product.verifiedAt = new Date().toISOString();
            product.verifiedBy = adminId;
            
            // Move from pending to verified
            this.pendingProducts = this.pendingProducts.filter(p => p.id !== productId);
            if (!this.verifiedProducts.find(p => p.id === productId)) {
                this.verifiedProducts.push(product);
            }
            
            this.saveToStorage();
            this.addLog(`✅ Admin approved ${product.name} from ${product.farmerName}`);
            
            // Trigger farmer alert
            if (typeof this.triggerFarmerAlert === 'function') {
                this.triggerFarmerAlert(product.farmerId, product.name);
            }
            
            return true;
        }
        return false;
    },
    
    rejectProduct(productId, reason) {
        const product = this.products.find(p => p.id === productId);
        if (product) {
            product.status = 'rejected';
            product.rejectionReason = reason;
            product.rejectedAt = new Date().toISOString();
            
            this.pendingProducts = this.pendingProducts.filter(p => p.id !== productId);
            this.saveToStorage();
            this.addLog(`Admin rejected Product #${productId.slice(-3)} - ${product.name}. Reason: ${reason}`);
            return true;
        }
        return false;
    },
    
    // Order operations
    createOrder(customerId, items) {
        const order = {
            id: `order_${Date.now()}`,
            customerId,
            items,
            totalAmount: items.reduce((sum, item) => sum + (item.price * item.quantity), 0),
            status: 'pending',
            createdAt: new Date().toISOString(),
            deliveryAddress: '123 Main St, Delhi, India'
        };
        
        this.orders.push(order);
        this.saveToStorage();
        this.addLog(`Customer placed Order #${order.id.slice(-3)} for ₹${order.totalAmount}`);
        return order;
    },
    
    assignDelivery(orderId, deliveryPartnerId) {
        const order = this.orders.find(o => o.id === orderId);
        let partner = this.deliveryPartners.find(p => p.id === deliveryPartnerId);
        
        // If partner not found in predefined list, create dynamic partner
        if (!partner && deliveryPartnerId && deliveryPartnerId.startsWith('delivery_')) {
            partner = {
                id: deliveryPartnerId,
                name: deliveryPartnerId.replace('delivery_', 'Partner '),
                lat: 28.6139,
                lng: 77.2090,
                status: 'available',
                phone: '+91-9876543210'
            };
            this.deliveryPartners.push(partner);
        }
        
        if (order && partner) {
            order.status = 'assigned';
            order.deliveryPartnerId = deliveryPartnerId;
            order.assignedAt = new Date().toISOString();
            
            partner.status = 'busy';
            
            const delivery = {
                id: `delivery_${Date.now()}`,
                orderId,
                deliveryPartnerId,
                status: 'in_progress',
                startedAt: new Date().toISOString(),
                estimatedDelivery: new Date(Date.now() + 30 * 60 * 1000).toISOString()
            };
            
            this.activeDeliveries.push(delivery);
            this.saveToStorage();
            this.addLog(`Delivery Partner ${partner.name} assigned to Order #${orderId.slice(-3)}`);
            return delivery;
        }
        return null;
    },
    
    updateDeliveryStatus(deliveryId, status, location = null) {
        const delivery = this.activeDeliveries.find(d => d.id === deliveryId);
        if (delivery) {
            delivery.status = status;
            if (location) {
                delivery.currentLocation = location;
            }
            
            if (status === 'completed') {
                const partner = this.deliveryPartners.find(p => p.id === delivery.deliveryPartnerId);
                if (partner) {
                    partner.status = 'available';
                }
                
                const order = this.orders.find(o => o.id === delivery.orderId);
                if (order) {
                    order.status = 'delivered';
                    order.deliveredAt = new Date().toISOString();
                }
                
                this.activeDeliveries = this.activeDeliveries.filter(d => d.id !== deliveryId);
            }
            
            this.saveToStorage();
            return true;
        }
        return false;
    },
    
    // Logging
    addLog(message) {
        const logEntry = {
            id: `log_${Date.now()}`,
            message,
            timestamp: new Date().toLocaleString()
        };
        
        this.systemLogs.unshift(logEntry);
        if (this.systemLogs.length > 50) {
            this.systemLogs = this.systemLogs.slice(0, 50);
        }
        
        this.saveToStorage();
        this.updateLogDisplay();
    },
    
    updateLogDisplay() {
        const logContainer = document.getElementById('systemLog');
        if (logContainer) {
            logContainer.innerHTML = this.systemLogs
                .slice(0, 10)
                .map(log => `<div class="flex items-start space-x-2">
                    <span class="text-emerald-400">•</span>
                    <span>${log.timestamp}</span>
                    <span class="flex-1">${log.message}</span>
                </div>`)
                .join('');
        }
    },
    
    // Storage operations
    saveToStorage() {
        const dataToSave = {
            products: this.products,
            orders: this.orders,
            activeDeliveries: this.activeDeliveries,
            deliveryPartners: this.deliveryPartners,
            systemLogs: this.systemLogs
        };
        localStorage.setItem('verifarm_data', JSON.stringify(dataToSave));
    },
    
    loadFromStorage() {
        const savedData = localStorage.getItem('verifarm_data');
        if (savedData) {
            try {
                const data = JSON.parse(savedData);
                this.products = data.products || [];
                this.orders = data.orders || [];
                this.activeDeliveries = data.activeDeliveries || [];
                this.deliveryPartners = data.deliveryPartners || this.deliveryPartners;
                this.systemLogs = data.systemLogs || [];
            } catch (error) {
                console.error('Error loading data from storage:', error);
            }
        }
    },
    
    // Utility methods
    getProductsByStatus(status) {
        return this.products.filter(p => p.status === status);
    },
    
    getOrdersByCustomer(customerId) {
        return this.orders.filter(o => o.customerId === customerId);
    },
    
    getAvailableDeliveryPartners() {
        return this.deliveryPartners.filter(p => p.status === 'available');
    },
    
    getActiveDeliveriesByPartner(partnerId) {
        return this.activeDeliveries.filter(d => d.deliveryPartnerId === partnerId);
    }
};

// Initialize state when script loads
document.addEventListener('DOMContentLoaded', () => {
    VeriFarmState.initialize();
});
