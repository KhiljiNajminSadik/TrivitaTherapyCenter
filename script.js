// Initialize AOS Animations
AOS.init({
    duration: 1000,
    once: true
});

// Sticky Header Change on Scroll
window.addEventListener('scroll', function() {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.style.background = '#ffffff';
        nav.style.padding = '10px 0';
    } else {
        nav.style.padding = '15px 0';
    }
});

// Smooth Scrolling for Nav Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Mobile Menu Toggle (Basic)
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    // You can add CSS for .nav-links.active to show as a side menu
});

// Form Submission Handling
const appointmentForm = document.getElementById('booking-form');
appointmentForm.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you! Your appointment request has been sent. We will contact you shortly.');
    appointmentForm.reset();
});

// Gallery Lightbox Placeholder (Logic for zooming)
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
        console.log("Lightbox triggered for: " + item.querySelector('img').src);
        // Integrate a lightbox library here if needed
    });
});