// Main application class
class PuneNestApp {
    constructor() {
        this.properties = [];
        this.currentIndex = 0;
        this.currentCard = null;
        this.filters = {
            type: 'all',
            bhk: '',
            budget: '',
            area: ''
        };
        
        // Touch handling
        this.startX = 0;
        this.startY = 0;
        this.currentX = 0;
        this.currentY = 0;
        this.isDragging = false;
        
        // Performance optimization
        this.isAnimating = false;
        this.loadingMore = false;
        
        this.init();
    }

    async init() {
        this.showLoading();
        await this.loadProperties();
        this.setupEventListeners();
        this.createCards();
        this.hideLoading();
        this.checkOnlineStatus();
        
        // Analytics
        Analytics.trackEvent('app_launched');
    }

    showLoading() {
        document.getElementById('loadingScreen').style.display = 'flex';
    }

    hideLoading() {
        const loadingScreen = document.getElementById('loadingScreen');
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }

    async loadProperties() {
        try {
            this.properties = await API.getProperties(this.filters);
        } catch (error) {
            console.error('Failed to load properties:', error);
            this.showError('Failed to load properties. Please try again.');
        }
    }

    setupEventListeners() {
        // Online/offline detection
        window.addEventListener('online', () => this.handleOnlineStatus(true));
        window.addEventListener('offline', () => this.handleOnlineStatus(false));
        
        // Modal click outside to close
        window.addEventListener('click', (event) => {
            if (event.target.classList.contains('modal')) {
                event.target.classList.remove('active');
            }
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.swipeLeft();
            if (e.key === 'ArrowRight') this.swipeRight();
            if (e.key === 'ArrowUp') this.showInfo();
            if (e.key === 'Escape') this.closeAllModals();
        });
    }

    checkOnlineStatus() {
        this.handleOnlineStatus(navigator.onLine);
    }

    handleOnlineStatus(isOnline) {
        const offlineNotice = document.getElementById('offlineNotice');
        if (isOnline) {
            offlineNotice.classList.add('hidden');
        } else {
            offlineNotice.classList.remove('hidden');
        }
    }

    createCards() {
        const stack = document.getElementById('cardStack');
        stack.innerHTML = '';

        if (this.properties.length === 0) {
            this.showEmptyState();
            return;
        }

        this.hideEmptyState();

        // Create cards for next 3 properties
        for (let i = 0; i < Math.min(3, this.properties.length); i++) {
            const card = this.createCard(this.properties[i], i);
            stack.appendChild(card);
        }

        this.currentCard = stack.firstChild;
        if (this.currentCard) {
            this.setupCardListeners(this.currentCard);
        }
    }

    createCard(property, index) {
        const card = document.createElement('div');
        card.className = 'property-card';
        card.dataset.id = property.id;
        card.style.zIndex = 100 - index;
        card.style.transform = `scale(${1 - index * 0.05}) translateY(${index * 10}px)`;

        const verifiedBadge = property.verified ? 
            '<div class="card-badge"><i class="fas fa-check-circle"></i> Verified</div>' : '';

        card.innerHTML = `
            <div class="swipe-indicator nope-indicator">NOPE</div>
            <div class="swipe-indicator like-indicator">LIKE</div>
            <div class="card-image">
                <i class="fas fa-home"></i>
                ${verifiedBadge}
            </div>
            <div class="card-content">
                <div>
                    <div class="card-price">₹${property.rent.toLocaleString()}/mo</div>
                    <div class="card-title">${property.title}</div>
                    <div class="card-location">
                        <i class="fas fa-map-marker-alt"></i>
                        ${property.location}
                    </div>
                    <div class="card-features">
                        <div class="feature">
                            <i class="fas fa-bed"></i>
                            ${property.bhk} BHK
                        </div>
                        <div class="feature">
                            <i class="fas fa-bath"></i>
                            ${property.features.bathrooms} Bath
                        </div>
                        <div class="feature">
                            <i class="fas fa-expand"></i>
                            ${property.sqft} sqft
                        </div>
                    </div>
                </div>
                <div class="card-tags">
                    ${property.tags.slice(0, 3).map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
            </div>
        `;

        return card;
    }

    setupCardListeners(card) {
        // Touch events
        card.addEventListener('touchstart', this.handleDragStart.bind(this), { passive: false });
        card.addEventListener('touchmove', this.handleDragMove.bind(this), { passive: false });
        card.addEventListener('touchend', this.handleDragEnd.bind(this));
        
        // Mouse events for desktop
        card.addEventListener('mousedown', this.handleDragStart.bind(this));
        card.addEventListener('mousemove', this.handleDragMove.bind(this));
        card.addEventListener('mouseup', this.handleDragEnd.bind(this));
        card.addEventListener('mouseleave', this.handleDragEnd.bind(this));
    }

    handleDragStart(e) {
        if (this.isAnimating) return;
        
        // Don't start drag on badges or content that should be clickable
        if (e.target.closest('.card-badge') || e.target.closest('.card-content')) {
            return;
        }

        this.isDragging = true;
        const touch = e.touches ? e.touches[0] : e;
        this.startX = touch.clientX;
        this.startY = touch.clientY;
        this.currentCard.style.transition = 'none';
        e.preventDefault();
        
        // Haptic feedback simulation
        this.vibrate(10);
    }

    handleDragMove(e) {
        if (!this.isDragging || this.isAnimating) return;

        const touch = e.touches ? e.touches[0] : e;
        this.currentX = touch.clientX - this.startX;
        this.currentY = touch.clientY - this.startY;

        const rotate = this.currentX * 0.1;
        this.currentCard.style.transform = `translate(${this.currentX}px, ${this.currentY}px) rotate(${rotate}deg)`;

        // Show indicators based on swipe direction and threshold
        const threshold = 80;
        if (this.currentX > threshold) {
            this.currentCard.classList.add('swiping-right');
            this.currentCard.classList.remove('swiping-left');
        } else if (this.currentX < -threshold) {
            this.currentCard.classList.add('swiping-left');
            this.currentCard.classList.remove('swiping-right');
        } else {
            this.currentCard.classList.remove('swiping-left', 'swiping-right');
        }

        e.preventDefault();
    }

    handleDragEnd(e) {
        if (!this.isDragging || this.isAnimating) return;

        this.isDragging = false;
        const threshold = 120;

        if (Math.abs(this.currentX) > threshold) {
            // Swipe threshold reached
            if (this.currentX > 0) {
                this.animateSwipeRight();
            } else {
                this.animateSwipeLeft();
            }
        } else {
            // Reset position
            this.resetCardPosition();
        }

        this.currentX = 0;
        this.currentY = 0;
    }

    resetCardPosition() {
        this.currentCard.style.transition = 'transform 0.3s ease';
        this.currentCard.style.transform = 'translate(0, 0) rotate(0)';
        this.currentCard.classList.remove('swiping-left', 'swiping-right');
    }

    animateSwipeRight() {
        if (this.isAnimating) return;
        this.isAnimating = true;
        
        this.currentCard.classList.add('card-removing');
        this.currentCard.style.transition = 'transform 0.3s ease';
        this.currentCard.style.transform = `translate(${window.innerWidth}px, ${this.currentY}px) rotate(30deg)`;
        
        this.vibrate(20);
        
        setTimeout(() => {
            this.handleLike();
            this.removeCard();
        }, 300);
    }

    animateSwipeLeft() {
        if (this.isAnimating) return;
        this.isAnimating = true;
        
        this.currentCard.classList.add('card-removing');
        this.currentCard.style.transition = 'transform 0.3s ease';
        this.currentCard.style.transform = `translate(-${window.innerWidth}px, ${this.currentY}px) rotate(-30deg)`;
        
        this.vibrate(20);
        
        setTimeout(() => {
            this.handleNope();
            this.removeCard();
        }, 300);
    }

    async removeCard() {
        if (this.currentCard) {
            this.currentCard.remove();
        }

        this.properties.shift();
        this.isAnimating = false;
        
        // Update card stack positions with smooth animation
        const cards = document.querySelectorAll('.property-card');
        cards.forEach((card, index) => {
            card.style.transition = 'transform 0.3s ease';
            card.style.transform = `scale(${1 - index * 0.05}) translateY(${index * 10}px)`;
            card.style.zIndex = 100 - index;
        });

        // Add new card if available
        if (this.properties.length > 2) {
            await this.addNewCard();
        }

        // Set new current card
        this.currentCard = document.querySelector('.property-card');
        if (this.currentCard) {
            this.setupCardListeners(this.currentCard);
        } else {
            this.showEmptyState();
        }
    }

    async addNewCard() {
        // Check if we need to load more properties
        if (this.properties.length <= 5 && !this.loadingMore) {
            this.loadingMore = true;
            try {
                const moreProperties = await API.getProperties({
                    ...this.filters,
                    excludeViewed: true
                });
                
                // Add new properties that aren't already in current list
                const newProperties = moreProperties.filter(p => 
                    !this.properties.find(existing => existing.id === p.id)
                );
                
                this.properties.push(...newProperties);
            } catch (error) {
                console.error('Failed to load more properties:', error);
            }
            this.loadingMore = false;
        }

        // Create new card
        if (this.properties.length > 2) {
            const stack = document.getElementById('cardStack');
            const newCard = this.createCard(this.properties[2], 2);
            stack.appendChild(newCard);
        }
    }

    // Public methods for buttons
    swipeLeft() {
        if (this.currentCard && !this.isAnimating) {
            this.currentX = -200;
            this.currentY = 0;
            this.animateSwipeLeft();
        }
    }

    swipeRight() {
        if (this.currentCard && !this.isAnimating) {
            this.currentX = 200;
            this.currentY = 0;
            this.animateSwipeRight();
        }
    }

    async handleNope() {
        const propertyId = parseInt(this.currentCard.dataset.id);
        await API.saveUserAction(propertyId, 'reject');
        Analytics.propertyRejected(propertyId);
        
        console.log('Property rejected:', propertyId);
    }

    async handleLike() {
        const propertyId = parseInt(this.currentCard.dataset.id);
        await API.saveUserAction(propertyId, 'like');
        Analytics.propertyLiked(propertyId);
        
        console.log('Property liked:', propertyId);
        
        // Show success feedback
        this.showToast('Property saved to favorites!', 'success');
    }

    showInfo() {
        if (!this.currentCard) return;

        const propertyId = parseInt(this.currentCard.dataset.id);
        const property = allProperties.find(p => p.id === propertyId);
        
        if (!property) return;

        Analytics.propertyViewed(propertyId);
        this.displayPropertyDetails(property);
        this.openModal('infoModal');
    }

    displayPropertyDetails(property) {
        const modalBody = document.getElementById('modalBody');
        modalBody.innerHTML = `
            <div class="detail-image">
                <i class="fas fa-home"></i>
            </div>
            
            <div class="detail-section">
                <h2 style="color: var(--dark); margin-bottom: 0.5rem;">${property.title}</h2>
                <div class="card-location" style="font-size: 1rem; margin-bottom: 1rem;">
                    <i class="fas fa-map-marker-alt"></i>
                    ${property.location} • ${property.distance}
                </div>
                <div class="card-price" style="margin-bottom: 1rem;">₹${property.rent.toLocaleString()}/month</div>
                <div style="color: var(--secondary); font-weight: 600; margin-bottom: 1rem;">${property.available}</div>
            </div>

            <div class="detail-section">
                <h3>Property Details</h3>
                <div class="detail-grid">
                    <div class="detail-item">
                        <div class="detail-item-label">BHK</div>
                        <div class="detail-item-value">${property.bhk}</div>
                    </div>
                    <div class="detail-item">
                        <div class="detail-item-label">Area</div>
                        <div class="detail-item-value">${property.sqft} sqft</div>
                    </div>
                    <div class="detail-item">
                        <div class="detail-item-label">Furnishing</div>
                        <div class="detail-item-value">${property.furnishing.split(' ')[0]}</div>
                    </div>
                </div>
            </div>

            <div class="detail-section">
                <h3>Amenities</h3>
                <div class="card-tags">
                    ${property.amenities.map(amenity => `<span class="tag">${amenity}</span>`).join('')}
                </div>
            </div>

            <div class="detail-section">
                <h3>Nearby Places</h3>
                <div class="card-tags">
                    ${property.nearbyPlaces.map(place => `<span class="tag">${place}</span>`).join('')}
                </div>
            </div>

            <div class="detail-section">
                <h3>Description</h3>
                <p class="description">${property.description}</p>
            </div>

            <div class="detail-section">
                <h3>Owner</h3>
                <div class="owner-info">
                    <div class="owner-avatar">${property.owner.charAt(0)}</div>
                    <div>
                        <div class="owner-name">${property.owner}</div>
                        <div class="owner-label">Property Owner</div>
                    </div>
                </div>
            </div>

            <button class="contact-btn" onclick="app.contactOwner('${property.contact}', ${property.id})">
                <i class="fas fa-phone"></i>
                Contact Owner
            </button>
        `;
    }

    async contactOwner(contact, propertyId) {
        try {
            // Simulate contact owner action
            const result = await API.contactOwner(propertyId, 'Interested in your property');
            Analytics.contactOwner(propertyId);
            
            this.showToast('Contact request sent!', 'success');
            
            // In real app, this would open WhatsApp/Phone/Email
            const message = `Hi! I'm interested in your property listed on PuneNest. Can we discuss?`;
            const whatsappUrl = `https://wa.me/${contact.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
            
            // For demo, just show alert
            setTimeout(() => {
                if (confirm('Open WhatsApp to contact owner?')) {
                    window.open(whatsappUrl, '_blank');
                }
            }, 1000);
            
        } catch (error) {
            console.error('Failed to contact owner:', error);
            this.showToast('Failed to send contact request', 'error');
        }
    }

    // Filter and modal methods
    openFilters() {
        this.openModal('filtersModal');
    }

    selectType(button, type) {
        document.querySelectorAll('[data-type]').forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        this.filters.type = type;
    }

    async applyFilters() {
        this.filters.bhk = document.getElementById('bhkFilter').value;
        this.filters.budget = document.getElementById('budgetFilter').value;
        this.filters.area = document.getElementById('areaFilter').value;

        Analytics.filtersApplied(this.filters);

        this.showLoading();
        await this.loadProperties();
        this.currentIndex = 0;
        this.createCards();
        this.hideLoading();
        this.closeModal('filtersModal');
        
        this.showToast(`Found ${this.properties.length} properties`, 'info');
    }

    async resetCards() {
        this.filters = {
            type: 'all',
            bhk: '',
            budget: '',
            area: ''
        };
        
        this.showLoading();
        await this.loadProperties();
        this.currentIndex = 0;
        this.createCards();
        this.hideLoading();
        
        Analytics.trackEvent('cards_reset');
    }

    openProfile() {
        // TODO: Implement profile page
        this.showToast('Profile feature coming soon!', 'info');
    }

    // Modal utilities
    openModal(modalId) {
        document.getElementById(modalId).classList.add('active');
    }

    closeModal(modalId) {
        document.getElementById(modalId).classList.remove('active');
    }

    closeAllModals() {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.remove('active');
        });
    }

    // UI utilities
    showEmptyState() {
        document.getElementById('emptyState').classList.remove('hidden');
    }

    hideEmptyState() {
        document.getElementById('emptyState').classList.add('hidden');
    }

    showToast(message, type = 'info') {
        // Create toast element
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.style.cssText = `
            position: fixed;
            top: 100px;
            left: 50%;
            transform: translateX(-50%);
            background: ${type === 'success' ? 'var(--secondary)' : type === 'error' ? 'var(--danger)' : 'var(--primary)'};
            color: white;
            padding: 1rem 2rem;
            border-radius: 25px;
            z-index: 1000;
            font-weight: 600;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            animation: slideDown 0.3s ease;
        `;
        toast.textContent = message;
        
        document.body.appendChild(toast);
        
        // Remove after 3 seconds
        setTimeout(() => {
            toast.style.animation = 'slideUp 0.3s ease forwards';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
        
        // Add CSS animations if not already present
        if (!document.getElementById('toastStyles')) {
            const style = document.createElement('style');
            style.id = 'toastStyles';
            style.textContent = `
                @keyframes slideDown {
                    from { transform: translateX(-50%) translateY(-100%); opacity: 0; }
                    to { transform: translateX(-50%) translateY(0); opacity: 1; }
                }
                @keyframes slideUp {
                    from { transform: translateX(-50%) translateY(0); opacity: 1; }
                    to { transform: translateX(-50%) translateY(-100%); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }
    }

    showError(message) {
        this.showToast(message, 'error');
    }

    // Utility methods
    vibrate(duration = 50) {
        if ('vibrate' in navigator) {
            navigator.vibrate(duration);
        }
    }
}

// Initialize app when DOM is loaded
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new PuneNestApp();
});

// Service Worker registration for offline support
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}