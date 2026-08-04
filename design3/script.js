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

    // --- Venue Tabs ---
    const venueTabs = document.querySelectorAll('.venue-tab-btn');
    const venuePanels = document.querySelectorAll('.venue-panel');
    if (venueTabs.length > 0) {
        venueTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const targetVenue = tab.dataset.venue;
                venueTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                venuePanels.forEach(panel => {
                    if (panel.id === `venue-${targetVenue}`) {
                        panel.classList.add('active');
                    } else {
                        panel.classList.remove('active');
                    }
                });
            });
        });
    }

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
        contactForm.addEventListener('submit', async e => {
            e.preventDefault();
            const btn = document.getElementById('cSubmit');
            const respBox = document.getElementById('cResponseMsg');
            const originalBtnHtml = btn.innerHTML;

            btn.disabled = true;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

            if (respBox) {
                respBox.style.display = 'none';
                respBox.className = 'c-response-msg';
            }

            try {
                const formData = new FormData(contactForm);
                const response = await fetch('send-mail.php', {
                    method: 'POST',
                    headers: {
                        'X-Requested-With': 'XMLHttpRequest'
                    },
                    body: formData
                });

                const result = await response.json();

                if (result.status === 'success') {
                    btn.innerHTML = '<i class="fas fa-check"></i> Sent Successfully!';
                    btn.style.background = '#25D366';
                    
                    if (respBox) {
                        respBox.style.display = 'block';
                        respBox.style.background = '#E8F5E9';
                        respBox.style.color = '#2E7D32';
                        respBox.style.border = '1px solid #C8E6C9';
                        respBox.innerHTML = result.message || 'Thank you! Your message has been sent successfully.';
                    }

                    contactForm.reset();
                    
                    setTimeout(() => {
                        btn.innerHTML = originalBtnHtml;
                        btn.style.background = '';
                        btn.disabled = false;
                    }, 4000);
                } else {
                    throw new Error(result.message || 'Failed to send message. Please try again.');
                }
            } catch (err) {
                btn.innerHTML = originalBtnHtml;
                btn.disabled = false;

                if (respBox) {
                    respBox.style.display = 'block';
                    respBox.style.background = '#FFEBEE';
                    respBox.style.color = '#C62828';
                    respBox.style.border = '1px solid #FFCDD2';
                    respBox.innerHTML = err.message || 'Something went wrong. Please check your connection and try again.';
                }
            }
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

    // --- Event Cost Estimator with Image Analysis ---
    const estimatorForm = document.getElementById('estimatorForm');
    if (estimatorForm) {
        // ======== PRICING DATA (mirrors api/pricing.json) ========
        const PRICING = {
            venue: {
                south_delhi: { farmhouse: 200000, banquet: 120000, outdoor: 80000, own_venue: 0 },
                noida: { farmhouse: 100000, banquet: 70000, outdoor: 50000, own_venue: 0 },
                gurgaon: { farmhouse: 150000, banquet: 100000, outdoor: 70000, own_venue: 0 },
                faridabad: { farmhouse: 80000, banquet: 55000, outdoor: 40000, own_venue: 0 },
                ghaziabad: { farmhouse: 75000, banquet: 50000, outdoor: 35000, own_venue: 0 },
                other: { farmhouse: 100000, banquet: 70000, outdoor: 50000, own_venue: 0 }
            },
            food: {
                veg: { standard: 800, premium: 1500, luxury: 2500 },
                nonveg: { standard: 1200, premium: 2000, luxury: 3500 },
                multi_cuisine: { standard: 1500, premium: 2500, luxury: 4000 }
            },
            alcohol: { standard: 1500, premium: 3000 },
            decor: { standard: 35000, premium: 80000, luxury: 200000 },
            dj: { standard: 15000, premium: 40000 },
            photo: { standard: 25000, premium: 60000 },
            eventMultiplier: { birthday: 1.0, anniversary: 1.1, corporate: 1.3, festival: 1.2 }
        };

        const GUEST_RANGES = {
            birthday:    { min: 10,  max: 150,  step: 5,  default: 50,  labels: ['10', '50', '100', '150'] },
            anniversary: { min: 20,  max: 300,  step: 10, default: 80,  labels: ['20', '100', '200', '300'] },
            corporate:   { min: 30,  max: 500,  step: 10, default: 100, labels: ['30', '150', '300', '500'] },
            festival:    { min: 50,  max: 1000, step: 10, default: 200, labels: ['50', '300', '600', '1000'] }
        };

        const breakdownConfig = [
            { key: 'venue', label: 'Venue', icon: 'fas fa-map-marker-alt', cls: 'venue' },
            { key: 'food', label: 'Catering', icon: 'fas fa-utensils', cls: 'food' },
            { key: 'decor', label: 'Decoration', icon: 'fas fa-paint-brush', cls: 'decor' },
            { key: 'dj', label: 'DJ & Entertainment', icon: 'fas fa-music', cls: 'dj' },
            { key: 'photo', label: 'Photography & Video', icon: 'fas fa-camera', cls: 'photo' },
            { key: 'alcohol', label: 'Alcohol / Beverages', icon: 'fas fa-wine-glass-alt', cls: 'alcohol' }
        ];

        // ======== DOM REFS ========
        const guestSlider = document.getElementById('estGuests');
        const guestVal = document.getElementById('estGuestVal');
        const sliderLabels = document.querySelector('.est-slider-labels');
        const uploadZone = document.getElementById('estUploadZone');
        const fileInput = document.getElementById('estFileInput');
        const browseBtn = document.getElementById('estBrowseBtn');
        const thumbnails = document.getElementById('estThumbnails');
        const analyzingOverlay = document.getElementById('estAnalyzing');
        const detectedTags = document.getElementById('estDetectedTags');
        const liveBadge = document.getElementById('estLiveBadge');
        let selectedDuration = 1;
        let liveMode = false; // true after first estimate
        let uploadedImages = [];

        // ======== IMAGE ANALYSIS ENGINE ========

        // Color profile templates for event classification
        const EVENT_PROFILES = {
            birthday: {
                hueRanges: [[0, 60], [270, 360]], // pinks, purples, reds
                satWeight: 0.8,   // high saturation expected
                brightWeight: 0.6, // bright
                colorVariety: 0.9, // many colors
                keywords: ['vibrant', 'colorful', 'fun']
            },
            anniversary: {
                hueRanges: [[0, 40], [330, 360]], // warm reds, golds
                satWeight: 0.5,
                brightWeight: 0.35, // moody/warm lighting
                colorVariety: 0.3,
                keywords: ['warm', 'intimate', 'romantic']
            },
            corporate: {
                hueRanges: [[180, 260]], // blues, teals
                satWeight: 0.25,  // low saturation / neutral
                brightWeight: 0.55,
                colorVariety: 0.2, // controlled palette
                keywords: ['professional', 'clean', 'minimal']
            },
            festival: {
                hueRanges: [[0, 360]], // full spectrum
                satWeight: 0.95,
                brightWeight: 0.7,
                colorVariety: 1.0, // maximum variety
                keywords: ['explosive', 'vibrant', 'colorful']
            }
        };

        /**
         * Analyze image using canvas — returns { eventType, decorLevel, venueType, guestScale,
         *   foodType, hasAlcohol, hasDJ, hasPhoto, confidence, colorProfile }
         */
        function analyzeImage(imgElement) {
            return new Promise(resolve => {
                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d', { willReadFrequently: true });
                const size = 200; // Resize for fast analysis
                canvas.width = size;
                canvas.height = size;
                ctx.drawImage(imgElement, 0, 0, size, size);

                const imageData = ctx.getImageData(0, 0, size, size);
                const pixels = imageData.data;
                const totalPixels = size * size;

                // --- Extract metrics ---
                let totalBrightness = 0;
                let totalSaturation = 0;
                const hueHistogram = new Array(360).fill(0);
                let greenCount = 0;
                let blueCount = 0;
                let warmCount = 0;
                let goldCount = 0;
                let darkPixels = 0;
                let brightPixels = 0;

                for (let i = 0; i < pixels.length; i += 4) {
                    const r = pixels[i], g = pixels[i + 1], b = pixels[i + 2];

                    // Convert to HSL
                    const hsl = rgbToHsl(r, g, b);
                    const h = hsl[0], s = hsl[1], l = hsl[2];

                    totalBrightness += l;
                    totalSaturation += s;

                    if (s > 0.1) hueHistogram[Math.floor(h)] += 1;

                    // Color category counts
                    if (g > r * 1.2 && g > b * 1.2 && s > 0.2) greenCount++;
                    if (b > r * 1.1 && b > g * 1.1 && s > 0.2) blueCount++;
                    if (h < 50 || h > 330) warmCount++;
                    if (h > 25 && h < 55 && s > 0.3 && l > 0.3 && l < 0.75) goldCount++;
                    if (l < 0.25) darkPixels++;
                    if (l > 0.75) brightPixels++;
                }

                const avgBrightness = totalBrightness / totalPixels;
                const avgSaturation = totalSaturation / totalPixels;
                const greenRatio = greenCount / totalPixels;
                const blueRatio = blueCount / totalPixels;
                const warmRatio = warmCount / totalPixels;
                const goldRatio = goldCount / totalPixels;
                const darkRatio = darkPixels / totalPixels;
                const brightRatio = brightPixels / totalPixels;

                // --- Color variety (number of distinct hue peaks) ---
                const huePeaks = countHuePeaks(hueHistogram, totalPixels);
                const colorVariety = Math.min(huePeaks / 8, 1); // normalize 0-1

                // --- Edge density (decor complexity) ---
                const edgeDensity = computeEdgeDensity(ctx, size);

                // --- Score each event type ---
                const scores = {};
                for (const [type, profile] of Object.entries(EVENT_PROFILES)) {
                    let score = 0;

                    // Hue match: how much of the image's hues fall in this profile's ranges
                    const hueMatch = computeHueMatch(hueHistogram, profile.hueRanges, totalPixels);
                    score += hueMatch * 30;

                    // Saturation match
                    const satDiff = 1 - Math.abs(avgSaturation - profile.satWeight);
                    score += satDiff * 25;

                    // Brightness match
                    const brightDiff = 1 - Math.abs(avgBrightness - profile.brightWeight);
                    score += brightDiff * 20;

                    // Color variety match
                    const varDiff = 1 - Math.abs(colorVariety - profile.colorVariety);
                    score += varDiff * 25;

                    scores[type] = score;
                }

                // Pick best event type
                const eventType = Object.entries(scores)
                    .sort((a, b) => b[1] - a[1])[0][0];
                const confidence = Math.min(Math.round(scores[eventType]), 95);

                // --- Decor level ---
                let decorLevel = 'standard';
                const decorScore = (edgeDensity * 0.35) + (avgSaturation * 0.25) + (colorVariety * 0.2) + (goldRatio * 3) + (darkRatio > 0.3 ? 0.15 : 0);
                if (decorScore > 0.55) decorLevel = 'luxury';
                else if (decorScore > 0.35) decorLevel = 'premium';

                // --- Venue type ---
                let venueType = 'banquet';
                if (greenRatio > 0.15) venueType = 'outdoor';
                else if (darkRatio > 0.35 && warmRatio > 0.4) venueType = 'farmhouse';
                else if (brightRatio > 0.4 && avgSaturation < 0.3) venueType = 'banquet';

                // --- Guest scale ---
                let guestScale = 'medium'; // small / medium / large
                const complexityScore = edgeDensity * 0.5 + colorVariety * 0.5;
                if (complexityScore > 0.55) guestScale = 'large';
                else if (complexityScore < 0.3) guestScale = 'small';

                // --- Food type heuristic ---
                let foodType = 'veg';
                if (decorLevel === 'luxury') foodType = 'multi_cuisine';
                else if (eventType === 'corporate') foodType = 'multi_cuisine';
                else if (warmRatio > 0.5) foodType = 'nonveg'; // warm-toned events often include non-veg

                // --- Toggle heuristics ---
                const hasAlcohol = darkRatio > 0.25 && (eventType === 'corporate' || decorLevel !== 'standard');
                const hasDJ = eventType !== 'corporate' || colorVariety > 0.4;
                const hasPhoto = true; // always ON

                resolve({
                    eventType, decorLevel, venueType, guestScale,
                    foodType, hasAlcohol, hasDJ, hasPhoto,
                    confidence, colorProfile: {
                        avgBrightness: Math.round(avgBrightness * 100),
                        avgSaturation: Math.round(avgSaturation * 100),
                        colorVariety: Math.round(colorVariety * 100),
                        edgeDensity: Math.round(edgeDensity * 100),
                        greenRatio: Math.round(greenRatio * 100),
                        warmRatio: Math.round(warmRatio * 100),
                        goldRatio: Math.round(goldRatio * 100),
                        darkRatio: Math.round(darkRatio * 100)
                    }
                });
            });
        }

        // --- Helper: RGB to HSL ---
        function rgbToHsl(r, g, b) {
            r /= 255; g /= 255; b /= 255;
            const max = Math.max(r, g, b), min = Math.min(r, g, b);
            let h, s, l = (max + min) / 2;
            if (max === min) { h = s = 0; }
            else {
                const d = max - min;
                s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
                switch (max) {
                    case r: h = ((g - b) / d + (g < b ? 6 : 0)) * 60; break;
                    case g: h = ((b - r) / d + 2) * 60; break;
                    case b: h = ((r - g) / d + 4) * 60; break;
                }
            }
            return [h || 0, s, l];
        }

        // --- Helper: Count distinct hue peaks ---
        function countHuePeaks(histogram, totalPixels) {
            const smoothed = [];
            const window = 15;
            for (let i = 0; i < 360; i++) {
                let sum = 0;
                for (let j = -window; j <= window; j++) {
                    sum += histogram[(i + j + 360) % 360];
                }
                smoothed[i] = sum / (window * 2 + 1);
            }
            const threshold = totalPixels * 0.01;
            let peaks = 0;
            for (let i = 1; i < 359; i++) {
                if (smoothed[i] > smoothed[i - 1] && smoothed[i] > smoothed[i + 1] && smoothed[i] > threshold) {
                    peaks++;
                    i += window; // skip nearby
                }
            }
            return peaks;
        }

        // --- Helper: Compute hue match against profile ranges ---
        function computeHueMatch(histogram, ranges, totalPixels) {
            let matchCount = 0;
            let totalHuePixels = 0;
            for (let i = 0; i < 360; i++) {
                totalHuePixels += histogram[i];
                for (const [lo, hi] of ranges) {
                    if (i >= lo && i <= hi) { matchCount += histogram[i]; break; }
                }
            }
            return totalHuePixels > 0 ? matchCount / totalHuePixels : 0;
        }

        // --- Helper: Simple edge density via grayscale diff ---
        function computeEdgeDensity(ctx, size) {
            const img = ctx.getImageData(0, 0, size, size);
            const d = img.data;
            let edgeSum = 0;
            for (let y = 1; y < size - 1; y++) {
                for (let x = 1; x < size - 1; x++) {
                    const idx = (y * size + x) * 4;
                    const gray = (d[idx] + d[idx + 1] + d[idx + 2]) / 3;
                    const grayR = (d[idx + 4] + d[idx + 5] + d[idx + 6]) / 3;
                    const grayD = (d[((y + 1) * size + x) * 4] + d[((y + 1) * size + x) * 4 + 1] + d[((y + 1) * size + x) * 4 + 2]) / 3;
                    const edge = Math.abs(gray - grayR) + Math.abs(gray - grayD);
                    if (edge > 30) edgeSum++;
                }
            }
            return edgeSum / ((size - 2) * (size - 2));
        }

        // --- Multi-image consensus ---
        function mergeAnalyses(analyses) {
            if (analyses.length === 1) return analyses[0];
            // Count event type votes
            const typeVotes = {};
            const decorVotes = {};
            const venueVotes = {};
            let totalConf = 0;
            analyses.forEach(a => {
                typeVotes[a.eventType] = (typeVotes[a.eventType] || 0) + a.confidence;
                decorVotes[a.decorLevel] = (decorVotes[a.decorLevel] || 0) + 1;
                venueVotes[a.venueType] = (venueVotes[a.venueType] || 0) + 1;
                totalConf += a.confidence;
            });
            const bestType = Object.entries(typeVotes).sort((a, b) => b[1] - a[1])[0][0];
            const bestDecor = Object.entries(decorVotes).sort((a, b) => b[1] - a[1])[0][0];
            const bestVenue = Object.entries(venueVotes).sort((a, b) => b[1] - a[1])[0][0];
            // Use the analysis closest to consensus for other fields
            const primary = analyses.find(a => a.eventType === bestType) || analyses[0];
            return {
                ...primary,
                eventType: bestType,
                decorLevel: bestDecor,
                venueType: bestVenue,
                confidence: Math.min(Math.round(totalConf / analyses.length) + 5, 98)
            };
        }

        // ======== IMAGE UPLOAD HANDLING ========
        browseBtn.addEventListener('click', () => fileInput.click());
        uploadZone.addEventListener('click', (e) => {
            if (e.target === uploadZone || e.target.closest('.est-upload-content')) fileInput.click();
        });

        // Drag & drop
        ['dragenter', 'dragover'].forEach(evt => {
            uploadZone.addEventListener(evt, e => { e.preventDefault(); uploadZone.classList.add('drag-active'); });
        });
        ['dragleave', 'drop'].forEach(evt => {
            uploadZone.addEventListener(evt, e => { e.preventDefault(); uploadZone.classList.remove('drag-active'); });
        });
        uploadZone.addEventListener('drop', e => {
            const files = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('image/'));
            handleFiles(files);
        });
        fileInput.addEventListener('change', () => {
            handleFiles(Array.from(fileInput.files));
            fileInput.value = ''; // reset for re-uploads
        });

        function handleFiles(files) {
            const remaining = 3 - uploadedImages.length;
            const toAdd = files.slice(0, remaining);
            if (toAdd.length === 0) return;

            toAdd.forEach(file => {
                const reader = new FileReader();
                reader.onload = e => {
                    uploadedImages.push(e.target.result);
                    renderThumbnails();
                    if (uploadedImages.length === toAdd.length || uploadedImages.length <= 3) {
                        runAnalysis();
                    }
                };
                reader.readAsDataURL(file);
            });
        }

        function renderThumbnails() {
            thumbnails.innerHTML = '';
            uploadedImages.forEach((src, idx) => {
                const thumb = document.createElement('div');
                thumb.className = 'est-thumb';
                thumb.innerHTML = `
                    <img src="${src}" alt="Reference ${idx + 1}">
                    <button class="est-thumb-remove" data-idx="${idx}" title="Remove"><i class="fas fa-times"></i></button>
                `;
                thumbnails.appendChild(thumb);
            });
            // Remove handler
            thumbnails.querySelectorAll('.est-thumb-remove').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    uploadedImages.splice(parseInt(btn.dataset.idx), 1);
                    renderThumbnails();
                    if (uploadedImages.length === 0) {
                        detectedTags.innerHTML = '';
                        detectedTags.style.display = 'none';
                    }
                });
            });
        }

        async function runAnalysis() {
            // Show analyzing overlay
            analyzingOverlay.classList.add('active');

            const analyses = [];
            for (const src of uploadedImages) {
                const img = new Image();
                img.src = src;
                await new Promise(r => { img.onload = r; });
                const result = await analyzeImage(img);
                analyses.push(result);
            }

            const merged = mergeAnalyses(analyses);

            // Brief delay for UX feel
            await new Promise(r => setTimeout(r, 800));
            analyzingOverlay.classList.remove('active');

            // Auto-populate controls
            autoPopulate(merged);

            // Show detected tags
            showDetectedTags(merged);

            // Auto-calculate and show results
            triggerLiveCalculation();
        }

        // ======== AUTO-POPULATE CONTROLS ========
        function autoPopulate(analysis) {
            // Event type
            setSelectValue('estEvent', analysis.eventType);
            updateGuestSlider(analysis.eventType);

            // Guest count based on scale
            const range = GUEST_RANGES[analysis.eventType];
            if (range && guestSlider) {
                const scaleMap = {
                    small: range.min + Math.round((range.max - range.min) * 0.15),
                    medium: range.default,
                    large: range.min + Math.round((range.max - range.min) * 0.7)
                };
                guestSlider.value = scaleMap[analysis.guestScale] || range.default;
                guestVal.textContent = guestSlider.value;
            }

            // Location default
            setSelectValue('estLocation', 'south_delhi');

            // Venue
            setSelectValue('estVenue', analysis.venueType);

            // Food
            setSelectValue('estFood', analysis.foodType);

            // Decor level
            const decorRadio = document.querySelector(`input[name="decorLevel"][value="${analysis.decorLevel}"]`);
            if (decorRadio) decorRadio.checked = true;

            // Toggles
            document.getElementById('estAlcohol').checked = analysis.hasAlcohol;
            document.getElementById('estDJ').checked = analysis.hasDJ;
            document.getElementById('estPhoto').checked = analysis.hasPhoto;

            // Duration stays at 1 day default

            // Highlight changed controls with brief animation
            document.querySelectorAll('.est-form .fg select, .est-decor-card, .est-toggle, .est-slider-wrap').forEach(el => {
                el.classList.add('est-auto-filled');
                setTimeout(() => el.classList.remove('est-auto-filled'), 2000);
            });
        }

        function setSelectValue(id, value) {
            const el = document.getElementById(id);
            if (!el) return;
            const option = el.querySelector(`option[value="${value}"]`);
            if (option) {
                el.value = value;
                option.selected = true;
            }
        }

        function showDetectedTags(analysis) {
            const tagLabels = {
                eventType: { birthday: '🎂 Birthday', anniversary: '💝 Anniversary', corporate: '🏢 Corporate', festival: '🎉 Festival' },
                decorLevel: { standard: '🌿 Standard Decor', premium: '💎 Premium Decor', luxury: '👑 Luxury Decor' },
                venueType: { farmhouse: '🏡 Farmhouse', banquet: '🏛️ Banquet', outdoor: '🌳 Outdoor', own_venue: '🏠 Own Venue' }
            };
            const tags = [
                tagLabels.eventType[analysis.eventType] || analysis.eventType,
                tagLabels.decorLevel[analysis.decorLevel] || analysis.decorLevel,
                tagLabels.venueType[analysis.venueType] || analysis.venueType,
                `👥 ~${guestSlider.value} Guests`,
                `${analysis.confidence}% Match`
            ];
            detectedTags.style.display = 'flex';
            detectedTags.innerHTML = tags.map((t, i) =>
                `<span class="est-tag" style="animation-delay:${i * 0.08}s">${t}</span>`
            ).join('');
        }

        // ======== GUEST SLIDER ========
        function updateGuestSlider(eventType) {
            const range = GUEST_RANGES[eventType];
            if (!range || !guestSlider || !guestVal) return;
            guestSlider.min = range.min;
            guestSlider.max = range.max;
            guestSlider.step = range.step;
            guestSlider.value = range.default;
            guestVal.textContent = range.default;
            if (sliderLabels) {
                sliderLabels.innerHTML = range.labels.map(l => `<span>${l}</span>`).join('');
            }
        }

        const eventSelect = document.getElementById('estEvent');
        if (eventSelect) {
            eventSelect.addEventListener('change', () => {
                updateGuestSlider(eventSelect.value);
                if (liveMode) triggerLiveCalculation();
            });
        }

        if (guestSlider && guestVal) {
            guestSlider.addEventListener('input', () => {
                guestVal.textContent = guestSlider.value;
                if (liveMode) triggerLiveCalculation();
            });
        }

        // Duration buttons
        document.querySelectorAll('.est-dur-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.est-dur-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                selectedDuration = parseInt(btn.dataset.days);
                if (liveMode) triggerLiveCalculation();
            });
        });

        // Live listeners on all controls
        ['estLocation', 'estVenue', 'estFood'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.addEventListener('change', () => { if (liveMode) triggerLiveCalculation(); });
        });
        document.querySelectorAll('input[name="decorLevel"]').forEach(r => {
            r.addEventListener('change', () => { if (liveMode) triggerLiveCalculation(); });
        });
        ['estAlcohol', 'estDJ', 'estPhoto'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.addEventListener('change', () => { if (liveMode) triggerLiveCalculation(); });
        });

        // ======== CALCULATE ESTIMATE ========
        function formatINR(num) {
            if (num >= 10000000) return (num / 10000000).toFixed(1) + ' Cr';
            if (num >= 100000) return (num / 100000).toFixed(1) + ' L';
            return num.toLocaleString('en-IN');
        }

        function animateCount(el, target) {
            let current = 0;
            const step = Math.ceil(target / 40);
            const timer = setInterval(() => {
                current += step;
                if (current >= target) { current = target; clearInterval(timer); }
                el.textContent = formatINR(current);
            }, 25);
        }

        function calculateEstimate() {
            const eventType = document.getElementById('estEvent').value;
            const location = document.getElementById('estLocation').value;
            const venueType = document.getElementById('estVenue').value;
            const foodType = document.getElementById('estFood').value;
            const guests = parseInt(document.getElementById('estGuests').value);
            const decorLevel = document.querySelector('input[name="decorLevel"]:checked')?.value || 'standard';
            const hasAlcohol = document.getElementById('estAlcohol').checked;
            const hasDJ = document.getElementById('estDJ').checked;
            const hasPhoto = document.getElementById('estPhoto').checked;
            const duration = selectedDuration;

            // Validate minimum fields
            if (!eventType || !location || !venueType || !foodType) return null;

            const costs = {};
            costs.venue = (PRICING.venue[location]?.[venueType] || 70000) * duration;
            const foodTier = decorLevel;
            costs.food = (PRICING.food[foodType]?.[foodTier] || 1200) * guests * duration;
            costs.decor = PRICING.decor[decorLevel] || 35000;
            if (duration > 1) costs.decor = Math.round(costs.decor * (1 + (duration - 1) * 0.5));
            costs.dj = hasDJ ? (decorLevel === 'luxury' ? PRICING.dj.premium : PRICING.dj.standard) * duration : 0;
            costs.photo = hasPhoto ? (decorLevel === 'luxury' ? PRICING.photo.premium : PRICING.photo.standard) * duration : 0;
            costs.alcohol = hasAlcohol ? (decorLevel === 'luxury' ? PRICING.alcohol.premium : PRICING.alcohol.standard) * guests : 0;

            const multiplier = PRICING.eventMultiplier[eventType] || 1.0;
            const total = Math.round(Object.values(costs).reduce((a, b) => a + b, 0) * multiplier);
            Object.keys(costs).forEach(k => { costs[k] = Math.round(costs[k] * multiplier); });

            return { costs, total };
        }

        function renderResults(costs, total) {
            const placeholder = document.getElementById('estPlaceholder');
            const results = document.getElementById('estResults');
            const breakdown = document.getElementById('estBreakdown');
            const totalEl = document.getElementById('estTotalNum');
            const aiResult = document.getElementById('estAiResult');

            if (placeholder) placeholder.style.display = 'none';
            if (results) results.style.display = 'flex';
            if (aiResult) aiResult.style.display = 'none';
            if (liveBadge) liveBadge.style.display = 'flex';

            animateCount(totalEl, total);

            breakdown.innerHTML = '';
            breakdownConfig.forEach((item, idx) => {
                const amount = costs[item.key];
                if (amount <= 0) return;
                const el = document.createElement('div');
                el.className = 'est-bk-item';
                el.style.animationDelay = `${idx * 0.08}s`;
                el.innerHTML = `
                    <div class="est-bk-label">
                        <div class="est-bk-icon ${item.cls}"><i class="${item.icon}"></i></div>
                        <span>${item.label}</span>
                    </div>
                    <span class="est-bk-amount">₹${formatINR(amount)}</span>
                `;
                breakdown.appendChild(el);
            });

            // Scroll on mobile
            const resultsWrap = document.getElementById('estResultsWrap');
            if (resultsWrap && window.innerWidth < 1024 && !liveMode) {
                setTimeout(() => resultsWrap.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300);
            }

            liveMode = true;
        }

        function triggerLiveCalculation() {
            const result = calculateEstimate();
            if (result) renderResults(result.costs, result.total);
        }

        // ======== FORM SUBMIT (manual mode, also works) ========
        let lastCalcData = null;

        estimatorForm.addEventListener('submit', e => {
            e.preventDefault();
            const result = calculateEstimate();
            if (!result) return;
            renderResults(result.costs, result.total);

            lastCalcData = {
                eventType: document.getElementById('estEvent').value,
                location: document.getElementById('estLocation').value,
                guests: parseInt(document.getElementById('estGuests').value),
                venueType: document.getElementById('estVenue').value,
                foodType: document.getElementById('estFood').value,
                alcohol: document.getElementById('estAlcohol').checked,
                decorLevel: document.querySelector('input[name="decorLevel"]:checked')?.value || 'standard',
                dj: document.getElementById('estDJ').checked,
                photography: document.getElementById('estPhoto').checked,
                duration: selectedDuration,
                ruleBasedTotal: result.total
            };
        });

        // ======== AI REFINEMENT (preserved) ========
        const aiBtn = document.getElementById('estAiBtn');
        if (aiBtn) {
            aiBtn.addEventListener('click', async () => {
                // Build lastCalcData from current state if not set
                if (!lastCalcData) {
                    const result = calculateEstimate();
                    if (!result) return;
                    lastCalcData = {
                        eventType: document.getElementById('estEvent').value,
                        location: document.getElementById('estLocation').value,
                        guests: parseInt(document.getElementById('estGuests').value),
                        venueType: document.getElementById('estVenue').value,
                        foodType: document.getElementById('estFood').value,
                        alcohol: document.getElementById('estAlcohol').checked,
                        decorLevel: document.querySelector('input[name="decorLevel"]:checked')?.value || 'standard',
                        dj: document.getElementById('estDJ').checked,
                        photography: document.getElementById('estPhoto').checked,
                        duration: selectedDuration,
                        ruleBasedTotal: result.total
                    };
                }

                const aiResult = document.getElementById('estAiResult');
                const aiContent = document.getElementById('estAiContent');

                aiResult.style.display = 'block';
                aiContent.innerHTML = '<div class="est-ai-loading"><div class="spinner"></div>Analyzing your event with AI...</div>';
                aiBtn.disabled = true;
                aiBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing...';

                setTimeout(() => aiResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 200);

                try {
                    const response = await fetch('api/estimate.php', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(lastCalcData)
                    });
                    const result = await response.json();
                    if (result.success && result.data) {
                        renderAIResponse(result.data);
                    } else if (result.error) {
                        aiContent.innerHTML = `<div class="est-ai-loading" style="color: var(--salmon);">
                            <i class="fas fa-exclamation-circle"></i>
                            ${result.message || result.error}
                        </div>`;
                    } else if (result.rawText) {
                        aiContent.innerHTML = `<p>${result.rawText}</p>`;
                    }
                } catch (err) {
                    aiContent.innerHTML = `<div class="est-ai-loading" style="color: var(--salmon);">
                        <i class="fas fa-info-circle"></i>
                        AI refinement requires the website to be deployed on Hostinger with a Gemini API key configured. The rule-based estimate above is still accurate!
                    </div>`;
                }

                aiBtn.disabled = false;
                aiBtn.innerHTML = '<i class="fas fa-magic"></i> Refine with AI ✨';
            });
        }

        function renderAIResponse(data) {
            const aiContent = document.getElementById('estAiContent');
            let html = '';
            if (data.totalMin && data.totalMax) {
                html += `<div class="ai-range">
                    <div><span>Estimated Range</span><br><strong>₹${formatINR(data.totalMin)} — ₹${formatINR(data.totalMax)}</strong></div>
                </div>`;
            }
            if (data.breakdown && data.breakdown.length) {
                html += '<h4 style="font-family: var(--font-display); margin-bottom: 12px; color: var(--brown);">Detailed Breakdown</h4>';
                data.breakdown.forEach(item => {
                    html += `<div class="est-bk-item" style="opacity:1;">
                        <div class="est-bk-label"><span>${item.category}</span></div>
                        <span class="est-bk-amount">₹${formatINR(item.min)} — ₹${formatINR(item.max)}</span>
                    </div>`;
                    if (item.note) html += `<p style="font-size:0.8rem; color:var(--text-light); margin: -4px 0 8px 0; padding-left: 4px;">${item.note}</p>`;
                });
            }
            if (data.tips && data.tips.length) {
                html += '<h4 style="font-family: var(--font-display); margin: 20px 0 12px; color: var(--brown);">💡 Money-Saving Tips</h4>';
                data.tips.forEach(tip => {
                    html += `<div class="ai-tip"><i class="fas fa-lightbulb"></i><span>${tip}</span></div>`;
                });
            }
            if (data.seasonalNote) {
                html += `<div class="ai-seasonal"><i class="fas fa-calendar-alt"></i> ${data.seasonalNote}</div>`;
            }
            aiContent.innerHTML = html;
        }
    }
});
