// Smooth scrolling for navigation links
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

// Add shadow to navbar on scroll
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.5)';
    } else {
        navbar.style.boxShadow = 'none';
    }
});

// Scroll Reveal Animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Apply hidden class to sections and observe them
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.section, .glass-card, .timeline-item');
    sections.forEach(section => {
        section.classList.add('hidden');
        observer.observe(section);
    });
});

// WhatsApp Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // Format the message for WhatsApp
        const whatsappText = `Hello Thamizhmani, I saw your portfolio and would like to get in touch.%0A%0A*Name:* ${name}%0A*Email:* ${email}%0A*Message:* ${message}`;
        
        // Your WhatsApp Number (including country code without +)
        const phoneNumber = "919361918060"; 
        
        // Open WhatsApp in a new tab
        const whatsappURL = `https://wa.me/${phoneNumber}?text=${whatsappText}`;
        window.open(whatsappURL, '_blank');
        
        // Provide feedback on the button
        const btn = contactForm.querySelector('button');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i> Redirecting...';
        btn.style.background = '#28a745';
        
        // Reset form
        contactForm.reset();
        
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '';
        }, 3000);
    });
}
