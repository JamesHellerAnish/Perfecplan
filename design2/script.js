/* ============================================
   DESIGN 2: MODERN ROMANTIC — JS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    // --- Preloader ---
    window.addEventListener('load', () => {
        setTimeout(() => document.getElementById('preloader').classList.add('loaded'), 1000);
    });

    // --- Floating Particles ---
    const canvas = document.getElementById('particlesCanvas');
    const ctx = canvas.getContext('2d');
    let particles = [];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 1;
            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;
            this.opacity = Math.random() * 0.3 + 0.1;
            this.color = `rgba(250, 128, 114, ${this.opacity})`;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
        }
    }

    for (let i = 0; i < 40; i++) particles.push(new Particle());

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    // --- Navbar ---
    const navbar = document.getElementById('navbar');
    const btt = document.getElementById('btt');

    window.addEventListener('scroll', () => {
        const sy = window.scrollY;
        navbar.classList.toggle('scrolled', sy > 60);
        btt.classList.toggle('visible', sy > 500);

        document.querySelectorAll('section[id]').forEach(sec => {
            const top = sec.offsetTop - 120;
            const id = sec.getAttribute('id');
            const link = document.querySelector(`.nav-link[href="#${id}"]`);
            if (link) link.classList.toggle('active', sy >= top && sy < top + sec.offsetHeight);
        });
    });

    btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // --- Mobile nav ---
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    navMenu.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
    }));

    // --- Scroll Animations ---
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.anim-up').forEach(el => obs.observe(el));

    // --- Hero text stagger ---
    document.querySelectorAll('.hero-content .anim-up').forEach(el => {
        const delay = parseInt(el.dataset.delay || 0);
        setTimeout(() => el.classList.add('visible'), 300 + delay);
    });

    // --- Portfolio filter ---
    const pfBtns = document.querySelectorAll('.pf-btn');
    const pfCards = document.querySelectorAll('.pf-card');
    pfBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            pfBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const f = btn.dataset.filter;
            pfCards.forEach(card => {
                card.classList.toggle('hidden', f !== 'all' && card.dataset.category !== f);
            });
        });
    });

    // --- Testimonial Slider ---
    const tTrack = document.getElementById('tTrack');
    const tCards = document.querySelectorAll('.t-card');
    const tDots = document.getElementById('tDots');
    const tPrev = document.getElementById('tPrev');
    const tNext = document.getElementById('tNext');
    let tIdx = 0;

    tCards.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goT(i));
        tDots.appendChild(dot);
    });

    function goT(i) {
        tIdx = i;
        tTrack.style.transform = `translateX(-${i * 100}%)`;
        tDots.querySelectorAll('.dot').forEach((d, idx) => d.classList.toggle('active', idx === i));
    }
    tPrev.addEventListener('click', () => goT((tIdx - 1 + tCards.length) % tCards.length));
    tNext.addEventListener('click', () => goT((tIdx + 1) % tCards.length));
    setInterval(() => goT((tIdx + 1) % tCards.length), 6000);

    // --- Farmhouse Slider ---
    const fhTrack = document.getElementById('fhTrack');
    const fhSlides = document.querySelectorAll('.fh-slide');
    const fhDots = document.getElementById('fhDots');
    const fhPrev = document.getElementById('fhPrev');
    const fhNext = document.getElementById('fhNext');
    let fhIdx = 0;

    fhSlides.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goFH(i));
        fhDots.appendChild(dot);
    });

    function goFH(i) {
        fhIdx = i;
        fhTrack.style.transform = `translateX(-${i * 100}%)`;
        fhDots.querySelectorAll('.dot').forEach((d, idx) => d.classList.toggle('active', idx === i));
    }
    fhPrev.addEventListener('click', () => goFH((fhIdx - 1 + fhSlides.length) % fhSlides.length));
    fhNext.addEventListener('click', () => goFH((fhIdx + 1) % fhSlides.length));
    setInterval(() => goFH((fhIdx + 1) % fhSlides.length), 5000);

    // Touch swipe
    function addSwipe(el, prevBtn, nextBtn) {
        let sx = 0;
        el.addEventListener('touchstart', e => { sx = e.changedTouches[0].screenX; }, { passive: true });
        el.addEventListener('touchend', e => {
            const diff = sx - e.changedTouches[0].screenX;
            if (diff > 50) nextBtn.click();
            if (diff < -50) prevBtn.click();
        });
    }
    addSwipe(document.getElementById('testimonialCarousel'), tPrev, tNext);
    addSwipe(document.getElementById('fhSlider'), fhPrev, fhNext);

    // --- FAQ ---
    document.querySelectorAll('.faq-q').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.parentElement;
            const wasActive = item.classList.contains('active');
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
            if (!wasActive) item.classList.add('active');
        });
    });

    // --- Contact form ---
    document.getElementById('contactForm').addEventListener('submit', e => {
        e.preventDefault();
        const btn = document.getElementById('cfSubmit');
        btn.innerHTML = '<i class="fas fa-check"></i> <span>Sent Successfully!</span>';
        btn.style.background = '#25D366';
        setTimeout(() => {
            btn.innerHTML = '<span>Send Message</span><i class="fas fa-paper-plane"></i>';
            btn.style.background = '';
            e.target.reset();
        }, 3000);
    });

    // --- Smooth scroll ---
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', e => {
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
});
