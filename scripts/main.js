// ===== SMOOTH SCROLL FUNCTIONALITY =====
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

// ===== ACTIVE NAVIGATION LINK HIGHLIGHTING =====
function updateActiveNavLink() {
    const navLinks = document.querySelectorAll('a.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.href === window.location.href) {
            link.classList.add('active');
        }
    });
}
updateActiveNavLink();
window.addEventListener('hashchange', updateActiveNavLink);

// ===== SCROLL ANIMATIONS - FADE IN ON SCROLL =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0px)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all cards and sections
document.addEventListener('DOMContentLoaded', () => {
    const elementsToAnimate = document.querySelectorAll(
        '.card, .project-card, .profile-card, .sidebar-card, .blog-card, section, h1, h2, h3'
    );
    elementsToAnimate.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(element);
    });
});

// ===== ENHANCED FORM HANDLING =====
const form = document.querySelector('form');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const formData = new FormData(form);
        const name = formData.get('name') || 'Guest';
        
        // Show success message
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = '✓ Message Sent!';
        submitBtn.style.background = '#10b981';
        submitBtn.style.color = 'white';
        
        // Reset after delay
        setTimeout(() => {
            form.reset();
            submitBtn.textContent = originalText;
            submitBtn.style.background = '';
            submitBtn.style.color = '';
        }, 2000);
    });

    // Real-time input validation
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', (e) => {
            e.target.style.borderColor = '#62b1ff';
            e.target.style.boxShadow = '0 0 10px rgba(98, 177, 255, 0.3)';
        });
        
        input.addEventListener('blur', (e) => {
            e.target.style.borderColor = '';
            e.target.style.boxShadow = '';
        });
    });
}

// ===== NAVBAR ENHANCEMENTS =====
const navToggler = document.querySelector('.navbar-toggler');
if (navToggler) {
    navToggler.addEventListener('click', function() {
        this.classList.toggle('active');
    });
}

// ===== SMOOTH HOVER EFFECTS FOR BUTTONS =====
const buttons = document.querySelectorAll('button, .btn');
buttons.forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
        this.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.3)';
        this.style.transition = 'all 0.3s ease';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '';
    });
});

// ===== PARALLAX EFFECT FOR HERO IMAGES - DISABLED =====
// Parallax effect removed to keep images static and permanent
// Images will remain fixed in position without scroll movement

// ===== ENHANCE CARD HOVER EFFECTS =====
const cards = document.querySelectorAll('.card, .project-card, .profile-card, .blog-card');
cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
        this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.5)';
        this.style.transition = 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
        this.style.boxShadow = '';
    });
});

// ===== TYPING ANIMATION FOR HEADINGS =====
function createTypingEffect(element, speed = 50) {
    if (!element) return;
    
    const text = element.textContent;
    element.textContent = '';
    let index = 0;
    
    const type = () => {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        }
    };
    
    type();
}

// Apply typing effect to main heading (optional)
// Uncomment to enable:
// const mainHeading = document.querySelector('h1');
// createTypingEffect(mainHeading, 30);

// ===== SCROLL TO TOP BUTTON =====
function createScrollToTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '↑';
    button.id = 'scrollToTop';
    button.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 40px;
        height: 40px;
        background: #62b1ff;
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        font-size: 24px;
        opacity: 0;
        pointer-events: none;
        transition: all 0.3s ease;
        z-index: 999;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    document.body.appendChild(button);
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            button.style.opacity = '1';
            button.style.pointerEvents = 'auto';
        } else {
            button.style.opacity = '0';
            button.style.pointerEvents = 'none';
        }
    });
    
    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    button.addEventListener('mouseenter', function() {
        this.style.background = '#a3d7ff';
        this.style.transform = 'scale(1.1)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.background = '#62b1ff';
        this.style.transform = 'scale(1)';
    });
}

// ===== PAGE LOAD ANIMATION =====
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease-in';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// ===== INITIALIZE SCROLL TO TOP BUTTON =====
document.addEventListener('DOMContentLoaded', () => {
    createScrollToTopButton();
});

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
    // Press 'T' to scroll to top
    if (e.key.toLowerCase() === 't' && !e.ctrlKey && !e.metaKey) {
        // Only if not typing in input
        if (document.activeElement.tagName !== 'INPUT' && 
            document.activeElement.tagName !== 'TEXTAREA') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }
});

// ===== ANCHOR LINK SMOOTH SCROLL FOR NAVIGATION =====
document.querySelectorAll('a[href]').forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href.includes('#') && !href.includes('http')) {
            // Add smooth transition
            document.body.style.opacity = '0.8';
            setTimeout(() => {
                document.body.style.opacity = '1';
            }, 300);
        }
    });
});

// ===== MOBILE MENU CLOSE ON LINK CLICK =====
const navLinks = document.querySelectorAll('.navbar-collapse a, .nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        const navCollapse = document.querySelector('.navbar-collapse');
        if (navCollapse && navCollapse.classList.contains('show')) {
            navToggler.click();
        }
    });
});

// ===== PERFORMANCE: Add loading state for images =====
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.5s ease-in';
        
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        img.addEventListener('error', function() {
            this.style.opacity = '0.5';
        });
    });
});

console.log('✨ Beautiful portfolio enhancements loaded!');
