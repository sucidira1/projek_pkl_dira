// Inisialisasi EmailJS
(function() {
    emailjs.init("RanFYC2GJa8c9N2zm"); // 🔑 Public Key kamu
})();

document.addEventListener('DOMContentLoaded', function() {
    // Navbar Scroll Effect
    const header = document.querySelector('header');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Mobile Menu Toggle
    hamburger.addEventListener('click', function() {
        navLinks.classList.toggle('active');
    });
    
    // Close mobile menu when clicking a nav link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
        });
    });
    
    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ==== Contact Form Submission via EmailJS ====
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            emailjs.sendForm("service_zw8y6de", "template_e5mvjd8", this) // ✅ pakai Service ID & Template ID milikmu
            .then(function() {
                alert("✅ Pesan berhasil terkirim!");
                contactForm.reset();
            }, function(error) {
                alert("❌ Gagal mengirim pesan: " + error.text);
                console.error("EmailJS Error:", error);
            });
        });
    }
    
    // Animate elements when scrolling
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.process-step, .product-card, .info-item');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementPosition < windowHeight - 100) {
                element.classList.add('animate');
            } else {
                element.classList.remove('animate');
            }
        });
    };
    
    // Initial check
    animateOnScroll();
    
    // Check when scrolling
    window.addEventListener('scroll', animateOnScroll);
    
    // Add animation classes
    const style = document.createElement('style');
    style.textContent = `
        .process-step, .product-card, .info-item {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .process-step:nth-child(1), 
        .product-card:nth-child(1), 
        .info-item:nth-child(1) {
            transition-delay: 0.1s;
        }
        
        .process-step:nth-child(2), 
        .product-card:nth-child(2), 
        .info-item:nth-child(2) {
            transition-delay: 0.2s;
        }
        
        .process-step:nth-child(3), 
        .product-card:nth-child(3), 
        .info-item:nth-child(3) {
            transition-delay: 0.3s;
        }
        
        .process-step:nth-child(4), 
        .product-card:nth-child(4), 
        .info-item:nth-child(4) {
            transition-delay: 0.4s;
        }
        
        .animate {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);
});
