// Золотые частицы
function createParticles() {
    const c = document.getElementById('particles');
    for (let i = 0; i < 20; i++) {
        const p = document.createElement('div');
        p.classList.add('particle');
        const s = Math.random() * 3 + 1;
        p.style.width = s + 'px';
        p.style.height = s + 'px';
        p.style.left = Math.random() * 100 + '%';
        p.style.animationDuration = (Math.random() * 18 + 12) + 's';
        p.style.animationDelay = (Math.random() * 12) + 's';
        c.appendChild(p);
    }
}

// 3D tilt
function init3DTilt() {
    document.querySelectorAll('.card-3d').forEach(card => {
        card.addEventListener('mousemove', e => {
            const r = card.getBoundingClientRect();
            const x = e.clientX - r.left, y = e.clientY - r.top;
            const rx = (y - r.height / 2) / 25, ry = (r.width / 2 - x) / 25;
            card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
}

// Scroll-анимации
function initScrollAnimations() {
    const els = document.querySelectorAll(
        '.service-block, .portfolio-card, .review-card, .contact-btn, .address-card, .schedule-card, .phone-card, .booking-card, .team-card, .salon-photo-item, .promo-banner, .benefits, .map-wrapper'
    );
    els.forEach(el => el.classList.add('fade-in'));

    const obs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const siblings = Array.from(entry.target.parentElement.children);
                const idx = siblings.indexOf(entry.target);
                setTimeout(() => entry.target.classList.add('visible'), idx * 80);
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08 });

    els.forEach(el => obs.observe(el));
}

// Ripple
function initRipple() {
    document.querySelectorAll('.submit-btn, .accent-btn, .mid-cta').forEach(btn => {
        btn.addEventListener('click', function(e) {
            const r = this.getBoundingClientRect();
            const ripple = document.createElement('span');
            ripple.style.cssText = `position:absolute;border-radius:50%;background:rgba(255,255,255,.3);width:100px;height:100px;left:${e.clientX-r.left-50}px;top:${e.clientY-r.top-50}px;transform:scale(0);animation:ripple .6s ease-out;pointer-events:none;`;
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });
    const s = document.createElement('style');
    s.textContent = `@keyframes ripple{to{transform:scale(4);opacity:0}}`;
    document.head.appendChild(s);
}

// Smooth scroll
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const t = document.querySelector(this.getAttribute('href'));
            if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });
}

// Анимация цен
function initPriceGlow() {
    const prices = document.querySelectorAll('.s-price');
    const obs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'priceIn .6s ease';
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    prices.forEach(p => obs.observe(p));
    const s = document.createElement('style');
    s.textContent = `@keyframes priceIn{0%{opacity:0;transform:scale(.85)}50%{text-shadow:0 0 10px rgba(184,134,11,.3)}100%{opacity:1;transform:scale(1)}}`;
    document.head.appendChild(s);
}

// Форма
function initForm() {
    const form = document.getElementById('bookingForm');
    if (!form) return;
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const btn = this.querySelector('.submit-btn');
        const orig = btn.innerHTML;
        btn.innerHTML = '<span>Отправлено &#10003;</span>';
        btn.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
        setTimeout(() => { btn.innerHTML = orig; btn.style.background = ''; form.reset(); }, 2500);
    });
}

// Плавающая кнопка - появляется при скролле
function initFloatingCta() {
    const cta = document.getElementById('floatingCta');
    if (!cta) return;

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                if (window.scrollY > 600) {
                    cta.classList.add('show');
                } else {
                    cta.classList.remove('show');
                }
                ticking = false;
            });
            ticking = true;
        }
    });
}

// Счётчик промо (анимация чисел в benefits)
function initCountUp() {
    const nums = document.querySelectorAll('.benefit-num');
    const obs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const text = el.textContent;
                const num = parseFloat(text);
                if (isNaN(num)) return;

                const suffix = text.replace(/[\d.]/g, '');
                let current = 0;
                const step = num / 30;
                const isFloat = text.includes('.');

                const timer = setInterval(() => {
                    current += step;
                    if (current >= num) {
                        current = num;
                        clearInterval(timer);
                    }
                    el.textContent = (isFloat ? current.toFixed(1) : Math.floor(current)) + suffix;
                }, 40);

                obs.unobserve(el);
            }
        });
    }, { threshold: 0.5 });
    nums.forEach(n => obs.observe(n));
}

// Слайдер фото салона
function initSalonSlider() {
    const track = document.getElementById('sliderTrack');
    const dots = document.querySelectorAll('.slider-dot');
    const prev = document.getElementById('sliderPrev');
    const next = document.getElementById('sliderNext');
    if (!track || !prev || !next) return;

    let current = 0;
    const total = dots.length;
    let autoTimer;
    let startX = 0, diffX = 0;

    function goTo(idx) {
        current = (idx + total) % total;
        track.style.transform = `translateX(-${current * 100}%)`;
        dots.forEach((d, i) => d.classList.toggle('active', i === current));
    }

    function startAuto() {
        stopAuto();
        autoTimer = setInterval(() => goTo(current + 1), 4000);
    }
    function stopAuto() { clearInterval(autoTimer); }

    prev.addEventListener('click', () => { goTo(current - 1); startAuto(); });
    next.addEventListener('click', () => { goTo(current + 1); startAuto(); });
    dots.forEach((d, i) => d.addEventListener('click', () => { goTo(i); startAuto(); }));

    // Touch / swipe
    track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; stopAuto(); }, { passive: true });
    track.addEventListener('touchmove', e => { diffX = e.touches[0].clientX - startX; }, { passive: true });
    track.addEventListener('touchend', () => {
        if (Math.abs(diffX) > 50) goTo(current + (diffX < 0 ? 1 : -1));
        diffX = 0;
        startAuto();
    });

    startAuto();
}

// Запуск
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    init3DTilt();
    initScrollAnimations();
    initRipple();
    initSmoothScroll();
    initPriceGlow();
    initForm();
    initFloatingCta();
    initCountUp();
    initSalonSlider();
});
