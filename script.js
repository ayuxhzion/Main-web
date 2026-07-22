let _twIndex = 0, _twChar = 0, _twDeleting = false, _twPaused = false;
window._twPhrases = (window.siteData && Array.isArray(window.siteData.twPhrases) && window.siteData.twPhrases.length)
    ? window.siteData.twPhrases.slice()
    : ['#DEAD', '.EXE', '#YADAV', '#404', '#ALIVE', '#NULL', '#ERROR'];

function typeWriter() {
    const el = document.getElementById('tw-text');
    if (!el) return;
    const phrases = window._twPhrases;
    const current = phrases[_twIndex % phrases.length];

    if (_twPaused) {
        _twPaused = false;
        setTimeout(typeWriter, 1250);
        return;
    }
    if (!_twDeleting) {
        _twChar++;
        el.textContent = current.slice(0, _twChar);
        if (_twChar === current.length) {
            _twDeleting = true;
            _twPaused = true;
            setTimeout(typeWriter, 80);
        } else {
            setTimeout(typeWriter, 90 + Math.random() * 45);
        }
    } else {
        _twChar--;
        el.textContent = current.slice(0, _twChar);
        if (_twChar === 0) {
            _twDeleting = false;
            _twIndex = (_twIndex + 1) % phrases.length;
            setTimeout(typeWriter, 380);
        } else {
            setTimeout(typeWriter, 55 + Math.random() * 20);
        }
    }
}

function initMobileNav() {
    const btn  = document.getElementById('mobileMenuBtn');
    const menu = document.getElementById('mobileMenu');
    if (!btn || !menu) return;

    btn.addEventListener('click', () => {
        btn.classList.toggle('active');
        menu.classList.toggle('active');
    });

    menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            btn.classList.remove('active');
            menu.classList.remove('active');
        });
    });
}

function initReveal() {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

function initCardReveal() {
    const cards = document.querySelectorAll('.acc-item');
    if (!cards.length) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const idx = Array.from(cards).indexOf(entry.target);
                const delay = idx * 100;
                setTimeout(() => {
                    entry.target.style.animationDelay = '0ms';
                    entry.target.classList.add('card-in');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    cards.forEach(el => observer.observe(el));
}

function initHeroTilt() {
    const hero = document.getElementById('hero3d');
    if (!hero || window.innerWidth < 1024) return;

    let ticking = false;
    document.addEventListener('mousemove', e => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            const x = (window.innerWidth  / 2 - e.clientX) / 40;
            const y = (window.innerHeight / 2 - e.clientY) / 40;
            hero.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
            ticking = false;
        });
    });
}

function initEventText() {
    const box = document.getElementById('eventText');
    if (!box) return;

    const today      = new Date().toISOString().split('T')[0];
    const messages   = window._randomMessages || window.siteData.randomMessages;
    const festivals  = window.siteData.festivals;
    const todayEvent = festivals.find(f => f.date === today);

    function formatMessage(name) {
        if (name === 'Diwali')         return '✨ Happy Diwali Everyone!';
        if (name === 'Ayush Birthday') return '🎂 Happy Birthday To Me...!';
        if (name === 'Birthday')       return '🎉 Happy Birthday……!';
        return `Happy ${name}!`;
    }

    if (todayEvent) {
        box.innerText = formatMessage(todayEvent.name);
    } else {
        window._randomMessages = messages.slice();
        function showRandom() {
            const msgs = window._randomMessages;
            box.innerText = msgs[Math.floor(Math.random() * msgs.length)];
        }
        showRandom();
        setInterval(showRandom, 890);
    }
}

function initRegionRotator() {
    const el = document.getElementById('regionText');
    if (!el) return;

    const regions = ['India', 'China', 'Global'];
    let idx = 0;

    setInterval(() => {
        idx = (idx + 1) % regions.length;
        el.style.opacity   = '0';
        el.style.transform = 'translateY(-6px)';
        el.style.transition = 'opacity 0.3s ease, transform 0.3s ease';

        setTimeout(() => {
            el.textContent     = regions[idx];
            el.style.transition = 'none';
            el.style.opacity   = '0';
            el.style.transform = 'translateY(6px)';
            setTimeout(() => {
                el.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
                el.style.opacity   = '1';
                el.style.transform = 'translateY(0)';
            }, 30);
        }, 300);
    }, 1400);
}

function initParticles() {
    const canvas = document.createElement('canvas');
    canvas.id = 'particleCanvas';
    canvas.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:0;opacity:0.25;';
    document.body.prepend(canvas);

    const ctx = canvas.getContext('2d');
    let W = canvas.width  = window.innerWidth;
    let H = canvas.height = window.innerHeight;

    const particles = Array.from({ length: 45 }, (_, i) => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.2 + 0.3,
        dx: (Math.random() - 0.5) * 0.28,
        dy: (Math.random() - 0.5) * 0.28,
        o: Math.random() * 0.4 + 0.1,
        color: i % 5 === 0 ? 'red' : 'white'
    }));

    function draw() {
        ctx.clearRect(0, 0, W, H);
        particles.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = p.color === 'red'
                ? `rgba(255,60,60,${p.o * 0.7})`
                : `rgba(255,255,255,${p.o})`;
            ctx.fill();
            p.x += p.dx;
            p.y += p.dy;
            if (p.x < 0 || p.x > W) p.dx *= -1;
            if (p.y < 0 || p.y > H) p.dy *= -1;
        });
        requestAnimationFrame(draw);
    }

    draw();
    window.addEventListener('resize', () => {
        W = canvas.width  = window.innerWidth;
        H = canvas.height = window.innerHeight;
    });
}

function initBgVideo() {
    const video = document.getElementById('bgVideo');
    if (!video) return;
    video.play().catch(() => {});
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) video.pause();
        else video.play().catch(() => {});
    });
}

// Runs a piece of init code in isolation: if it throws, log it and move on
// instead of letting it silently kill everything else in DOMContentLoaded.
function safeRun(label, fn) {
    try {
        fn();
    } catch (err) {
        console.error('[site] "' + label + '" failed, continuing anyway:', err);
    }
}

document.addEventListener('DOMContentLoaded', () => {

    safeRun('bind site text/data', () => {
        // Fall back to defaults for anything missing/corrupted so a broken
        // admin edit can't blank out the page.
        const d = Object.assign({}, (typeof DEFAULT_DATA !== 'undefined' ? DEFAULT_DATA : {}), window.siteData || {});
        window.siteData = d;

        const setText = (id, val) => { const el = document.getElementById(id); if (el && val != null) el.textContent = val; };
        const pfp = document.getElementById('profilePic');
        if (pfp && d.profilePic) pfp.src = d.profilePic;

        const heroBtn = document.getElementById('heroBtn');
        if (heroBtn && d.heroBtnText) heroBtn.textContent = d.heroBtnText;

        setText('sectionTitle', d.sectionTitle);
        setText('footerTagline', d.footerTagline);
        setText('footerCopy', d.footerCopy);

        const overlayVal = d.overlayDark != null ? d.overlayDark : 67;
        document.documentElement.style.setProperty('--overlay-dark', (overlayVal / 100).toFixed(2));

        if (d.videoSrc && d.videoSrc !== 'video/anime.mp4') {
            const vid = document.getElementById('bgVideo');
            if (vid) {
                vid.src = d.videoSrc;
                vid.load();
            }
        }
    });

    safeRun('renderAccordion', () => { if (typeof renderAccordion === 'function') renderAccordion(); });
    safeRun('renderFooterLinks', () => { if (typeof renderFooterLinks === 'function') renderFooterLinks(); });

    safeRun('initMobileNav', initMobileNav);
    safeRun('initReveal', initReveal);
    safeRun('initCardReveal', initCardReveal);
    safeRun('initHeroTilt', initHeroTilt);
    safeRun('initEventText', initEventText);
    safeRun('initRegionRotator', initRegionRotator);
    safeRun('initParticles', initParticles);
    safeRun('initBgVideo', initBgVideo);

    safeRun('rebindAccordion', () => { if (typeof rebindAccordion === 'function') rebindAccordion(); });

    safeRun('typeWriter', () => setTimeout(typeWriter, 800));
});
