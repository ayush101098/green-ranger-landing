/* ==========================================
   Green Ranger - Interactive Gaming Script
   ========================================== */

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    initCustomCursor();
    // initParticles(); // Disabled for immediate content visibility
    // initRockParticles(); // Disabled for immediate content visibility
    // initFloatingLeaves(); // Disabled for immediate content visibility
    initScrollReveal();
    initNavigation();
    initROICalculator();
    initContactForm();
    initCardHoverEffects();
    initCounterAnimation();
    initStatsBarCounter();
    initTestimonialCarousel();
    initParallax();
    // initNatureAnimations(); // Disabled for immediate content visibility
    initSectionReveal();
    addGridBackground();
});

// Add Grid Background
function addGridBackground() {
    const gridBg = document.createElement('div');
    gridBg.className = 'grid-bg';
    document.body.insertBefore(gridBg, document.body.firstChild);
}

// Floating Leaves Animation
function initFloatingLeaves() {
    const container = document.querySelector('.floating-leaves');
    if (!container || window.innerWidth <= 768) return;
    
    const leafCount = 15;
    const leafSVG = `<svg viewBox="0 0 24 24" class="leaf-particle"><path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z"/></svg>`;
    
    for (let i = 0; i < leafCount; i++) {
        const leaf = document.createElement('div');
        leaf.innerHTML = leafSVG;
        const svg = leaf.querySelector('svg');
        
        // Random positioning and animation
        svg.style.left = Math.random() * 100 + '%';
        svg.style.animationDuration = (Math.random() * 15 + 10) + 's';
        svg.style.animationDelay = (Math.random() * 10) + 's';
        svg.style.width = (Math.random() * 15 + 15) + 'px';
        svg.style.height = svg.style.width;
        
        // Random color variations
        const colors = ['#00ff88', '#00cc6a', '#00d4ff', '#7cfc00'];
        svg.style.fill = colors[Math.floor(Math.random() * colors.length)];
        
        container.appendChild(svg);
    }
}

// Nature-specific animations
function initNatureAnimations() {
    // Parallax effect for nature elements on scroll
    const natureElements = document.querySelectorAll('.nature-icon, .tree, .turbine, .mountain');
    
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        
        natureElements.forEach((el, index) => {
            const speed = 0.02 + (index * 0.01);
            const yPos = scrollY * speed;
            el.style.transform = `translateY(${yPos}px)`;
        });
    });
    
    // Add hover glow to divider icons
    const dividerIcons = document.querySelectorAll('.divider-icon');
    dividerIcons.forEach(icon => {
        icon.addEventListener('mouseenter', () => {
            icon.style.animation = 'none';
            icon.style.transform = 'scale(1.5) rotate(15deg)';
        });
        icon.addEventListener('mouseleave', () => {
            icon.style.animation = '';
            icon.style.transform = '';
        });
    });
    
    // Animate eco badge on scroll into view
    const ecoBadge = document.querySelector('.eco-badge');
    if (ecoBadge) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    ecoBadge.style.animation = 'eco-badge-pop 0.5s ease forwards, eco-badge-float 4s ease-in-out infinite 0.5s';
                }
            });
        }, { threshold: 0.5 });
        observer.observe(ecoBadge);
    }
}

// Custom Cursor
function initCustomCursor() {
    // Only on desktop
    if (window.innerWidth <= 768) return;
    
    const cursor = document.createElement('div');
    cursor.className = 'cursor';
    document.body.appendChild(cursor);
    
    const cursorDot = document.createElement('div');
    cursorDot.className = 'cursor-dot';
    document.body.appendChild(cursorDot);
    
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let dotX = 0, dotY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    // Smooth cursor animation
    function animateCursor() {
        // Smooth follow for outer cursor
        cursorX += (mouseX - cursorX) * 0.15;
        cursorY += (mouseY - cursorY) * 0.15;
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        
        // Fast follow for inner dot
        dotX += (mouseX - dotX) * 0.5;
        dotY += (mouseY - dotY) * 0.5;
        cursorDot.style.left = dotX + 'px';
        cursorDot.style.top = dotY + 'px';
        
        requestAnimationFrame(animateCursor);
    }
    animateCursor();
    
    // Hover effects
    const hoverElements = document.querySelectorAll('a, button, .btn, .solution-card, .value-prop, .client-type, .case-study-card, input, select, textarea');
    
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
        });
    });
}

// Particle System
function initParticles() {
    const canvas = document.createElement('canvas');
    canvas.id = 'particles-canvas';
    document.body.insertBefore(canvas, document.body.firstChild);
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mousePos = { x: null, y: null };
    
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Track mouse position
    document.addEventListener('mousemove', (e) => {
        mousePos.x = e.clientX;
        mousePos.y = e.clientY;
    });
    
    class Particle {
        constructor() {
            this.reset();
        }
        
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;
            this.opacity = Math.random() * 0.5 + 0.2;
            this.color = Math.random() > 0.8 ? '#00d4ff' : '#00ff88';
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            // Mouse interaction
            if (mousePos.x !== null && mousePos.y !== null) {
                const dx = mousePos.x - this.x;
                const dy = mousePos.y - this.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < 150) {
                    const force = (150 - dist) / 150;
                    this.x -= (dx / dist) * force * 2;
                    this.y -= (dy / dist) * force * 2;
                }
            }
            
            // Wrap around screen
            if (this.x < 0) this.x = canvas.width;
            if (this.x > canvas.width) this.x = 0;
            if (this.y < 0) this.y = canvas.height;
            if (this.y > canvas.height) this.y = 0;
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.globalAlpha = this.opacity;
            ctx.fill();
            ctx.globalAlpha = 1;
        }
    }
    
    // Create particles
    const particleCount = Math.min(100, Math.floor((canvas.width * canvas.height) / 15000));
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    // Draw connections
    function drawConnections() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(0, 255, 136, ${0.1 * (1 - dist / 120)})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
    }
    
    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        drawConnections();
        requestAnimationFrame(animate);
    }
    animate();
}

// Scroll Reveal Animation
function initScrollReveal() {
    const revealElements = document.querySelectorAll('section > .container');
    
    // Add reveal classes to elements
    revealElements.forEach(el => {
        el.classList.add('reveal');
    });
    
    // Add reveal to specific elements
    const additionalRevealElements = document.querySelectorAll('.solution-card, .value-prop, .client-type, .case-study-card, .lifecycle-step, .stat, .result-card');
    
    additionalRevealElements.forEach((el, index) => {
        el.classList.add('reveal-scale');
        el.classList.add(`stagger-${(index % 6) + 1}`);
    });
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
        observer.observe(el);
    });
}

// Navigation
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    // Scroll effect
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;
        
        if (currentScroll > 100) {
            navbar.style.background = 'rgba(10, 10, 15, 0.95)';
            navbar.style.boxShadow = '0 0 30px rgba(0, 255, 136, 0.1)';
        } else {
            navbar.style.background = 'rgba(10, 10, 15, 0.8)';
            navbar.style.boxShadow = 'none';
        }
        
        lastScroll = currentScroll;
    });
    
    // Mobile menu toggle
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenuBtn.classList.toggle('active');
        });
    }
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Close mobile menu if open
                if (navLinks) navLinks.classList.remove('active');
            }
        });
    });
}

// ROI Calculator
function initROICalculator() {
    const calculateBtn = document.getElementById('calculateROI');
    if (!calculateBtn) return;
    
    const form = document.getElementById('roiForm');
    const monthlyBillInput = document.getElementById('monthlyBill');
    const solutionTypeSelect = document.getElementById('solutionType');
    
    calculateBtn.addEventListener('click', calculateROI);
    
    // Also calculate on input change for real-time updates
    if (monthlyBillInput) {
        monthlyBillInput.addEventListener('input', debounce(calculateROI, 500));
    }
    if (solutionTypeSelect) {
        solutionTypeSelect.addEventListener('change', calculateROI);
    }
    
    function calculateROI() {
        const monthlyBill = parseFloat(monthlyBillInput?.value) || 0;
        const solutionType = solutionTypeSelect?.value || 'solar';
        
        // Savings percentages based on solution type
        const savingsPercentages = {
            solar: 0.7,
            biomass: 0.5,
            combined: 0.8
        };
        
        const carbonMultipliers = {
            solar: 0.82,
            biomass: 0.92,
            combined: 0.88
        };
        
        const savingsPercent = savingsPercentages[solutionType] || 0.7;
        const carbonMultiplier = carbonMultipliers[solutionType] || 0.82;
        
        const annualBill = monthlyBill * 12;
        const annualSavings = annualBill * savingsPercent;
        const fiveYearSavings = annualSavings * 5;
        const carbonReduction = (annualBill * carbonMultiplier) / 1000;
        const roi = (monthlyBill > 0) ? ((annualSavings / (monthlyBill * 24)) * 100).toFixed(0) : 0;
        
        // Update result cards with animation
        animateValue('annualSavings', annualSavings);
        animateValue('fiveYearSavings', fiveYearSavings);
        animateValue('carbonReduction', carbonReduction, 1);
        animateValue('estimatedROI', roi, 0, '%');
        
        // Add glow effect to results
        document.querySelectorAll('.result-card').forEach(card => {
            card.style.borderColor = 'var(--color-primary)';
            card.style.boxShadow = '0 0 30px rgba(0, 255, 136, 0.3)';
            setTimeout(() => {
                card.style.borderColor = 'rgba(0, 255, 136, 0.1)';
                card.style.boxShadow = 'none';
            }, 500);
        });
    }
    
    function animateValue(elementId, targetValue, decimals = 0, suffix = '') {
        const element = document.getElementById(elementId);
        if (!element) return;
        
        const startValue = parseFloat(element.textContent.replace(/[^0-9.-]/g, '')) || 0;
        const duration = 1000;
        const startTime = performance.now();
        
        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeProgress = 1 - Math.pow(1 - progress, 4); // Ease out
            
            const currentValue = startValue + (targetValue - startValue) * easeProgress;
            
            if (suffix === '%') {
                element.textContent = Math.round(currentValue) + '%';
            } else if (decimals > 0) {
                element.textContent = currentValue.toFixed(decimals) + ' tons';
            } else {
                element.textContent = '₹' + formatNumber(Math.round(currentValue));
            }
            
            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }
        
        requestAnimationFrame(update);
    }
    
    function formatNumber(num) {
        if (num >= 10000000) {
            return (num / 10000000).toFixed(2) + ' Cr';
        } else if (num >= 100000) {
            return (num / 100000).toFixed(2) + ' L';
        } else if (num >= 1000) {
            return num.toLocaleString('en-IN');
        }
        return num.toString();
    }
}

// Contact Form
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        // Simple validation
        let isValid = true;
        const requiredFields = ['name', 'email', 'company', 'message'];
        
        requiredFields.forEach(field => {
            const input = form.querySelector(`[name="${field}"]`);
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#ff4444';
                input.style.boxShadow = '0 0 10px rgba(255, 68, 68, 0.3)';
            } else {
                input.style.borderColor = 'rgba(0, 255, 136, 0.2)';
                input.style.boxShadow = 'none';
            }
        });
        
        if (!isValid) {
            showNotification('Please fill in all required fields', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const emailInput = form.querySelector('[name="email"]');
        if (!emailRegex.test(emailInput.value)) {
            emailInput.style.borderColor = '#ff4444';
            emailInput.style.boxShadow = '0 0 10px rgba(255, 68, 68, 0.3)';
            showNotification('Please enter a valid email address', 'error');
            return;
        }
        
        // Simulate form submission
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span class="btn-icon">⏳</span> Sending...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            submitBtn.innerHTML = '<span class="btn-icon">✓</span> Sent!';
            submitBtn.style.background = 'linear-gradient(135deg, #00cc6a 0%, #00ff88 100%)';
            showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
            form.reset();
            
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
            }, 2000);
        }, 1500);
    });
}

// Card Hover Effects with Mouse Position
function initCardHoverEffects() {
    const cards = document.querySelectorAll('.value-prop, .solution-card, .case-study-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            
            card.style.setProperty('--mouse-x', x + '%');
            card.style.setProperty('--mouse-y', y + '%');
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.setProperty('--mouse-x', '50%');
            card.style.setProperty('--mouse-y', '50%');
        });
    });
}

// Counter Animation
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number, .metric-value');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const text = counter.textContent;
                const match = text.match(/[\d.]+/);
                
                if (match) {
                    const target = parseFloat(match[0]);
                    const duration = 2000;
                    const startTime = performance.now();
                    
                    function updateCounter(currentTime) {
                        const elapsed = currentTime - startTime;
                        const progress = Math.min(elapsed / duration, 1);
                        const easeProgress = 1 - Math.pow(1 - progress, 4);
                        
                        const current = target * easeProgress;
                        counter.textContent = text.replace(match[0], current.toFixed(match[0].includes('.') ? 1 : 0));
                        
                        if (progress < 1) {
                            requestAnimationFrame(updateCounter);
                        }
                    }
                    
                    requestAnimationFrame(updateCounter);
                }
                
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

// Parallax Effect
function initParallax() {
    const parallaxElements = document.querySelectorAll('.floating-card, .dashboard-mockup');
    
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        
        parallaxElements.forEach(el => {
            const speed = el.dataset.parallax || 0.1;
            el.style.transform = `translateY(${scrollY * speed}px)`;
        });
    });
    
    // Mouse parallax for hero section
    const heroVisual = document.querySelector('.hero-visual');
    if (heroVisual) {
        document.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const { innerWidth, innerHeight } = window;
            
            const moveX = (clientX - innerWidth / 2) / 50;
            const moveY = (clientY - innerHeight / 2) / 50;
            
            const floatingCards = heroVisual.querySelectorAll('.floating-card');
            floatingCards.forEach((card, index) => {
                const multiplier = (index + 1) * 0.5;
                card.style.transform = `translate(${moveX * multiplier}px, ${moveY * multiplier}px)`;
            });
        });
    }
}

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span class="notification-icon">${type === 'success' ? '✓' : type === 'error' ? '✗' : 'ℹ'}</span>
        <span class="notification-message">${message}</span>
    `;
    
    // Notification styles
    Object.assign(notification.style, {
        position: 'fixed',
        bottom: '2rem',
        left: '50%',
        transform: 'translateX(-50%) translateY(100px)',
        padding: '1rem 2rem',
        background: type === 'success' ? 'linear-gradient(135deg, #00cc6a, #00ff88)' : 
                    type === 'error' ? 'linear-gradient(135deg, #ff4444, #ff6666)' : 
                    'linear-gradient(135deg, #00d4ff, #0099cc)',
        color: type === 'success' || type === 'error' ? '#000' : '#fff',
        borderRadius: '50px',
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        fontWeight: '600',
        fontSize: '0.9375rem',
        zIndex: '10000',
        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.3)',
        transition: 'transform 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)'
    });
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(-50%) translateY(0)';
    }, 10);
    
    // Animate out
    setTimeout(() => {
        notification.style.transform = 'translateX(-50%) translateY(100px)';
        setTimeout(() => notification.remove(), 500);
    }, 4000);
}

// Utility: Debounce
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

// Magnetic Button Effect
document.querySelectorAll('.btn-primary, .btn-whatsapp').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });
    
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
    });
});

// Typing Effect for Hero Headline
function initTypingEffect() {
    const headline = document.querySelector('.hero-headline .highlight');
    if (!headline) return;
    
    const text = headline.textContent;
    headline.textContent = '';
    headline.style.borderRight = '3px solid var(--color-primary)';
    
    let i = 0;
    function type() {
        if (i < text.length) {
            headline.textContent += text.charAt(i);
            i++;
            setTimeout(type, 100);
        } else {
            headline.style.borderRight = 'none';
        }
    }
    
    // Start typing after a delay
    setTimeout(type, 1000);
}

// Initialize typing effect
// initTypingEffect(); // Uncomment to enable

// Glow Trail Effect on Mouse Move (subtle)
let glowTrail = [];
const maxTrailLength = 10;

function createGlowTrail(x, y) {
    if (window.innerWidth <= 768) return;
    
    const glow = document.createElement('div');
    glow.className = 'glow-trail';
    Object.assign(glow.style, {
        position: 'fixed',
        left: x + 'px',
        top: y + 'px',
        width: '8px',
        height: '8px',
        background: 'var(--color-primary)',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: '9998',
        opacity: '0.5',
        transform: 'translate(-50%, -50%)',
        transition: 'opacity 0.5s, transform 0.5s'
    });
    
    document.body.appendChild(glow);
    glowTrail.push(glow);
    
    setTimeout(() => {
        glow.style.opacity = '0';
        glow.style.transform = 'translate(-50%, -50%) scale(0)';
    }, 10);
    
    setTimeout(() => {
        glow.remove();
        glowTrail = glowTrail.filter(g => g !== glow);
    }, 500);
    
    // Limit trail length
    if (glowTrail.length > maxTrailLength) {
        const oldest = glowTrail.shift();
        oldest.remove();
    }
}

// Throttled glow trail
let lastGlowTime = 0;
document.addEventListener('mousemove', (e) => {
    const now = Date.now();
    if (now - lastGlowTime > 50) {
        // createGlowTrail(e.clientX, e.clientY); // Uncomment to enable glow trail
        lastGlowTime = now;
    }
});

console.log('🌱 Green Ranger - Dark Gaming Theme Loaded');
console.log('💚 Powering a sustainable future');
console.log('🌿 Environmental graphics active');
console.log('🪨 UNDO-style elements initialized');

// Add eco-pop animation keyframe dynamically
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes eco-badge-pop {
        0% { transform: scale(0) rotate(-180deg); opacity: 0; }
        50% { transform: scale(1.2) rotate(10deg); }
        100% { transform: scale(1) rotate(-2deg); opacity: 1; }
    }
    
    @keyframes leaf-swirl {
        0% { transform: translateY(0) rotate(0deg) scale(1); }
        25% { transform: translateY(-20px) rotate(90deg) scale(1.1); }
        50% { transform: translateY(-10px) rotate(180deg) scale(1); }
        75% { transform: translateY(-30px) rotate(270deg) scale(0.9); }
        100% { transform: translateY(0) rotate(360deg) scale(1); }
    }
`;
document.head.appendChild(styleSheet);

// UNDO-Style Rock Particles
function initRockParticles() {
    const canvas = document.getElementById('rock-particles');
    if (!canvas || window.innerWidth <= 768) return;
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    class RockParticle {
        constructor() {
            this.reset();
        }
        
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = canvas.height + 50;
            this.size = Math.random() * 4 + 2;
            this.speedY = -(Math.random() * 0.5 + 0.2);
            this.speedX = (Math.random() - 0.5) * 0.3;
            this.opacity = Math.random() * 0.3 + 0.1;
            this.rotation = Math.random() * 360;
            this.rotationSpeed = (Math.random() - 0.5) * 2;
            // Rock-like colors
            const colors = ['#8B7355', '#A0522D', '#6B4423', '#808080', '#556B2F'];
            this.color = colors[Math.floor(Math.random() * colors.length)];
        }
        
        update() {
            this.y += this.speedY;
            this.x += this.speedX;
            this.rotation += this.rotationSpeed;
            this.opacity -= 0.0005;
            
            if (this.y < -50 || this.opacity <= 0) {
                this.reset();
            }
        }
        
        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation * Math.PI / 180);
            ctx.globalAlpha = this.opacity;
            ctx.fillStyle = this.color;
            
            // Draw irregular rock shape
            ctx.beginPath();
            ctx.moveTo(-this.size, 0);
            ctx.lineTo(-this.size * 0.5, -this.size);
            ctx.lineTo(this.size * 0.5, -this.size * 0.8);
            ctx.lineTo(this.size, 0);
            ctx.lineTo(this.size * 0.7, this.size * 0.6);
            ctx.lineTo(-this.size * 0.5, this.size * 0.8);
            ctx.closePath();
            ctx.fill();
            
            ctx.restore();
        }
    }
    
    // Create particles
    for (let i = 0; i < 30; i++) {
        const p = new RockParticle();
        p.y = Math.random() * canvas.height; // Start at random positions
        particles.push(p);
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }
    animate();
}

// UNDO-Style Stats Bar Counter
function initStatsBarCounter() {
    const counters = document.querySelectorAll('.stat-counter');
    if (counters.length === 0) return;
    
    const statsBar = document.querySelector('.stats-bar');
    let animated = false;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                counters.forEach(counter => {
                    const target = parseInt(counter.dataset.target);
                    animateCounter(counter, target);
                });
            }
        });
    }, { threshold: 0.5 });
    
    if (statsBar) observer.observe(statsBar);
    
    function animateCounter(element, target) {
        const duration = 2500;
        const startTime = performance.now();
        const startValue = 0;
        
        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeProgress = 1 - Math.pow(1 - progress, 4);
            
            const current = Math.floor(startValue + (target - startValue) * easeProgress);
            element.textContent = current.toLocaleString('en-IN');
            element.classList.add('counting');
            
            setTimeout(() => element.classList.remove('counting'), 50);
            
            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }
        
        requestAnimationFrame(update);
    }
}

// UNDO-Style Testimonial Carousel
function initTestimonialCarousel() {
    const track = document.querySelector('.testimonial-track');
    const cards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.carousel-btn.prev');
    const nextBtn = document.querySelector('.carousel-btn.next');
    
    if (!track || cards.length === 0) return;
    
    let currentIndex = 0;
    const totalSlides = cards.length;
    
    function updateCarousel() {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }
    
    function nextSlide() {
        currentIndex = (currentIndex + 1) % totalSlides;
        updateCarousel();
    }
    
    function prevSlide() {
        currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
        updateCarousel();
    }
    
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentIndex = index;
            updateCarousel();
        });
    });
    
    // Auto-advance every 5 seconds
    setInterval(nextSlide, 5000);
}

// Section Headers Reveal
function initSectionReveal() {
    const headers = document.querySelectorAll('.section-header');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.2 });
    
    headers.forEach(header => observer.observe(header));
}
