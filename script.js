document.addEventListener('DOMContentLoaded', function() {
    // Variables
    const header = document.querySelector('.header');
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const pricingToggle = document.getElementById('pricing-toggle');
    const testimonialSlider = document.querySelector('.testimonials-slider');
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const controlDots = document.querySelectorAll('.dot');
    const controlPrev = document.querySelector('.control-prev');
    const controlNext = document.querySelector('.control-next');
    
    // Header scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Mobile menu toggle
    mobileMenuToggle.addEventListener('click', function() {
        this.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!navMenu.contains(event.target) && !mobileMenuToggle.contains(event.target) && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
        }
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Close mobile menu if open
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
            }
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = header.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Pricing toggle functionality
    if (pricingToggle) {
        const amounts = document.querySelectorAll('.amount');
        const originalPrices = Array.from(amounts).map(amount => parseInt(amount.textContent));
        
        pricingToggle.addEventListener('change', function() {
            amounts.forEach((amount, index) => {
                if (this.checked) {
                    // Annual pricing (20% discount)
                    const annualPrice = Math.round(originalPrices[index] * 0.8 * 12);
                    amount.textContent = annualPrice;
                    document.querySelectorAll('.period').forEach(period => {
                        period.textContent = '/year';
                    });
                } else {
                    // Monthly pricing
                    amount.textContent = originalPrices[index];
                    document.querySelectorAll('.period').forEach(period => {
                        period.textContent = '/month';
                    });
                }
            });
        });
    }
    
    // Testimonial slider functionality
    let currentSlide = 0;
    const slideCount = testimonialCards.length;
    
    function updateSlider() {
        const slideWidth = testimonialCards[0].offsetWidth + parseInt(getComputedStyle(testimonialCards[0]).marginRight);
        testimonialSlider.style.transform = `translateX(-${currentSlide * slideWidth}px)`;
        
        // Update dots
        controlDots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slideCount;
        updateSlider();
    }
    
    function prevSlide() {
        currentSlide = (currentSlide - 1 + slideCount) % slideCount;
        updateSlider();
    }
    
    // Initialize slider
    if (testimonialSlider && testimonialCards.length > 0) {
        // Set initial position
        testimonialSlider.style.transition = 'transform 0.5s ease';
        
        // Add event listeners for controls
        controlNext.addEventListener('click', nextSlide);
        controlPrev.addEventListener('click', prevSlide);
        
        // Add event listeners for dots
        controlDots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currentSlide = index;
                updateSlider();
            });
        });
        
        // Auto slide every 5 seconds
        setInterval(nextSlide, 5000);
    }
    
    // Animation on scroll
    const animateElements = document.querySelectorAll('.feature-card, .pricing-card, .testimonial-card');
    
    function checkScroll() {
        animateElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('animate');
            }
        });
    }
    
    // Add animation class to elements
    animateElements.forEach(element => {
        element.classList.add('animate-on-scroll');
    });
    
    window.addEventListener('scroll', checkScroll);
    checkScroll(); // Check on initial load
    
    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        .animate-on-scroll {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .animate-on-scroll.animate {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);
});

// Dark Mode Toggle
const darkModeToggle = document.getElementById('dark-mode-toggle');

if (darkModeToggle) {
    darkModeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        // Save user preference to localStorage
        if (document.body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
    });

    // Apply saved theme on page load
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
    }
}