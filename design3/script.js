/* ============================================
   DESIGN 3: FLORAL OPULENCE — JS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // --- FAQ --- (Initialized first for reliability)
    document.querySelectorAll('.faq-q').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.parentElement;
            const wasActive = item.classList.contains('active');
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
            if (!wasActive) item.classList.add('active');
        });
    });

    // --- Preloader ---
    window.addEventListener('load', () => {
        const preloader = document.getElementById('preloader');
        if (preloader) setTimeout(() => preloader.classList.add('loaded'), 1200);
    });

    // --- Navbar ---
    const navbar = document.getElementById('navbar');
    const btt = document.getElementById('btt');

    if (navbar && btt) {
        window.addEventListener('scroll', () => {
            const sy = window.scrollY;
            navbar.classList.toggle('scrolled', sy > 60);
            btt.classList.toggle('visible', sy > 500);

            document.querySelectorAll('section[id]').forEach(sec => {
                const top = sec.offsetTop - 120;
                const link = document.querySelector(`.menu-link[href="#${sec.id}"]`);
                if (link) link.classList.toggle('active', sy >= top && sy < top + sec.offsetHeight);
            });
        });

        btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    // --- Mobile nav ---
    const burger = document.getElementById('burger');
    const menu = document.getElementById('menu');
    if (burger && menu) {
        burger.addEventListener('click', () => {
            burger.classList.toggle('active');
            menu.classList.toggle('active');
        });
        menu.querySelectorAll('.menu-link').forEach(l => l.addEventListener('click', () => {
            burger.classList.remove('active');
            menu.classList.remove('active');
        }));
    }

    // --- Scroll animations ---
    const revealObs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                revealObs.unobserve(e.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
    document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

    // --- Gallery filter ---
    const gTabs = document.querySelectorAll('.gt');
    const gItems = document.querySelectorAll('.g-item');
    gTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            gTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const f = tab.dataset.f;
            gItems.forEach(item => {
                const show = f === 'all' || item.dataset.cat === f;
                item.classList.toggle('hidden', !show);
                if (show) item.style.animation = 'fadeUp 0.5s ease forwards';
            });
        });
    });

    // --- Reviews carousel ---
    const revTrack = document.getElementById('revTrack');
    const revPrev = document.getElementById('revPrev');
    const revNext = document.getElementById('revNext');
    const revDots = document.getElementById('revDots');

    if (revTrack && revDots && revPrev && revNext) {
        const revCards = document.querySelectorAll('.rev-card');
        let revIdx = 0;

        revCards.forEach((_, i) => {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goRev(i));
            revDots.appendChild(dot);
        });

        function goRev(i) {
            revIdx = i;
            revTrack.style.transform = `translateX(-${i * 100}%)`;
            revDots.querySelectorAll('.dot').forEach((d, idx) => d.classList.toggle('active', idx === i));
        }
        revPrev.addEventListener('click', () => goRev((revIdx - 1 + revCards.length) % revCards.length));
        revNext.addEventListener('click', () => goRev((revIdx + 1) % revCards.length));
        setInterval(() => goRev((revIdx + 1) % revCards.length), 6000);
    }

    // --- Farmhouse carousel ---
    const fhTrack = document.getElementById('fhTrack');
    const fhDots = document.getElementById('fhDots');
    const fhPrev = document.getElementById('fhPrev');
    const fhNext = document.getElementById('fhNext');

    if (fhTrack && fhDots && fhPrev && fhNext) {
        const fhCards = document.querySelectorAll('.fh-card');
        let fhIdx = 0;

        fhCards.forEach((_, i) => {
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
        fhPrev.addEventListener('click', () => goFH((fhIdx - 1 + fhCards.length) % fhCards.length));
        fhNext.addEventListener('click', () => goFH((fhIdx + 1) % fhCards.length));
        setInterval(() => goFH((fhIdx + 1) % fhCards.length), 5000);
    }

    // Touch support
    function addSwipe(el, prevBtn, nextBtn) {
        let sx = 0;
        el.addEventListener('touchstart', e => { sx = e.changedTouches[0].screenX; }, { passive: true });
        el.addEventListener('touchend', e => {
            const diff = sx - e.changedTouches[0].screenX;
            if (diff > 50) nextBtn.click();
            if (diff < -50) prevBtn.click();
        });
    }
    const revCarousel = document.getElementById('revCarousel');
    if (revCarousel) addSwipe(revCarousel, revPrev, revNext);
    const fhCarousel = document.getElementById('fhCarousel');
    if (fhCarousel) addSwipe(fhCarousel, fhPrev, fhNext);

    // --- Contact form ---
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', e => {
            e.preventDefault();
            const btn = document.getElementById('cSubmit');
            btn.innerHTML = '<i class="fas fa-check"></i> Sent Successfully!';
            btn.style.background = '#25D366';
            setTimeout(() => {
                btn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
                btn.style.background = '';
                e.target.reset();
            }, 3000);
        });
    }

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

    // --- Floating petals animation ---
    function createPetal() {
        const petal = document.createElement('div');
        petal.innerHTML = ['🌸', '✿', '❀', '🌺', '💮', '🍃', '🌿', '🌼', '✦'][Math.floor(Math.random() * 9)];
        petal.style.cssText = `
            position: fixed; top: -40px; font-size: ${Math.random() * 20 + 14}px;
            left: ${Math.random() * 100}vw; pointer-events: none; z-index: 1;
            opacity: ${Math.random() * 0.15 + 0.05};
            animation: petalFall ${Math.random() * 8 + 8}s linear forwards;
        `;
        document.body.appendChild(petal);
        setTimeout(() => petal.remove(), 16000);
    }

    // Inject petal animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes petalFall {
            0% { transform: translateY(0) rotate(0deg) translateX(0); }
            25% { transform: translateY(25vh) rotate(90deg) translateX(30px); }
            50% { transform: translateY(50vh) rotate(180deg) translateX(-20px); }
            75% { transform: translateY(75vh) rotate(270deg) translateX(40px); }
            100% { transform: translateY(110vh) rotate(360deg) translateX(-10px); opacity: 0; }
        }
        @keyframes fadeUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
    `;
    document.head.appendChild(style);

    // Drop petals periodically
    setInterval(createPetal, 3000);
    // Initial burst
    for (let i = 0; i < 3; i++) setTimeout(createPetal, i * 500);
});
