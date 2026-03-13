/* ==========================================================================
   Lifeline Hospital - Main JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Mobile Menu Toggle ---
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuClose = document.getElementById('menu-close');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    
    if (mobileToggle && mobileMenu && menuClose) {
        mobileToggle.addEventListener('click', () => {
            mobileMenu.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        });
        
        menuClose.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
        
        // Close menu when clicking a link
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // --- 2. Sticky Header & Scroll To Top ---
    const header = document.getElementById('header');
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        // Sticky Header
        if (window.scrollY > 150) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
        
        // Scroll To Top Button Visibility
        if (window.scrollY > 500) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });

    // --- 3. Active Nav Link on Scroll ---
    const sections = document.querySelectorAll('section[id], header[id]'); // Including home/header
    const navLinks = document.querySelectorAll('.nav-list a');
    
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -80% 0px', // Trigger when section crosses upper part of viewport
        threshold: 0
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                // Remove active from all links
                navLinks.forEach(link => link.classList.remove('active'));
                
                // Add active to current link
                const activeLink = document.querySelector(`.nav-list a[href="#${id}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
                
                // Special case for 'home' which is the hero section
                if (id === 'home') {
                    const homeLink = document.querySelector(`.nav-list a[href="#home"]`);
                    if(homeLink) homeLink.classList.add('active');
                }
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        observer.observe(section);
    });

    // --- 4. Smooth Scrolling for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                
                // Adjust scroll position for sticky header
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- 5. Date Picker Validation (No Past Dates) ---
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }

    // --- 6. Booking Form Submission (Frontend Mock) ---
    const bookingForm = document.getElementById('booking-form');
    const formMsg = document.getElementById('form-msg');
    
    if (bookingForm && formMsg) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Basic validation check
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const dept = document.getElementById('department').value;
            const date = document.getElementById('date').value;
            
            if (name && phone && dept && date) {
                // Mock successful submission
                formMsg.textContent = 'Thank you! Your appointment request has been submitted. We will contact you shortly to confirm.';
                formMsg.className = 'form-message success';
                
                // Reset form
                bookingForm.reset();
                
                // Hide message after 5 seconds
                setTimeout(() => {
                    formMsg.style.display = 'none';
                    formMsg.className = 'form-message';
                }, 5000);
            }
        });
    }
});
