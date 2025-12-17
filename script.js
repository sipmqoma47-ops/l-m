/**
 * LM Industrial Suppliers - JavaScript
 * Mobile-First Interactive Functionality
 */

// ========== Navigation Menu Toggle ==========
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav__link');

// Toggle mobile menu
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
}

// Close menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    }
});

// ========== Active Navigation Link ==========
const sections = document.querySelectorAll('.section');

function highlightNavigation() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav__link[href="#${sectionId}"]`);
        
        if (navLink) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink.classList.add('active');
            } else {
                navLink.classList.remove('active');
            }
        }
    });
}

window.addEventListener('scroll', highlightNavigation);

// ========== Smooth Scrolling ==========
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        
        // Only prevent default for hash links
        if (href.startsWith('#')) {
            e.preventDefault();
            const targetId = href.substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const headerHeight = 70;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ========== Header Scroll Effect ==========
const header = document.getElementById('header');
let lastScrollY = window.pageYOffset;

function handleHeaderScroll() {
    const currentScrollY = window.pageYOffset;
    
    if (currentScrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    lastScrollY = currentScrollY;
}

window.addEventListener('scroll', handleHeaderScroll);

// ========== Scroll Reveal Animation ==========
const revealElements = document.querySelectorAll('.value-card, .service-card, .stat, .contact-method');

const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
            revealObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

revealElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(element);
});

// ========== Contact Form Handling ==========
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const company = formData.get('company');
        const email = formData.get('email');
        const phone = formData.get('phone');
        const message = formData.get('message');
        
        // Create WhatsApp message
        let whatsappMessage = `Hello, my name is ${name}`;
        
        if (company) {
            whatsappMessage += ` from ${company}`;
        }
        
        whatsappMessage += `.%0A%0A`;
        whatsappMessage += `Email: ${email}%0A`;
        whatsappMessage += `Phone: ${phone}%0A%0A`;
        whatsappMessage += `Message:%0A${encodeURIComponent(message)}`;
        
        // Redirect to WhatsApp
        const whatsappURL = `https://wa.me/27123456789?text=${whatsappMessage}`;
        window.open(whatsappURL, '_blank');
        
        // Reset form
        contactForm.reset();
        
        // Show success message
        showNotification('Form submitted! Redirecting to WhatsApp...', 'success');
    });
}

// ========== Notification System ==========
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: ${type === 'success' ? '#4CAF50' : '#2196F3'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        font-family: 'Work Sans', sans-serif;
        font-weight: 500;
        animation: slideIn 0.3s ease;
        max-width: 90%;
        word-wrap: break-word;
    `;
    
    // Add animation keyframes
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Append to body
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ========== Stats Counter Animation ==========
const statNumbers = document.querySelectorAll('.stat__number');

function animateCounter(element) {
    const target = element.textContent.trim();
    const isPlus = target.includes('+');
    const numericValue = parseInt(target.replace(/\D/g, ''));
    
    if (isNaN(numericValue)) return;
    
    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;
    const increment = numericValue / steps;
    let current = 0;
    
    const counter = setInterval(() => {
        current += increment;
        
        if (current >= numericValue) {
            current = numericValue;
            clearInterval(counter);
        }
        
        const displayValue = Math.floor(current);
        
        // Format the number
        if (target.includes('K')) {
            element.textContent = (displayValue / 1000).toFixed(0) + 'K' + (isPlus ? '+' : '');
        } else if (target.includes('/')) {
            element.textContent = target; // Keep as is for 24/7
        } else {
            element.textContent = displayValue + (isPlus ? '+' : '');
        }
    }, stepDuration);
}

// Observe stats for counter animation
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

statNumbers.forEach(stat => {
    statsObserver.observe(stat);
});

// ========== WhatsApp Button Enhancement ==========
const whatsappButton = document.querySelector('.whatsapp-float');

if (whatsappButton) {
    // Add tooltip on hover
    whatsappButton.setAttribute('title', 'Chat with us on WhatsApp');
    
    // Track clicks
    whatsappButton.addEventListener('click', () => {
        console.log('WhatsApp button clicked');
    });
}

// ========== Service Cards Interaction ==========
const serviceCards = document.querySelectorAll('.service-card');

serviceCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.borderLeft = '4px solid var(--color-primary)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.borderLeft = 'none';
    });
});

// ========== Initialize on Load ==========
window.addEventListener('load', () => {
    // Set initial active nav link
    highlightNavigation();
    
    // Add loaded class to body for animations
    document.body.classList.add('loaded');
    
    // Log initialization
    console.log('LM Industrial Suppliers website initialized');
});

// ========== Keyboard Navigation ==========
document.addEventListener('keydown', (e) => {
    // Close mobile menu with Escape key
    if (e.key === 'Escape') {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    }
});

// ========== Form Validation Enhancement ==========
const formInputs = document.querySelectorAll('.form-input, .form-textarea');

formInputs.forEach(input => {
    // Add real-time validation feedback
    input.addEventListener('blur', () => {
        if (input.hasAttribute('required') && !input.value.trim()) {
            input.style.borderColor = 'var(--color-danger)';
        } else {
            input.style.borderColor = 'var(--color-gray-300)';
        }
    });
    
    input.addEventListener('input', () => {
        if (input.style.borderColor === 'rgb(244, 67, 54)') { // danger color
            if (input.value.trim()) {
                input.style.borderColor = 'var(--color-gray-300)';
            }
        }
    });
});

// ========== Prevent Form Double Submission ==========
if (contactForm) {
    let isSubmitting = false;
    
    contactForm.addEventListener('submit', (e) => {
        if (isSubmitting) {
            e.preventDefault();
            return;
        }
        isSubmitting = true;
        
        // Reset after 3 seconds
        setTimeout(() => {
            isSubmitting = false;
        }, 3000);
    });
}

// ========== Back to Top Functionality (Optional Enhancement) ==========
// Show back to top button when scrolling down
let backToTopButton = null;

function createBackToTopButton() {
    if (window.innerHeight < document.body.scrollHeight - 1000) {
        backToTopButton = document.createElement('button');
        backToTopButton.className = 'back-to-top';
        backToTopButton.innerHTML = '↑';
        backToTopButton.setAttribute('aria-label', 'Back to top');
        
        backToTopButton.style.cssText = `
            position: fixed;
            bottom: 100px;
            right: 2rem;
            width: 50px;
            height: 50px;
            background-color: var(--color-secondary);
            color: white;
            border: none;
            border-radius: 50%;
            font-size: 1.5rem;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 99;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        `;
        
        backToTopButton.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        document.body.appendChild(backToTopButton);
        
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 500) {
                backToTopButton.style.opacity = '1';
                backToTopButton.style.visibility = 'visible';
            } else {
                backToTopButton.style.opacity = '0';
                backToTopButton.style.visibility = 'hidden';
            }
        });
    }
}

// Create back to top button after page loads
window.addEventListener('load', createBackToTopButton);

// ========== Performance Optimization ==========
// Debounce scroll events for better performance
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

// Apply debounce to scroll-heavy functions
const debouncedHighlight = debounce(highlightNavigation, 100);
const debouncedHeaderScroll = debounce(handleHeaderScroll, 100);

window.removeEventListener('scroll', highlightNavigation);
window.removeEventListener('scroll', handleHeaderScroll);
window.addEventListener('scroll', debouncedHighlight);
window.addEventListener('scroll', debouncedHeaderScroll);

// ========== Accessibility Enhancements ==========
// Add focus visible styles for keyboard navigation
const focusableElements = document.querySelectorAll('a, button, input, textarea, select');

focusableElements.forEach(element => {
    element.addEventListener('focus', function() {
        this.style.outline = '2px solid var(--color-primary)';
        this.style.outlineOffset = '2px';
    });
    
    element.addEventListener('blur', function() {
        this.style.outline = 'none';
    });
});

// ========== Console Branding ==========
console.log('%cLM Industrial Suppliers', 'font-size: 24px; font-weight: bold; color: #D84315;');
console.log('%cWebsite developed with modern web standards', 'font-size: 12px; color: #666;');
console.log('%cFor industrial supply inquiries: +27 12 345 6789', 'font-size: 12px; color: #666;');
