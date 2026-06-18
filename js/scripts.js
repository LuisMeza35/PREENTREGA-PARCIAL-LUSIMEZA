/*!
* Start Bootstrap - New Age v6.0.7 (https://startbootstrap.com/theme/new-age)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-new-age/blob/master/LICENSE)
*/
//
// Scripts
// 

window.addEventListener('DOMContentLoaded', event => {

    // Activate Bootstrap scrollspy on the main nav element
    const mainNav = document.body.querySelector('#mainNav');
    if (mainNav) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#mainNav',
            offset: 74,
        });
    };

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canUsePointerMotion = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 768px)').matches && !prefersReducedMotion;

    if (!prefersReducedMotion) {
        document.body.classList.add('motion-ready');
    }

    const updateNavbar = () => {
        if (!mainNav) {
            return;
        }
        mainNav.classList.toggle('event-nav--scrolled', window.scrollY > 24);
    };

    updateNavbar();
    window.addEventListener('scroll', updateNavbar, { passive: true });

    // Collapse responsive navbar when toggler is visible
    const navbarToggler = document.body.querySelector('.navbar-toggler');
    const responsiveNavItems = [].slice.call(
        document.querySelectorAll('#navbarResponsive .nav-link')
    );
    responsiveNavItems.map(function (responsiveNavItem) {
        responsiveNavItem.addEventListener('click', () => {
            if (window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', clickEvent => {
            const targetId = anchor.getAttribute('href');
            if (!targetId || targetId === '#') {
                return;
            }

            const target = document.querySelector(targetId);
            if (!target) {
                return;
            }

            clickEvent.preventDefault();
            target.scrollIntoView({
                behavior: prefersReducedMotion ? 'auto' : 'smooth',
                block: 'start'
            });
        });
    });

    const revealItems = [
        ...document.querySelectorAll('.section-heading, .artist-card, .pastor-card, .info-card, .register-section .col-lg-6, .event-footer .row > *, .message-section .event-kicker, .message-section h2, .message-section p, .message-section strong')
    ];

    revealItems.forEach((item, index) => {
        item.classList.add('reveal-item');
        item.style.setProperty('--reveal-delay', `${Math.min(index % 6, 5) * 70}ms`);
    });

    if ('IntersectionObserver' in window && !prefersReducedMotion) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.16,
            rootMargin: '0px 0px -8% 0px'
        });

        revealItems.forEach(item => observer.observe(item));
    } else {
        revealItems.forEach(item => item.classList.add('is-visible'));
    }

    if (canUsePointerMotion) {
        document.querySelectorAll('.artist-card').forEach(card => {
            card.addEventListener('mousemove', moveEvent => {
                const rect = card.getBoundingClientRect();
                const x = moveEvent.clientX - rect.left;
                const y = moveEvent.clientY - rect.top;
                const xPercent = (x / rect.width) * 100;
                const yPercent = (y / rect.height) * 100;
                const rotateY = ((xPercent - 50) / 50) * 3;
                const rotateX = ((50 - yPercent) / 50) * 3;

                card.style.setProperty('--spotlight-x', `${xPercent}%`);
                card.style.setProperty('--spotlight-y', `${yPercent}%`);
                card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -4px, 0)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.removeProperty('--spotlight-x');
                card.style.removeProperty('--spotlight-y');
                card.style.transform = '';
            });
        });
    }

    const registerForm = document.body.querySelector('.register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', event => {
            event.preventDefault();
            const button = registerForm.querySelector('button');
            if (button) {
                button.textContent = 'Registro recibido';
            }
        });
    }

});
