document.addEventListener('DOMContentLoaded', () => {
    /* ===========================
       Тема: переключатель
       =========================== */
    const html = document.documentElement;
    const themeToggle = document.getElementById('themeToggle');
    const themeToggleIcon = document.getElementById('themeToggleIcon');

    function applyTheme(theme) {
        html.setAttribute('data-theme', theme);
        if (themeToggleIcon) {
            themeToggleIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
        }
        if (themeToggle) {
            themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему');
        }
        try {
            localStorage.setItem('theme', theme);
        } catch (e) { /* ignore */ }
    }

    // Синхронизируем иконку с тем, что уже применил инлайн-скрипт в <head>
    applyTheme(html.getAttribute('data-theme') || 'light');

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            applyTheme(next);
        });
    }

    /* ===========================
       Мобильное меню (бургер)
       =========================== */
    const burger = document.getElementById('burger');
    const nav = document.getElementById('nav');

    function closeMenu() {
        if (!nav || !burger) return;
        nav.classList.remove('nav--active');
        burger.classList.remove('burger--active');
        burger.setAttribute('aria-expanded', 'false');
    }

    if (burger && nav) {
        burger.addEventListener('click', () => {
            const isOpen = nav.classList.toggle('nav--active');
            burger.classList.toggle('burger--active', isOpen);
            burger.setAttribute('aria-expanded', String(isOpen));
        });
    }

    /* ===========================
       Плавный скролл для якорей
       =========================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                closeMenu();
            }
        });
    });

    /* ===========================
       Обработка формы CTA
       =========================== */
    const ctaForm = document.getElementById('ctaForm');
    if (ctaForm) {
        const inputs = ctaForm.querySelectorAll('input');

        inputs.forEach(input => {
            input.addEventListener('input', () => {
                input.classList.remove('cta__input--error');
            });
        });

        ctaForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.classList.add('cta__input--error');
                } else {
                    input.classList.remove('cta__input--error');
                }
            });

            if (isValid) {
                alert('Спасибо! Ваша заявка отправлена. Мы свяжемся с вами в ближайшее время.');
                ctaForm.reset();
            } else {
                const firstError = ctaForm.querySelector('.cta__input--error');
                if (firstError) firstError.focus();
            }
        });
    }

    /* ===========================
       Кнопка "Наверх"
       =========================== */
    const toTop = document.getElementById('toTop');

    if (toTop) {
        const SCROLL_THRESHOLD = 400;

        const updateToTop = () => {
            if (window.scrollY > SCROLL_THRESHOLD) {
                toTop.classList.add('to-top--visible');
            } else {
                toTop.classList.remove('to-top--visible');
            }
        };

        window.addEventListener('scroll', updateToTop, { passive: true });
        updateToTop();

        toTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ===========================
       Анимация появления при скролле
       =========================== */
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const animatedElements = document.querySelectorAll(
        '.benefit-card, .audience-card, .subject-card, .pricing-card, .teacher-card, .review-card'
    );

    if (!prefersReducedMotion && 'IntersectionObserver' in window) {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        animatedElements.forEach(el => {
            el.classList.add('reveal');
            observer.observe(el);
        });
    }
});