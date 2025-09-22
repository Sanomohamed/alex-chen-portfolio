/**
 * Portfolio Website JavaScript
 * Author: Alex Chen - Software Developer
 * Description: Interactive functionality for the portfolio website
 * Features: Typing animation, skill bar animations, smooth scrolling, form handling
 * Dependencies: None (Vanilla JavaScript)
 */

/* ==========================================================================
   GLOBAL VARIABLES
   ========================================================================== */

// Array of texts for the typing animation in the hero section
const texts = ['Software Developer', 'Full Stack Engineer', 'Problem Solver', 'Code Enthusiast'];

// Variables to track typing animation state
let textIndex = 0;      // Current text being displayed
let charIndex = 0;      // Current character position
let isDeleting = false; // Whether we're deleting characters

// Get reference to the typing element
const typingElement = document.getElementById('typing-text');

/* ==========================================================================
   TYPING ANIMATION FUNCTIONALITY
   ========================================================================== */

/**
 * Main typing animation function
 * Creates a typewriter effect that cycles through different job titles
 * Includes typing, pausing, and deleting phases
 */
function typeText() {
    // Get the current text to display
    const currentText = texts[textIndex];
    
    if (isDeleting) {
        // Remove one character at a time when deleting
        typingElement.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        // Add one character at a time when typing
        typingElement.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }

    // Set typing speed (faster when deleting)
    let typeSpeed = isDeleting ? 50 : 100;

    // Check if we've finished typing the current text
    if (!isDeleting && charIndex === currentText.length) {
        // Pause for 2 seconds before starting to delete
        typeSpeed = 2000;
        isDeleting = true;
    } 
    // Check if we've finished deleting the current text
    else if (isDeleting && charIndex === 0) {
        // Move to the next text and start typing again
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length; // Loop back to start
        typeSpeed = 500; // Brief pause before starting new text
    }

    // Schedule the next character change
    setTimeout(typeText, typeSpeed);
}

/* ==========================================================================
   SKILL BAR ANIMATIONS
   ========================================================================== */

/**
 * Animates the skill progress bars when they come into view
 * Reads the data-width attribute and animates to that percentage
 */
function animateSkillBars() {
    // Get all skill bar elements
    const skillBars = document.querySelectorAll('.skill-bar');
    
    // Animate each skill bar to its target width
    skillBars.forEach(bar => {
        const width = bar.getAttribute('data-width');
        bar.style.width = width + '%';
    });
}

/* ==========================================================================
   INTERSECTION OBSERVER FOR SCROLL ANIMATIONS
   ========================================================================== */

// Configuration for the Intersection Observer
const observerOptions = {
    threshold: 0.1,                    // Trigger when 10% of element is visible
    rootMargin: '0px 0px -50px 0px'   // Trigger 50px before element enters viewport
};

/**
 * Intersection Observer callback function
 * Triggers animations when elements come into view
 * @param {IntersectionObserverEntry[]} entries - Array of observed elements
 */
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        // Check if the element is intersecting (visible)
        if (entry.isIntersecting) {
            // If the element contains skill bars, animate them
            if (entry.target.querySelector('.skill-bar')) {
                animateSkillBars();
            }
        }
    });
}, observerOptions);

/* ==========================================================================
   SMOOTH SCROLLING NAVIGATION
   ========================================================================== */

/**
 * Sets up smooth scrolling for all navigation links
 * Prevents default anchor link behavior and uses smooth scrolling instead
 */
function setupSmoothScrolling() {
    // Get all anchor links that point to page sections
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            // Prevent default anchor link behavior
            e.preventDefault();
            
            // Find the target section
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                // Scroll to the target section smoothly
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/* ==========================================================================
   MOBILE MENU FUNCTIONALITY
   ========================================================================== */

/**
 * Handles mobile menu toggle
 * Note: This is a placeholder function for demo purposes
 * In a real implementation, this would show/hide a mobile navigation menu
 */
function toggleMobileMenu() {
    // Simple mobile menu implementation
    // In a real app, this would toggle a mobile menu overlay
    alert('Mobile menu would open here! This is a demo.');
    
    // Real implementation might look like:
    // const mobileMenu = document.querySelector('.mobile-menu');
    // mobileMenu.classList.toggle('active');
}

/* ==========================================================================
   CONTACT FORM HANDLING
   ========================================================================== */

/**
 * Handles contact form submission
 * Simulates form processing and provides user feedback
 * @param {Event} event - The form submission event
 */
function handleContactForm(event) {
    // Prevent the default form submission behavior
    event.preventDefault();
    
    // Extract form data
    const formData = new FormData(event.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');
    
    // Validate form data (basic validation)
    if (!name || !email || !subject || !message) {
        alert('Please fill in all fields.');
        return;
    }
    
    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }
    
    // Get the submit button to show loading state
    const button = event.target.querySelector('button[type="submit"]');
    const originalText = button.textContent;
    
    // Show loading state
    button.textContent = 'Sending...';
    button.disabled = true;
    
    // Simulate form submission with a delay
    setTimeout(() => {
        // Show success message
        alert(`Thank you ${name}! Your message has been sent successfully. I'll get back to you soon!`);
        
        // Reset the form
        event.target.reset();
        
        // Restore button state
        button.textContent = originalText;
        button.disabled = false;
        
        // In a real application, you would send the data to a server:
        // fetch('/contact', {
        //     method: 'POST',
        //     body: formData
        // }).then(response => {
        //     // Handle response
        // });
        
    }, 2000); // 2 second delay to simulate network request
}

/* ==========================================================================
   NAVBAR SCROLL EFFECTS
   ========================================================================== */

/**
 * Adds scroll effects to the navigation bar
 * Changes navbar appearance when user scrolls down
 */
function setupNavbarScrollEffects() {
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('nav');
        
        // Add shadow to navbar when scrolled past 100px
        if (window.scrollY > 100) {
            navbar.classList.add('shadow-lg');
        } else {
            navbar.classList.remove('shadow-lg');
        }
    });
}

/* ==========================================================================
   PERFORMANCE OPTIMIZATIONS
   ========================================================================== */

/**
 * Debounce function to limit how often a function can be called
 * Useful for scroll and resize event handlers
 * @param {Function} func - The function to debounce
 * @param {number} wait - The number of milliseconds to delay
 * @returns {Function} The debounced function
 */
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

/* ==========================================================================
   ACCESSIBILITY IMPROVEMENTS
   ========================================================================== */

/**
 * Sets up keyboard navigation support
 * Ensures the website is accessible via keyboard
 */
function setupKeyboardNavigation() {
    // Add keyboard event listeners for better accessibility
    document.addEventListener('keydown', (e) => {
        // Skip to main content with Alt+S
        if (e.altKey && e.key === 's') {
            e.preventDefault();
            const mainContent = document.querySelector('main') || document.querySelector('#home');
            if (mainContent) {
                mainContent.focus();
            }
        }
        
        // Close mobile menu with Escape key
        if (e.key === 'Escape') {
            // If mobile menu is open, close it
            // This would be implemented with the actual mobile menu
        }
    });
}

/**
 * Checks if user prefers reduced motion and adjusts animations accordingly
 */
function respectReducedMotionPreference() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    if (prefersReducedMotion.matches) {
        // Disable or reduce animations for users who prefer reduced motion
        document.documentElement.style.setProperty('--animation-duration', '0.01s');
    }
}

/* ==========================================================================
   INITIALIZATION FUNCTIONS
   ========================================================================== */

/**
 * Initialize all functionality when the DOM is loaded
 * This is the main entry point for the JavaScript
 */
function initializeWebsite() {
    // Start typing animation after a short delay
    setTimeout(typeText, 1000);
    
    // Set up scroll-triggered animations
    const skillSection = document.querySelector('#about');
    if (skillSection) {
        observer.observe(skillSection);
    }
    
    // Set up smooth scrolling for navigation
    setupSmoothScrolling();
    
    // Set up navbar scroll effects
    setupNavbarScrollEffects();
    
    // Set up accessibility features
    setupKeyboardNavigation();
    respectReducedMotionPreference();
    
    // Log successful initialization
    console.log('Portfolio website initialized successfully!');
}

/* ==========================================================================
   EVENT LISTENERS
   ========================================================================== */

// Wait for the DOM to be fully loaded before initializing
document.addEventListener('DOMContentLoaded', initializeWebsite);

// Handle page visibility changes (for performance optimization)
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Page is hidden, pause any unnecessary animations or processes
        console.log('Page hidden - pausing animations');
    } else {
        // Page is visible, resume animations
        console.log('Page visible - resuming animations');
    }
});

// Handle window resize (debounced for performance)
window.addEventListener('resize', debounce(() => {
    // Handle any responsive adjustments here
    console.log('Window resized');
}, 250));

/* ==========================================================================
   ERROR HANDLING
   ========================================================================== */

/**
 * Global error handler for JavaScript errors
 * Provides graceful degradation if something goes wrong
 */
window.addEventListener('error', (e) => {
    console.error('An error occurred:', e.error);
    
    // In a production environment, you might want to:
    // - Send error reports to a logging service
    // - Show a user-friendly error message
    // - Attempt to recover from the error
});

/* ==========================================================================
   EXPORT FUNCTIONS (if using modules)
   ========================================================================== */

// If this script were converted to a module, these functions could be exported:
// export { typeText, animateSkillBars, handleContactForm, toggleMobileMenu };

/* ==========================================================================
   LEGACY BROWSER SUPPORT
   ========================================================================== */

// Polyfill for older browsers that don't support IntersectionObserver
if (!('IntersectionObserver' in window)) {
    console.warn('IntersectionObserver not supported. Animations may not work properly.');
    
    // Fallback: trigger skill bar animation immediately
    setTimeout(animateSkillBars, 2000);
}

// Polyfill for smooth scrolling in older browsers
if (!('scrollBehavior' in document.documentElement.style)) {
    console.warn('Smooth scrolling not supported. Using fallback.');
    
    // Import a smooth scrolling polyfill if needed
    // This would typically be done with a library like 'smoothscroll-polyfill'
}