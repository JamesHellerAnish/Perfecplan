/* ============================================
   DESIGN 1: CLASSIC MARBLE ELEGANCE — JS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    // --- Preloader ---
    window.addEventListener('load', () => {
        setTimeout(() => {
            document.getElementById('preloader').classList.add('loaded');
        }, 800);
    });

    // --- Navbar scroll ---
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        navbar.classList.toggle('scrolled', scrollY > 60);
        backToTop.classList.toggle('visible', scrollY > 500);

        // Active nav link
        const sections = document.querySelectorAll('section[id]');
        sections.forEach(section => {
            const top = section.offsetTop - 120;
            const bottom = top + section.offsetHeight;
            const id = section.getAttribute('id');
            const link = document.querySelector(`.nav-link[href="#${id}"]`);
            if (link) {
                link.classList.toggle('active', scrollY >= top && scrollY < bottom);
            }
        });
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // --- Mobile nav toggle ---
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navMenu.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // --- Scroll Animations ---
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

    // --- Portfolio Filter ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter;

            portfolioItems.forEach(item => {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.classList.remove('hidden');
                    item.style.animation = 'fadeInUp 0.5s ease forwards';
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });

    // --- Testimonials Slider ---
    const testimonialTrack = document.querySelector('.testimonial-track');
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const testimonialDots = document.getElementById('testimonialDots');
    const testimonialPrev = document.getElementById('testimonialPrev');
    const testimonialNext = document.getElementById('testimonialNext');
    let currentTestimonial = 0;

    // Create dots
    testimonialCards.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToTestimonial(i));
        testimonialDots.appendChild(dot);
    });

    function goToTestimonial(index) {
        currentTestimonial = index;
        testimonialTrack.style.transform = `translateX(-${index * 100}%)`;
        testimonialDots.querySelectorAll('.dot').forEach((d, i) => {
            d.classList.toggle('active', i === index);
        });
    }

    testimonialPrev.addEventListener('click', () => {
        currentTestimonial = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length;
        goToTestimonial(currentTestimonial);
    });

    testimonialNext.addEventListener('click', () => {
        currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
        goToTestimonial(currentTestimonial);
    });

    // Auto-play testimonials
    setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
        goToTestimonial(currentTestimonial);
    }, 6000);

    // --- Farmhouse Carousel ---
    const farmhouseTrack = document.querySelector('.farmhouse-track');
    const farmhouseSlides = document.querySelectorAll('.farmhouse-slide');
    const farmhouseDots = document.getElementById('farmhouseDots');
    const farmhousePrev = document.getElementById('farmhousePrev');
    const farmhouseNext = document.getElementById('farmhouseNext');
    let currentFarmhouse = 0;

    farmhouseSlides.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToFarmhouse(i));
        farmhouseDots.appendChild(dot);
    });

    function goToFarmhouse(index) {
        currentFarmhouse = index;
        farmhouseTrack.style.transform = `translateX(-${index * 100}%)`;
        farmhouseDots.querySelectorAll('.dot').forEach((d, i) => {
            d.classList.toggle('active', i === index);
        });
    }

    farmhousePrev.addEventListener('click', () => {
        currentFarmhouse = (currentFarmhouse - 1 + farmhouseSlides.length) % farmhouseSlides.length;
        goToFarmhouse(currentFarmhouse);
    });

    farmhouseNext.addEventListener('click', () => {
        currentFarmhouse = (currentFarmhouse + 1) % farmhouseSlides.length;
        goToFarmhouse(currentFarmhouse);
    });

    setInterval(() => {
        currentFarmhouse = (currentFarmhouse + 1) % farmhouseSlides.length;
        goToFarmhouse(currentFarmhouse);
    }, 5000);

    // --- FAQ Accordion ---
    document.querySelectorAll('.faq-question').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.parentElement;
            const isActive = item.classList.contains('active');
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
            if (!isActive) item.classList.add('active');
        });
    });

    // --- Contact Form ---
    document.getElementById('contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = document.getElementById('contactSubmit');
        btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
        btn.style.background = '#25D366';
        setTimeout(() => {
            btn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
            btn.style.background = '';
            e.target.reset();
        }, 3000);
    });

    // --- Smooth scroll for CTA ---
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // --- Touch Swipe for Carousels ---
    let touchStartX = 0;
    let touchEndX = 0;

    const farmhouseCarousel = document.getElementById('farmhouseCarousel');
    farmhouseCarousel.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
    farmhouseCarousel.addEventListener('touchend', e => {
        touchEndX = e.changedTouches[0].screenX;
        if (touchStartX - touchEndX > 50) { farmhouseNext.click(); }
        if (touchEndX - touchStartX > 50) { farmhousePrev.click(); }
    });

    const testimonialSlider = document.getElementById('testimonialSlider');
    testimonialSlider.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
    testimonialSlider.addEventListener('touchend', e => {
        touchEndX = e.changedTouches[0].screenX;
        if (touchStartX - touchEndX > 50) { testimonialNext.click(); }
        if (touchEndX - touchStartX > 50) { testimonialPrev.click(); }
    });
});

// CSS animation keyframe injection
const style = document.createElement('style');
style.textContent = `
@keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
}
`;
document.head.appendChild(style);
