// Hexagon Plumbing Website JavaScript
document.addEventListener('DOMContentLoaded', function() {
    
    // Header scroll effect
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.borderBottom = '1px solid rgba(249, 115, 22, 0.3)';
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.96)';
            header.style.borderBottom = '1px solid rgba(249, 115, 22, 0.2)';
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    });
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = header.offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Emergency call tracking and effects
    const emergencyButtons = document.querySelectorAll('.btn-emergency, .emergency-contact a');
    emergencyButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Add emergency call effect
            this.style.transform = 'scale(1.1)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
            
            // Analytics event (placeholder for future implementation)
            console.log('Emergency call initiated:', this.href);
        });
    });
    
    // Service card interactions
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, index) => {
        // Add staggered animation
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        card.style.animationDelay = `${index * 0.1}s`;
        
        // Emergency service card special effects
        if (card.classList.contains('emergency')) {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-5px) scale(1.02)';
                this.style.boxShadow = '0 20px 40px rgba(220, 38, 38, 0.2)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
                this.style.boxShadow = 'var(--shadow)';
            });
        }
    });
    
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Special animation for emergency badge
                if (entry.target.classList.contains('emergency-badge')) {
                    entry.target.style.animation = 'blink 2s infinite, fadeInUp 0.6s ease';
                }
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.service-card, .review-card, .cert, .contact-method, .emergency-badge');
    animateElements.forEach(el => {
        observer.observe(el);
    });
    
    // Phone number validation and formatting
    function formatPhoneNumber(phone) {
        // Remove all non-digit characters
        const cleaned = phone.replace(/\D/g, '');
        
        // Format as (XXX) XXX-XXXX
        if (cleaned.length === 10) {
            return `(${cleaned.substring(0, 3)}) ${cleaned.substring(3, 6)}-${cleaned.substring(6)}`;
        }
        
        return phone;
    }
    
    // Enhanced emergency service detection
    const currentHour = new Date().getHours();
    const isEmergencyHours = currentHour < 7 || currentHour > 19;
    
    if (isEmergencyHours) {
        // Highlight emergency services during off-hours
        const emergencyElements = document.querySelectorAll('.emergency-badge, .btn-emergency');
        emergencyElements.forEach(element => {
            element.style.animation = 'pulse 2s infinite';
        });
        
        // Add emergency notice
        const emergencyNotice = document.createElement('div');
        emergencyNotice.innerHTML = `
            <div style="
                position: fixed;
                bottom: 20px;
                right: 20px;
                background: linear-gradient(135deg, #dc2626, #b91c1c);
                color: white;
                padding: 1rem 1.5rem;
                border-radius: 8px;
                box-shadow: 0 10px 25px rgba(220, 38, 38, 0.3);
                z-index: 1000;
                animation: slideInRight 0.5s ease;
            ">
                <strong>🚨 Emergency Service Available</strong><br>
                <small>Call now for 24/7 plumbing help!</small>
                <button onclick="this.parentElement.parentElement.remove()" style="
                    background: none;
                    border: none;
                    color: white;
                    font-size: 1.2rem;
                    cursor: pointer;
                    float: right;
                    margin-top: -5px;
                ">×</button>
            </div>
        `;
        document.body.appendChild(emergencyNotice);
    }
    
    // Review card hover effects
    const reviewCards = document.querySelectorAll('.review-card');
    reviewCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Contact form enhancement (if forms are added later)
    function enhanceContactForms() {
        const contactInputs = document.querySelectorAll('input[type="tel"]');
        
        contactInputs.forEach(input => {
            input.addEventListener('input', function() {
                this.value = formatPhoneNumber(this.value);
            });
        });
    }
    
    // Service guarantee animation
    const guaranteeItems = document.querySelectorAll('.service-guarantee li');
    guaranteeItems.forEach((item, index) => {
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, index * 200);
        
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // Hours display with current status
    function updateHoursStatus() {
        const now = new Date();
        const currentHour = now.getHours();
        const currentDay = now.getDay(); // 0 = Sunday, 6 = Saturday
        
        let isOpen = false;
        let status = '';
        
        // Check if it's emergency hours (always available)
        if (true) { // Emergency service is 24/7
            status = '🟢 Emergency Service Available';
            document.querySelector('.emergency-time').style.color = '#10b981';
        }
        
        // Check regular service hours
        if (currentDay >= 1 && currentDay <= 5) { // Monday to Friday
            if (currentHour >= 7 && currentHour < 19) {
                isOpen = true;
                status += ' | Regular Service Open';
            }
        } else if (currentDay === 6 || currentDay === 0) { // Weekend
            if (currentHour >= 8 && currentHour < 17) {
                isOpen = true;
                status += ' | Weekend Service Open';
            }
        }
        
        // Add status indicator to hours section
        const hoursSection = document.querySelector('.hours');
        if (hoursSection && !hoursSection.querySelector('.status-indicator')) {
            const statusDiv = document.createElement('div');
            statusDiv.className = 'status-indicator';
            statusDiv.innerHTML = `<p style="
                background: rgba(16, 185, 129, 0.2);
                color: #10b981;
                padding: 0.5rem;
                border-radius: 4px;
                text-align: center;
                font-size: 0.9rem;
                font-weight: 500;
                margin-top: 1rem;
            ">${status}</p>`;
            hoursSection.appendChild(statusDiv);
        }
    }
    
    updateHoursStatus();
    
    // Parallax effect for hero section
    const heroBg = document.querySelector('.hero-bg');
    
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const speed = scrolled * 0.3;
        
        if (heroBg) {
            heroBg.style.transform = `translateY(${speed}px)`;
        }
    });
    
    // Mobile menu functionality
    function initMobileMenu() {
        const nav = document.querySelector('.nav');
        const navToggle = document.createElement('button');
        navToggle.className = 'nav-toggle';
        navToggle.innerHTML = '☰';
        navToggle.style.cssText = `
            display: none;
            background: none;
            border: none;
            font-size: 1.5rem;
            color: var(--primary-color);
            cursor: pointer;
            padding: 0.5rem;
        `;
        
        const navBrand = document.querySelector('.nav-brand');
        navBrand.parentNode.insertBefore(navToggle, nav);
        
        navToggle.addEventListener('click', function() {
            nav.classList.toggle('mobile-active');
            this.innerHTML = nav.classList.contains('mobile-active') ? '×' : '☰';
        });
        
        function checkScreenSize() {
            if (window.innerWidth <= 768) {
                navToggle.style.display = 'block';
                nav.style.display = nav.classList.contains('mobile-active') ? 'flex' : 'none';
                
                if (nav.classList.contains('mobile-active')) {
                    nav.style.cssText = `
                        display: flex;
                        position: absolute;
                        top: 100%;
                        left: 0;
                        right: 0;
                        background: white;
                        flex-direction: column;
                        padding: 1rem;
                        box-shadow: var(--shadow);
                        border-top: 1px solid rgba(249, 115, 22, 0.2);
                    `;
                }
            } else {
                navToggle.style.display = 'none';
                nav.style.cssText = 'display: flex;';
                nav.classList.remove('mobile-active');
                navToggle.innerHTML = '☰';
            }
        }
        
        window.addEventListener('resize', checkScreenSize);
        checkScreenSize();
    }
    
    initMobileMenu();
    
    // Add CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        .nav-toggle:hover {
            color: var(--secondary-color) !important;
            transform: scale(1.1);
        }
        
        .mobile-active {
            animation: slideDown 0.3s ease;
        }
        
        @keyframes slideDown {
            from {
                opacity: 0;
                transform: translateY(-10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .feature {
            transition: transform 0.3s ease;
        }
        
        .feature:hover {
            transform: scale(1.05);
        }
    `;
    document.head.appendChild(style);
    
    // Initialize tooltips for service cards
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            if (this.classList.contains('emergency')) {
                // Show emergency service tooltip
                const tooltip = document.createElement('div');
                tooltip.textContent = 'Available 24/7 for urgent repairs!';
                tooltip.style.cssText = `
                    position: absolute;
                    top: -40px;
                    left: 50%;
                    transform: translateX(-50%);
                    background: var(--emergency-color);
                    color: white;
                    padding: 0.5rem 1rem;
                    border-radius: 4px;
                    font-size: 0.8rem;
                    white-space: nowrap;
                    z-index: 100;
                    opacity: 0;
                    animation: fadeIn 0.3s ease forwards;
                `;
                this.style.position = 'relative';
                this.appendChild(tooltip);
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const tooltip = this.querySelector('div[style*="position: absolute"]');
            if (tooltip) {
                tooltip.remove();
            }
        });
    });
    
    // Add fade-in animation keyframe
    const fadeInStyle = document.createElement('style');
    fadeInStyle.textContent = `
        @keyframes fadeIn {
            to { opacity: 1; }
        }
    `;
    document.head.appendChild(fadeInStyle);
    
    console.log('Hexagon Plumbing website initialized successfully!');
    console.log('Emergency services available 24/7!');
});