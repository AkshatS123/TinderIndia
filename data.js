// Property data structure
const allProperties = [
    {
        id: 1,
        type: 'apartment',
        bhk: 2,
        rent: 18000,
        title: 'Modern 2BHK near Symbiosis',
        location: 'Viman Nagar',
        area: 'Viman Nagar',
        sqft: 950,
        furnishing: 'Fully Furnished',
        verified: true,
        features: { bathrooms: 2, balcony: 1, parking: 1 },
        tags: ['Pet Friendly', 'WiFi', 'Gym'],
        distance: '5 min walk to Symbiosis',
        available: 'Available from Dec 1',
        owner: 'Rajesh Kumar',
        contact: '+91 98765 43210',
        description: 'Spacious 2BHK apartment with all modern amenities. Close to colleges, hospitals, and shopping areas. Perfect for students and young professionals.',
        images: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=500'],
        amenities: ['AC', 'Refrigerator', 'Washing Machine', 'TV', 'WiFi', 'Parking'],
        nearbyPlaces: ['Symbiosis College - 0.5 km', 'Phoenix Mall - 2 km', 'Metro Station - 1 km']
    },
    {
        id: 2,
        type: 'pg',
        bhk: 1,
        rent: 8500,
        title: 'Boys PG with Food',
        location: 'Kothrud',
        area: 'Kothrud',
        sqft: 200,
        furnishing: 'Fully Furnished',
        verified: true,
        features: { bathrooms: 1, balcony: 0, parking: 0 },
        tags: ['Food Included', 'WiFi', 'AC'],
        distance: '10 min to Fergusson College',
        available: 'Immediate',
        owner: 'PG Accommodation',
        contact: '+91 98123 45678',
        description: 'Comfortable PG accommodation with 3 meals a day, WiFi, and all amenities included. Clean and safe environment.',
        images: ['https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=500'],
        amenities: ['3 Meals', 'WiFi', 'AC', 'Laundry', 'Housekeeping'],
        nearbyPlaces: ['Fergusson College - 1 km', 'Law College - 1.5 km', 'Karve Road - 0.8 km']
    },
    {
        id: 3,
        type: 'apartment',
        bhk: 3,
        rent: 35000,
        title: 'Spacious 3BHK in Gated Community',
        location: 'Hinjewadi',
        area: 'Hinjewadi',
        sqft: 1400,
        furnishing: 'Semi Furnished',
        verified: true,
        features: { bathrooms: 3, balcony: 2, parking: 2 },
        tags: ['Clubhouse', 'Swimming Pool', 'Security'],
        distance: 'Near IT Parks',
        available: 'Available from Jan 15',
        owner: 'Priya Sharma',
        contact: '+91 98234 56789',
        description: 'Premium 3BHK in gated community with world-class amenities and 24/7 security. Perfect for families.',
        images: ['https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=500'],
        amenities: ['Swimming Pool', 'Gym', 'Clubhouse', 'Security', 'Power Backup', 'Elevator'],
        nearbyPlaces: ['TCS - 2 km', 'Infosys - 3 km', 'Rajiv Gandhi IT Park - 1.5 km']
    },
    {
        id: 4,
        type: 'shared',
        bhk: 2,
        rent: 9000,
        title: 'Shared Flat for Working Professionals',
        location: 'Baner',
        area: 'Baner',
        sqft: 1100,
        furnishing: 'Fully Furnished',
        verified: false,
        features: { bathrooms: 2, balcony: 1, parking: 1 },
        tags: ['WiFi', 'Maid Service'],
        distance: '15 min to Hinjewadi',
        available: 'Immediate',
        owner: 'Amit Patel',
        contact: '+91 98345 67890',
        description: 'Looking for one flatmate to share a spacious 2BHK. Ideal for working professionals. Current flatmate is very friendly.',
        images: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500'],
        amenities: ['WiFi', 'Maid Service', 'AC', 'Refrigerator', 'Washing Machine'],
        nearbyPlaces: ['Balewadi Stadium - 2 km', 'Aundh - 3 km', 'Baner IT Park - 1 km']
    },
    {
        id: 5,
        type: 'apartment',
        bhk: 1,
        rent: 12000,
        title: 'Cozy 1BHK Studio',
        location: 'Koregaon Park',
        area: 'Koregaon Park',
        sqft: 550,
        furnishing: 'Fully Furnished',
        verified: true,
        features: { bathrooms: 1, balcony: 1, parking: 1 },
        tags: ['WiFi', 'Power Backup'],
        distance: 'Near Cafes & Restaurants',
        available: 'Available from Dec 10',
        owner: 'Neha Singh',
        contact: '+91 99123 45678',
        description: 'Perfect studio apartment for singles or couples in the heart of Koregaon Park. Walking distance to cafes and restaurants.',
        images: ['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=500'],
        amenities: ['WiFi', 'Power Backup', 'AC', 'Refrigerator', 'Microwave'],
        nearbyPlaces: ['Hard Rock Cafe - 0.5 km', 'German Bakery - 0.3 km', 'Osho Ashram - 1 km']
    },
    {
        id: 6,
        type: 'apartment',
        bhk: 2,
        rent: 22000,
        title: 'Premium 2BHK with City View',
        location: 'Viman Nagar',
        area: 'Viman Nagar',
        sqft: 1050,
        furnishing: 'Fully Furnished',
        verified: true,
        features: { bathrooms: 2, balcony: 2, parking: 1 },
        tags: ['Gym', 'Swimming Pool', 'Lift'],
        distance: 'Near Phoenix Mall',
        available: 'Available from Dec 20',
        owner: 'Vivek Reddy',
        contact: '+91 98789 01234',
        description: 'Luxury apartment with stunning city views and premium amenities. High-floor apartment with excellent ventilation.',
        images: ['https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=500'],
        amenities: ['Gym', 'Swimming Pool', 'Elevator', 'Security', 'WiFi', 'Power Backup'],
        nearbyPlaces: ['Phoenix Mall - 1 km', 'Airport - 5 km', 'EON IT Park - 2 km']
    },
    {
        id: 7,
        type: 'pg',
        bhk: 1,
        rent: 7500,
        title: 'Girls PG near MIT-WPU',
        location: 'Kothrud',
        area: 'Kothrud',
        sqft: 180,
        furnishing: 'Fully Furnished',
        verified: true,
        features: { bathrooms: 1, balcony: 0, parking: 0 },
        tags: ['Girls Only', 'WiFi', 'Food'],
        distance: '5 min to MIT-WPU',
        available: 'Immediate',
        owner: 'Sunita Hostel',
        contact: '+91 98678 90123',
        description: 'Safe and secure PG for girls with homely food and friendly environment. Strict security measures in place.',
        images: ['https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500'],
        amenities: ['Food', 'WiFi', 'Security', 'Laundry', 'Housekeeping', 'Common Area'],
        nearbyPlaces: ['MIT-WPU - 0.5 km', 'Paud Road - 1 km', 'NCP College - 2 km']
    },
    {
        id: 8,
        type: 'shared',
        bhk: 3,
        rent: 11000,
        title: 'Spacious Shared 3BHK',
        location: 'Hinjewadi',
        area: 'Hinjewadi',
        sqft: 1300,
        furnishing: 'Semi Furnished',
        verified: false,
        features: { bathrooms: 2, balcony: 1, parking: 1 },
        tags: ['WiFi', 'Power Backup'],
        distance: 'Walking distance to IT companies',
        available: 'Immediate',
        owner: 'Tech Professionals',
        contact: '+91 98890 12345',
        description: 'Looking for 2 flatmates. Currently 1 person staying. Great location for IT professionals. Very close to major IT parks.',
        images: ['https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=500'],
        amenities: ['WiFi', 'Power Backup', 'AC', 'Refrigerator', 'Washing Machine', 'Security'],
        nearbyPlaces: ['Wipro - 1 km', 'TCS - 1.5 km', 'Hinjewadi IT Park - 0.8 km']
    },
    {
        id: 9,
        type: 'apartment',
        bhk: 2,
        rent: 25000,
        title: 'Luxury 2BHK with Amenities',
        location: 'Wakad',
        area: 'Wakad',
        sqft: 1200,
        furnishing: 'Fully Furnished',
        verified: true,
        features: { bathrooms: 2, balcony: 2, parking: 2 },
        tags: ['Gym', 'Swimming Pool', 'Garden'],
        distance: 'Near Wakad IT Hub',
        available: 'Available from Jan 1',
        owner: 'Ravi Mehta',
        contact: '+91 98567 89012',
        description: 'Brand new luxury apartment with top-notch amenities and modern fittings. Perfect for executives and small families.',
        images: ['https://images.unsplash.com/photo-1505843513577-22bb7d21e455?w=500'],
        amenities: ['Gym', 'Swimming Pool', 'Garden', 'Security', 'Elevator', 'Club House'],
        nearbyPlaces: ['Wipro Wakad - 1 km', 'Dmart - 0.5 km', 'Wakad Metro - 2 km']
    },
    {
        id: 10,
        type: 'pg',
        bhk: 1,
        rent: 9500,
        title: 'Premium Co-living Space',
        location: 'Baner',
        area: 'Baner',
        sqft: 250,
        furnishing: 'Fully Furnished',
        verified: true,
        features: { bathrooms: 1, balcony: 1, parking: 0 },
        tags: ['Co-working Space', 'Events', 'Community'],
        distance: 'Near Baner IT Parks',
        available: 'Immediate',
        owner: 'Urban Living',
        contact: '+91 98345 67891',
        description: 'Modern co-living space with community events, co-working area, and networking opportunities. Perfect for young professionals.',
        images: ['https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=500'],
        amenities: ['Co-working Space', 'Events', 'WiFi', 'Gym', 'Laundry', 'Community Kitchen'],
        nearbyPlaces: ['Persistent Systems - 1.5 km', 'Cummins - 2 km', 'Baner Road - 0.5 km']
    }
];

// User preferences and saved properties
let userPreferences = {
    budget: { min: 0, max: 100000 },
    bhk: [],
    areas: [],
    propertyTypes: [],
    amenities: []
};

let likedProperties = JSON.parse(localStorage.getItem('likedProperties')) || [];
let rejectedProperties = JSON.parse(localStorage.getItem('rejectedProperties')) || [];
let viewedProperties = JSON.parse(localStorage.getItem('viewedProperties')) || [];

// Save to localStorage
function saveToStorage() {
    localStorage.setItem('likedProperties', JSON.stringify(likedProperties));
    localStorage.setItem('rejectedProperties', JSON.stringify(rejectedProperties));
    localStorage.setItem('viewedProperties', JSON.stringify(viewedProperties));
    localStorage.setItem('userPreferences', JSON.stringify(userPreferences));
}

// API simulation functions
const API = {
    // Simulate network delay
    delay: (ms = 500) => new Promise(resolve => setTimeout(resolve, ms)),
    
    // Get properties with filters
    async getProperties(filters = {}) {
        await this.delay();
        
        let filtered = allProperties.filter(property => {
            // Filter out already viewed properties if user wants fresh content
            if (filters.excludeViewed && viewedProperties.includes(property.id)) {
                return false;
            }
            
            // Type filter
            if (filters.type && filters.type !== 'all' && property.type !== filters.type) {
                return false;
            }
            
            // BHK filter
            if (filters.bhk && property.bhk !== parseInt(filters.bhk)) {
                return false;
            }
            
            // Budget filter
            if (filters.budget && property.rent > parseInt(filters.budget)) {
                return false;
            }
            
            // Area filter
            if (filters.area && property.area !== filters.area) {
                return false;
            }
            
            return true;
        });
        
        // Randomize order for variety
        return filtered.sort(() => Math.random() - 0.5);
    },
    
    // Get single property details
    async getProperty(id) {
        await this.delay(300);
        return allProperties.find(p => p.id === id);
    },
    
    // Save user action
    async saveUserAction(propertyId, action) {
        await this.delay(200);
        
        if (action === 'like') {
            if (!likedProperties.includes(propertyId)) {
                likedProperties.push(propertyId);
            }
        } else if (action === 'reject') {
            if (!rejectedProperties.includes(propertyId)) {
                rejectedProperties.push(propertyId);
            }
        }
        
        if (!viewedProperties.includes(propertyId)) {
            viewedProperties.push(propertyId);
        }
        
        saveToStorage();
        return { success: true };
    },
    
    // Get user's liked properties
    async getLikedProperties() {
        await this.delay();
        return allProperties.filter(p => likedProperties.includes(p.id));
    },
    
    // Contact owner (simulate)
    async contactOwner(propertyId, message) {
        await this.delay(1000);
        
        // In real app, this would send email/SMS/WhatsApp
        console.log(`Contact request sent for property ${propertyId}: ${message}`);
        
        return {
            success: true,
            message: 'Contact request sent successfully!'
        };
    }
};

// Analytics and tracking
const Analytics = {
    trackEvent(eventName, properties = {}) {
        // In real app, send to analytics service
        console.log(`Analytics: ${eventName}`, properties);
        
        // Store locally for demo
        const events = JSON.parse(localStorage.getItem('analyticsEvents')) || [];
        events.push({
            event: eventName,
            properties,
            timestamp: new Date().toISOString()
        });
        
        // Keep only last 100 events
        if (events.length > 100) {
            events.splice(0, events.length - 100);
        }
        
        localStorage.setItem('analyticsEvents', JSON.stringify(events));
    },
    
    // Common events
    propertyViewed(propertyId) {
        this.trackEvent('property_viewed', { propertyId });
    },
    
    propertyLiked(propertyId) {
        this.trackEvent('property_liked', { propertyId });
    },
    
    propertyRejected(propertyId) {
        this.trackEvent('property_rejected', { propertyId });
    },
    
    filtersApplied(filters) {
        this.trackEvent('filters_applied', filters);
    },
    
    contactOwner(propertyId) {
        this.trackEvent('contact_owner', { propertyId });
    }
};