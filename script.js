// Slider Functionality
class RescueSlider {
    constructor() {
        this.currentSlide = 0;
        this.slides = document.querySelectorAll('.slider-slide');
        this.totalSlides = this.slides.length;
        this.sliderTrack = document.querySelector('.slider-track');
        this.prevBtn = document.querySelector('.prev-btn');
        this.nextBtn = document.querySelector('.next-btn');
        this.dots = document.querySelectorAll('.dot');
        
        this.init();
    }
    
    init() {
        // Button event listeners
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.goToPrevSlide());
        }
        
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.goToNextSlide());
        }
        
        // Dot navigation
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => this.goToSlide(index));
        });
        
        // Auto-play slider (optional)
        this.startAutoPlay();
        
        // Touch/swipe support
        this.addTouchSupport();
    }
    
    goToSlide(index) {
        this.currentSlide = index;
        this.updateSlider();
    }
    
    goToNextSlide() {
        this.currentSlide = (this.currentSlide + 1) % this.totalSlides;
        this.updateSlider();
    }
    
    goToPrevSlide() {
        this.currentSlide = (this.currentSlide - 1 + this.totalSlides) % this.totalSlides;
        this.updateSlider();
    }
    
    updateSlider() {
        // Move slider track
        if (this.sliderTrack) {
            this.sliderTrack.style.transform = `translateX(-${this.currentSlide * 100}%)`;
        }
        
        // Update active dot
        this.dots.forEach((dot, index) => {
            if (index === this.currentSlide) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }
    
    startAutoPlay() {
        setInterval(() => {
            this.goToNextSlide();
        }, 5000); // Change slide every 5 seconds
    }
    
    addTouchSupport() {
        let startX = 0;
        let currentX = 0;
        let isDragging = false;
        
        const sliderWrapper = document.querySelector('.slider-wrapper');
        
        if (!sliderWrapper) return;
        
        sliderWrapper.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            isDragging = true;
        });
        
        sliderWrapper.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            currentX = e.touches[0].clientX;
        });
        
        sliderWrapper.addEventListener('touchend', () => {
            if (!isDragging) return;
            isDragging = false;
            
            const diffX = startX - currentX;
            const threshold = 50;
            
            if (Math.abs(diffX) > threshold) {
                if (diffX > 0) {
                    this.goToNextSlide();
                } else {
                    this.goToPrevSlide();
                }
            }
        });
    }
}

// Donation Box Functionality
class DonationBox {
    constructor() {
        this.selectedAmount = null;
        this.amountButtons = document.querySelectorAll('.amount-btn');
        this.customAmountInput = document.getElementById('custom-amount');
        this.donateButton = document.querySelector('.donate-button');
        this.donationForm = document.querySelector('.donation-form');
        
        this.init();
    }
    
    init() {
        // Amount button selection
        this.amountButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const amount = btn.dataset.amount;
                
                if (amount === 'custom') {
                    this.selectCustomAmount();
                } else {
                    this.selectAmount(parseInt(amount));
                    this.customAmountInput.value = '';
                }
            });
        });
        
        // Custom amount input
        if (this.customAmountInput) {
            this.customAmountInput.addEventListener('input', () => {
                if (this.customAmountInput.value) {
                    this.selectCustomAmount();
                }
            });
        }
        
        // Donate button
        if (this.donateButton) {
            this.donateButton.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleDonation();
            });
        }
    }
    
    selectAmount(amount) {
        this.selectedAmount = amount;
        
        // Update button styles
        this.amountButtons.forEach(btn => {
            if (parseInt(btn.dataset.amount) === amount) {
                btn.classList.add('selected');
            } else {
                btn.classList.remove('selected');
            }
        });
    }
    
    selectCustomAmount() {
        this.selectedAmount = null;
        
        // Remove selection from all buttons
        this.amountButtons.forEach(btn => {
            btn.classList.remove('selected');
        });
    }
    
    handleDonation() {
        const amount = this.customAmountInput.value 
            ? parseFloat(this.customAmountInput.value) 
            : this.selectedAmount;
        
        const name = document.getElementById('donor-name').value;
        const email = document.getElementById('donor-email').value;
        const isMonthly = document.getElementById('monthly-donation').checked;
        
        // Validation
        if (!amount || amount <= 0) {
            alert('Please select or enter a donation amount.');
            return;
        }
        
        if (!name || !email) {
            alert('Please fill in all required fields.');
            return;
        }
        
        // Simulate donation processing
        this.donateButton.innerHTML = '<span>Processing...</span>';
        this.donateButton.disabled = true;
        
        setTimeout(() => {
            alert(`Thank you, ${name}! Your ${isMonthly ? 'monthly' : 'one-time'} donation of $${amount.toFixed(2)} has been received. Your support makes a difference! ❤️`);
            
            // Reset form
            this.resetForm();
        }, 2000);
    }
    
    resetForm() {
        document.getElementById('donor-name').value = '';
        document.getElementById('donor-email').value = '';
        document.getElementById('custom-amount').value = '';
        document.getElementById('monthly-donation').checked = false;
        
        this.amountButtons.forEach(btn => {
            btn.classList.remove('selected');
        });
        
        this.selectedAmount = null;
        this.donateButton.innerHTML = '<span>Donate Now</span><span class="heart-icon">❤️</span>';
        this.donateButton.disabled = false;
    }
}

// Video Card Interactions
class VideoSection {
    constructor() {
        this.videoCards = document.querySelectorAll('.video-card');
        this.init();
    }
    
    init() {
        this.videoCards.forEach(card => {
            card.addEventListener('click', () => {
                // In a real implementation, this would open a video modal or navigate to video page
                const title = card.querySelector('h3').textContent;
                alert(`Playing: ${title}\n\nIn a real implementation, this would open the video player.`);
            });
        });
    }
}

// Smooth Scroll for CTA Button
function initSmoothScroll() {
    const ctaButton = document.querySelector('.cta-button');
    
    if (ctaButton) {
        ctaButton.addEventListener('click', () => {
            const donationSection = document.querySelector('.donation-section');
            if (donationSection) {
                donationSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new RescueSlider();
    new DonationBox();
    new VideoSection();
    initSmoothScroll();
    
    // Add fade-in animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe sections for scroll animations
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
});

