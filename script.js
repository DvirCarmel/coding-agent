// Advanced Animation Controller for WeCare Splash Page
class WeCareAnimations {
    constructor() {
        this.particles = [];
        this.isLoaded = false;
        this.init();
    }

    init() {
        this.createParticles();
        this.setupScrollAnimations();
        this.setupButtonInteractions();
        this.setupLoadingScreen();
        this.setupParallaxEffects();
        this.setupMorphingShapes();
        this.setupAdvancedTransitions();
    }

    // Particle System
    createParticles() {
        const container = document.getElementById('particleContainer');
        const particleCount = 50;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // Random positioning
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 6 + 's';
            particle.style.animationDuration = (Math.random() * 3 + 4) + 's';
            
            // Random size
            const size = Math.random() * 4 + 2;
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            
            container.appendChild(particle);
            this.particles.push(particle);
        }
    }

    // Loading Screen Management
    setupLoadingScreen() {
        const loadingScreen = document.getElementById('loadingScreen');
        
        // Simulate loading progress
        let progress = 0;
        const progressBar = document.querySelector('.loading-progress');
        
        const loadingInterval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress >= 100) {
                progress = 100;
                clearInterval(loadingInterval);
                
                // Hide loading screen after animation completes
                setTimeout(() => {
                    loadingScreen.classList.add('hidden');
                    this.isLoaded = true;
                    this.triggerEntranceAnimations();
                }, 500);
            }
            progressBar.style.width = progress + '%';
        }, 100);
    }

    // Entrance Animations
    triggerEntranceAnimations() {
        // Staggered animation for hero elements
        const heroElements = document.querySelectorAll('.hero-content > *');
        heroElements.forEach((element, index) => {
            element.style.animationDelay = (index * 0.2) + 's';
            element.classList.add('animate-in');
        });

        // Floating cards animation
        const cards = document.querySelectorAll('.floating-card');
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 1000 + (index * 200));
        });

        // Features section animation
        const features = document.querySelectorAll('.feature-item');
        this.observeElements(features, 'slideInUp');
    }

    // Scroll-based Animations
    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        // Observe elements for scroll animations
        const animatedElements = document.querySelectorAll('.feature-item, .floating-card');
        animatedElements.forEach(el => observer.observe(el));
    }

    // Button Interactions
    setupButtonInteractions() {
        const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
        
        buttons.forEach(button => {
            button.addEventListener('mouseenter', (e) => {
                this.createRippleEffect(e.target, e);
            });

            button.addEventListener('click', (e) => {
                this.createClickEffect(e.target, e);
            });
        });

        // Nav link hover effects
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('mouseenter', () => {
                this.createNavHoverEffect(link);
            });
        });
    }

    // Ripple Effect
    createRippleEffect(button, event) {
        const ripple = button.querySelector('.btn-ripple');
        if (ripple) {
            ripple.style.width = '0px';
            ripple.style.height = '0px';
            ripple.style.left = '50%';
            ripple.style.top = '50%';
            
            setTimeout(() => {
                ripple.style.width = '300px';
                ripple.style.height = '300px';
                ripple.style.left = '50%';
                ripple.style.top = '50%';
            }, 10);
        }
    }

    // Click Effect
    createClickEffect(button, event) {
        const rect = button.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        
        const clickEffect = document.createElement('div');
        clickEffect.style.position = 'absolute';
        clickEffect.style.left = x + 'px';
        clickEffect.style.top = y + 'px';
        clickEffect.style.width = '0px';
        clickEffect.style.height = '0px';
        clickEffect.style.background = 'rgba(255, 255, 255, 0.3)';
        clickEffect.style.borderRadius = '50%';
        clickEffect.style.transform = 'translate(-50%, -50%)';
        clickEffect.style.pointerEvents = 'none';
        clickEffect.style.transition = 'all 0.6s ease';
        
        button.style.position = 'relative';
        button.appendChild(clickEffect);
        
        setTimeout(() => {
            clickEffect.style.width = '200px';
            clickEffect.style.height = '200px';
            clickEffect.style.opacity = '0';
        }, 10);
        
        setTimeout(() => {
            clickEffect.remove();
        }, 600);
    }

    // Navigation Hover Effect
    createNavHoverEffect(link) {
        const glow = document.createElement('div');
        glow.style.position = 'absolute';
        glow.style.top = '0';
        glow.style.left = '0';
        glow.style.right = '0';
        glow.style.bottom = '0';
        glow.style.background = 'var(--gradient-primary)';
        glow.style.borderRadius = 'inherit';
        glow.style.filter = 'blur(10px)';
        glow.style.opacity = '0.3';
        glow.style.zIndex = '-1';
        glow.style.transition = 'opacity 0.3s ease';
        
        link.style.position = 'relative';
        link.appendChild(glow);
        
        setTimeout(() => {
            glow.style.opacity = '0.6';
        }, 10);
        
        link.addEventListener('mouseleave', () => {
            glow.style.opacity = '0';
            setTimeout(() => glow.remove(), 300);
        });
    }

    // Parallax Effects
    setupParallaxEffects() {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.gradient-orb');
            
            parallaxElements.forEach((element, index) => {
                const speed = 0.5 + (index * 0.1);
                element.style.transform = `translateY(${scrolled * speed}px)`;
            });
        });
    }

    // Morphing Shapes
    setupMorphingShapes() {
        const logoHeart = document.querySelector('.logo-heart');
        if (logoHeart) {
            setInterval(() => {
                logoHeart.style.borderRadius = Math.random() > 0.5 ? '50%' : '30%';
                setTimeout(() => {
                    logoHeart.style.borderRadius = '50%';
                }, 1000);
            }, 5000);
        }
    }

    // Advanced Transitions
    setupAdvancedTransitions() {
        // Smooth page transitions
        document.addEventListener('DOMContentLoaded', () => {
            document.body.style.opacity = '0';
            document.body.style.transition = 'opacity 0.5s ease';
            
            setTimeout(() => {
                document.body.style.opacity = '1';
            }, 100);
        });

        // Card hover effects
        const cards = document.querySelectorAll('.floating-card, .feature-item');
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-10px) scale(1.02)';
                card.style.boxShadow = '0 20px 40px rgba(99, 102, 241, 0.3)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
                card.style.boxShadow = 'var(--shadow-soft)';
            });
        });
    }

    // Element Observer Helper
    observeElements(elements, animationClass) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add(animationClass);
                }
            });
        }, { threshold: 0.1 });

        elements.forEach(el => observer.observe(el));
    }

    // Advanced Particle Physics
    updateParticles() {
        this.particles.forEach((particle, index) => {
            const rect = particle.getBoundingClientRect();
            const mouseX = this.mouseX || 0;
            const mouseY = this.mouseY || 0;
            
            const distance = Math.sqrt(
                Math.pow(rect.left - mouseX, 2) + Math.pow(rect.top - mouseY, 2)
            );
            
            if (distance < 100) {
                const force = (100 - distance) / 100;
                const angle = Math.atan2(rect.top - mouseY, rect.left - mouseX);
                const moveX = Math.cos(angle) * force * 2;
                const moveY = Math.sin(angle) * force * 2;
                
                particle.style.transform = `translate(${moveX}px, ${moveY}px)`;
            }
        });
    }

    // Mouse Tracking
    setupMouseTracking() {
        document.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
            this.updateParticles();
        });
    }

    // Performance Optimization
    optimizePerformance() {
        // Reduce animations on low-end devices
        if (navigator.hardwareConcurrency < 4) {
            document.querySelectorAll('.particle').forEach(particle => {
                particle.style.display = 'none';
            });
        }

        // Use requestAnimationFrame for smooth animations
        const animate = () => {
            this.updateParticles();
            requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
    }
}

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const animations = new WeCareAnimations();
    
    // Add CSS for dynamic animations
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            animation: slideInUp 0.8s ease-out forwards;
        }
        
        .floating-card {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s ease;
        }
        
        .feature-item {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s ease;
        }
        
        .feature-item.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        @keyframes slideInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
});

// Add smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-navigation');
});

// Add focus styles for accessibility
const focusStyle = document.createElement('style');
focusStyle.textContent = `
    .keyboard-navigation *:focus {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
    }
`;
document.head.appendChild(focusStyle);