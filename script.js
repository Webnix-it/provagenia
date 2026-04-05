/* ========================================
   JavaScript - Main Functionality
======================================== */

document.addEventListener('DOMContentLoaded', function() {
    
    // ========================================
    // Loader
    // ========================================
    const loader = document.getElementById('loader');
    
    // Hide loader after page load
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 800);
    });
    
    // ========================================
    // Mobile Navigation
    // ========================================
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }
    
    // ========================================
    // Scroll Animations (Intersection Observer)
    // ========================================
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const fadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    fadeElements.forEach(element => {
        fadeObserver.observe(element);
    });
    
    // ========================================
    // Smooth Scroll for Anchor Links
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== '#' && href.length > 1) {
                const target = document.querySelector(href);
                
                if (target) {
                    e.preventDefault();
                    const navbarHeight = document.querySelector('.navbar').offsetHeight;
                    const targetPosition = target.offsetTop - navbarHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // ========================================
    // Contact Form Validation & Submission
    // ========================================
    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            
            // Reset errors
            clearErrors();
            
            // Validate
            let isValid = true;
            
            // Name validation
            if (name.length < 2) {
                showError('nameError', 'Il nome deve contenere almeno 2 caratteri');
                isValid = false;
            }
            
            // Email validation
            if (!isValidEmail(email)) {
                showError('emailError', 'Inserisci un\'email valida');
                isValid = false;
            }
            
            // Message validation
            if (message.length < 10) {
                showError('messageError', 'Il messaggio deve contenere almeno 10 caratteri');
                isValid = false;
            }
            
            // If valid, show success message
            if (isValid) {
                // Simulate form submission
                const submitBtn = contactForm.querySelector('.btn-submit');
                const originalText = submitBtn.innerHTML;
                
                // Show loading state
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Invio in corso...';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    // Hide form and show success message
                    contactForm.style.display = 'none';
                    successMessage.classList.add('show');
                    
                    // Reset button (in case user wants to send another message)
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    
                    // Reset form
                    contactForm.reset();
                }, 1500);
            }
        });
        
        // Real-time validation on input
        const inputs = contactForm.querySelectorAll('input, textarea');
        
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateInput(this);
            });
            
            input.addEventListener('input', function() {
                // Clear error when user starts typing
                const errorElement = document.getElementById(this.id + 'Error');
                if (errorElement) {
                    errorElement.textContent = '';
                }
            });
        });
    }
    
    // ========================================
    // Helper Functions
    // ========================================
    
    function showError(elementId, message) {
        const errorElement = document.getElementById(elementId);
        if (errorElement) {
            errorElement.textContent = message;
        }
    }
    
    function clearErrors() {
        document.querySelectorAll('.error-message').forEach(error => {
            error.textContent = '';
        });
    }
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    function validateInput(input) {
        const id = input.id;
        const value = input.value.trim();
        
        switch(id) {
            case 'name':
                if (value.length < 2) {
                    showError('nameError', 'Il nome deve contenere almeno 2 caratteri');
                }
                break;
            case 'email':
                if (!isValidEmail(value)) {
                    showError('emailError', 'Inserisci un\'email valida');
                }
                break;
            case 'message':
                if (value.length < 10) {
                    showError('messageError', 'Il messaggio deve contenere almeno 10 caratteri');
                }
                break;
        }
    }
    
    // ========================================
    // Navbar Background on Scroll
    // ========================================
    const navbar = document.querySelector('.navbar');
    
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(15, 23, 42, 0.98)';
                navbar.style.boxShadow = '0 5px 30px rgba(0, 0, 0, 0.3)';
            } else {
                navbar.style.background = 'rgba(15, 23, 42, 0.9)';
                navbar.style.boxShadow = 'none';
            }
        });
    }
    
    // ========================================
    // Parallax Effect for Hero Section
    // ========================================
    const hero = document.querySelector('.hero');
    
    if (hero) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const heroContent = hero.querySelector('.hero-content');
            
            if (heroContent && scrolled < window.innerHeight) {
                heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
                heroContent.style.opacity = 1 - (scrolled / window.innerHeight);
            }
        });
    }
    
    // ========================================
    // Card Hover Effect Enhancement
    // ========================================
    const cards = document.querySelectorAll('.card, .info-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            cards.forEach(c => {
                if (c !== card) {
                    c.style.opacity = '0.7';
                    c.style.transform = 'scale(0.98)';
                }
            });
        });
        
        card.addEventListener('mouseleave', function() {
            cards.forEach(c => {
                c.style.opacity = '1';
                c.style.transform = 'translateY(0) scale(1)';
            });
        });
    });
    
    // ========================================
    // Typing Effect for Hero (Optional Enhancement)
    // ========================================
    const subtitleElement = document.querySelector('.subtitle');
    
    if (subtitleElement) {
        const text = subtitleElement.textContent;
        subtitleElement.textContent = '';
        subtitleElement.style.opacity = '1';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                subtitleElement.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        };
        
        // Start typing effect after loader disappears
        setTimeout(typeWriter, 1000);
    }
    
});

// ========================================
// Console Welcome Message
// ========================================
console.log('%c👋 Ciao! Benvenuto nel mio portfolio.', 'font-size: 20px; font-weight: bold; color: #3b82f6;');
console.log('%cSviluppato con ❤️ usando HTML, CSS e JavaScript', 'font-size: 14px; color: #8b5cf6;');
