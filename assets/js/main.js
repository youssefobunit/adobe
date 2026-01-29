// ==================== 
// Language Toggle
// ==================== 

const langBtns = document.querySelectorAll('.lang-btn');

langBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang');
        
        // Update active button
        langBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Change page based on language
        if (lang === 'en') {
            window.location.href = 'index.html';
        } else if (lang === 'ar') {
            window.location.href = 'index-ar.html';
        }
    });
});

// ==================== 
// Navigation Active Link
// ==================== 

const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ==================== 
// Hamburger Menu
// ==================== 

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
    });
}

// ==================== 
// Smooth Scroll on Link Click
// ==================== 

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            if (navMenu.style.display === 'flex') {
                navMenu.style.display = 'none';
            }
        }
    });
});

// ==================== 
// Newsletter Form
// ==================== 

const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]');
        
        if (email.value) {
            const isArabic = document.documentElement.lang === 'ar';
            alert(isArabic ? 'شكراً لاشتراكك! ' + email.value : 'Thank you for subscribing! ' + email.value);
            email.value = '';
        }
    });
}

// ==================== 
// Contact Form
// ==================== 

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = contactForm.querySelector('input[type="text"]');
        const email = contactForm.querySelector('input[type="email"]');
        const message = contactForm.querySelector('textarea');
        
        if (name.value && email.value && message.value) {
            const isArabic = document.documentElement.lang === 'ar';
            alert(isArabic ? 'شكراً لرسالتك! سنرد عليك قريباً.' : 'Thank you for your message! We will reply soon.');
            contactForm.reset();
        }
    });
}

// ==================== 
// Scroll Animation for Elements
// ==================== 

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.animation = 'fadeIn 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.product-card, .feature-item').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// ==================== 
// Button Actions
// ==================== 

const buttons = document.querySelectorAll('.btn');
buttons.forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// ==================== 
// Dynamic Year in Footer
// ==================== 

const currentYear = new Date().getFullYear();
const footerYear = document.querySelector('.footer-bottom p');
if (footerYear) {
    footerYear.innerHTML = `&copy; ${currentYear} Adobe Systems. جميع الحقوق محفوظة`;
}

// ==================== 
// Add Scroll Effect to Navbar
// ==================== 

const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(255, 0, 0, 0.3)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

console.log('Adobe Website Loaded Successfully ✓');
