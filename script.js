// ============================================
// Particle Animation System
// ============================================
class ParticleSystem {
    constructor(container) {
        this.container = container;
        this.particles = [];
        this.particleCount = 50;
        this.init();
    }

    init() {
        for (let i = 0; i < this.particleCount; i++) {
            this.createParticle();
        }
        this.animate();
    }

    createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';

        const size = Math.random() * 4 + 1;
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;
        const delay = Math.random() * 20;
        const duration = Math.random() * 20 + 10;

        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: rgba(139, 92, 246, ${Math.random() * 0.5 + 0.2});
            border-radius: 50%;
            left: ${x}px;
            top: ${y}px;
            pointer-events: none;
            box-shadow: 0 0 ${size * 2}px rgba(139, 92, 246, 0.5);
        `;

        this.container.appendChild(particle);
        this.particles.push({
            element: particle,
            x: x,
            y: y,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            size: size
        });
    }

    animate() {
        this.particles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;

            // Bounce off edges
            if (particle.x < 0 || particle.x > window.innerWidth) {
                particle.vx *= -1;
            }
            if (particle.y < 0 || particle.y > window.innerHeight) {
                particle.vy *= -1;
            }

            particle.element.style.left = particle.x + 'px';
            particle.element.style.top = particle.y + 'px';
        });

        requestAnimationFrame(() => this.animate());
    }
}

// ============================================
// Form Handling
// ============================================
class NotifyForm {
    constructor(formId, messageId) {
        this.form = document.getElementById(formId);
        this.message = document.getElementById(messageId);
        this.init();
    }

    init() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    }

    handleSubmit(e) {
        e.preventDefault();

        const emailInput = this.form.querySelector('#email');
        const email = emailInput.value;

        // Simple email validation
        if (!this.validateEmail(email)) {
            this.showMessage('Please enter a valid email address.', 'error');
            return;
        }

        // Simulate form submission
        this.showLoading();

        setTimeout(() => {
            // Store email in localStorage (for demo purposes)
            this.saveEmail(email);

            this.showMessage('🎉 Success! We\'ll notify you when we launch.', 'success');
            emailInput.value = '';
        }, 1500);
    }

    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    showMessage(text, type) {
        this.message.textContent = text;
        this.message.className = `form-message ${type}`;

        setTimeout(() => {
            this.message.className = 'form-message';
        }, 5000);
    }

    showLoading() {
        const submitBtn = this.form.querySelector('.submit-btn');
        const originalText = submitBtn.querySelector('span').textContent;
        submitBtn.querySelector('span').textContent = 'Submitting...';
        submitBtn.disabled = true;

        setTimeout(() => {
            submitBtn.querySelector('span').textContent = originalText;
            submitBtn.disabled = false;
        }, 1500);
    }

    saveEmail(email) {
        let emails = JSON.parse(localStorage.getItem('notifyEmails') || '[]');
        if (!emails.includes(email)) {
            emails.push(email);
            localStorage.setItem('notifyEmails', JSON.stringify(emails));
        }
    }
}

// ============================================
// Mouse Follow Effect
// ============================================
class MouseFollowEffect {
    constructor() {
        this.cursor = null;
        this.init();
    }

    init() {
        // Create cursor element
        this.cursor = document.createElement('div');
        this.cursor.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(139, 92, 246, 0.4), transparent);
            pointer-events: none;
            z-index: 9999;
            transition: transform 0.1s ease;
            display: none;
        `;
        document.body.appendChild(this.cursor);

        document.addEventListener('mousemove', (e) => {
            this.cursor.style.display = 'block';
            this.cursor.style.left = e.clientX - 10 + 'px';
            this.cursor.style.top = e.clientY - 10 + 'px';
        });

        // Enlarge cursor on hover over interactive elements
        const interactiveElements = document.querySelectorAll('a, button, input, .feature-card');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                this.cursor.style.transform = 'scale(2)';
            });
            el.addEventListener('mouseleave', () => {
                this.cursor.style.transform = 'scale(1)';
            });
        });
    }
}

// ============================================
// Scroll Animations
// ============================================
class ScrollAnimations {
    constructor() {
        this.init();
    }

    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, {
            threshold: 0.1
        });

        const animatedElements = document.querySelectorAll('.feature-card, .notify-card');
        animatedElements.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = `all 0.6s ease ${index * 0.1}s`;
            observer.observe(el);
        });
    }
}

// ============================================
// Initialize Everything
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize particle system
    const particlesContainer = document.getElementById('particles-container');
    new ParticleSystem(particlesContainer);

    // Initialize form
    new NotifyForm('notifyForm', 'formMessage');

    // Initialize mouse follow effect (optional, can be disabled on mobile)
    if (window.innerWidth > 768) {
        new MouseFollowEffect();
    }

    // Initialize scroll animations
    new ScrollAnimations();

    // Add page load animation
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ============================================
// Responsive Particle Count
// ============================================
window.addEventListener('resize', () => {
    const particlesContainer = document.getElementById('particles-container');
    if (window.innerWidth < 768) {
        // Reduce particles on mobile
        particlesContainer.innerHTML = '';
    }
});
