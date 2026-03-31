/* ========================================
   NARAYANA COACHING LANDING PAGE
   JavaScript Functionality
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ===== HAMBURGER MENU =====
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu on link click
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Close menu on outside click
        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }

    // ===== NAVBAR SCROLL EFFECT =====
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ===== STATS COUNTER ANIMATION =====
    const statNumbers = document.querySelectorAll('.stat-number[data-target]');

    const animateCounter = (el) => {
        const target = parseInt(el.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                if (target >= 1000) {
                    el.textContent = Math.floor(current / 1000) + 'k';
                } else {
                    el.textContent = Math.floor(current);
                }
                requestAnimationFrame(updateCounter);
            } else {
                if (target >= 1000) {
                    el.textContent = (target / 1000) + 'k';
                } else {
                    el.textContent = target;
                }
            }
        };

        updateCounter();
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                statNumbers.forEach(num => animateCounter(num));
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    const statsSection = document.getElementById('stats-section');
    if (statsSection) statsObserver.observe(statsSection);

    // ===== SCROLL ANIMATIONS =====
    const animateElements = () => {
        const sections = document.querySelectorAll(
            '.trust-card, .course-card, .topper-card, .location-card, .faq-item, .stat-card'
        );
        sections.forEach(el => el.classList.add('animate-in'));

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

        sections.forEach(el => observer.observe(el));
    };

    animateElements();

    // ===== TESTIMONIALS SLIDER =====
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const dotsContainer = document.getElementById('testimonial-dots');
    let currentSlide = 0;
    let autoSlide;

    if (testimonialCards.length > 0 && dotsContainer) {
        // Create dots
        testimonialCards.forEach((_, i) => {
            const dot = document.createElement('span');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        });

        const dots = dotsContainer.querySelectorAll('.dot');

        const goToSlide = (index) => {
            testimonialCards[currentSlide].classList.remove('active');
            dots[currentSlide].classList.remove('active');
            currentSlide = index;
            testimonialCards[currentSlide].classList.add('active');
            dots[currentSlide].classList.add('active');
        };

        const nextSlide = () => {
            goToSlide((currentSlide + 1) % testimonialCards.length);
        };

        autoSlide = setInterval(nextSlide, 5000);

        dotsContainer.addEventListener('click', () => {
            clearInterval(autoSlide);
            autoSlide = setInterval(nextSlide, 5000);
        });
    }

    // ===== FAQ ACCORDION =====
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        question.addEventListener('click', () => {
            const isOpen = item.classList.contains('open');

            // Close all first
            faqItems.forEach(other => {
                other.classList.remove('open');
                other.querySelector('.faq-answer').style.maxHeight = '0';
                other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
            });

            if (!isOpen) {
                item.classList.add('open');
                answer.style.maxHeight = answer.scrollHeight + 'px';
                question.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // ===== MODAL =====
    const modalOverlay = document.getElementById('modal-overlay');
    const modalClose = document.getElementById('modal-close');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');

    const openModal = (title, desc) => {
        modalTitle.textContent = title;
        modalDesc.textContent = desc;
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    };

    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) closeModal();
        });
    }

    // Course button modals
    document.querySelectorAll('.btn-course-demo').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal('Book a Demo Class', 'Fill out the form below to book your free session.');
        });
    });

    document.querySelectorAll('.btn-course-scholarship').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal('Apply for Scholarship', 'Fill out the form to check your scholarship eligibility.');
        });
    });

    document.querySelectorAll('.btn-course-fee').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal('Get Fee Details', 'Fill out the form to receive complete fee structure.');
        });
    });

    // Escape key to close modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    // ===== FORM VALIDATION =====
    const setupFormValidation = (form) => {
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Simple success feedback
            const submitBtn = form.querySelector('.btn-submit');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-check"></i> Submitted!';
            submitBtn.style.background = '#22C55E';
            submitBtn.style.color = '#fff';
            submitBtn.disabled = true;

            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.style.background = '';
                submitBtn.style.color = '';
                submitBtn.disabled = false;
                form.reset();
                closeModal();
            }, 2000);
        });
    };

    setupFormValidation(document.getElementById('enquiryForm'));
    setupFormValidation(document.getElementById('contactForm'));
    setupFormValidation(document.getElementById('modalForm'));

    // ===== NAME INPUT - ONLY LETTERS =====
    document.querySelectorAll('input[type="text"]').forEach(input => {
        if (input.placeholder.toLowerCase().includes('name')) {
            input.addEventListener('input', (e) => {
                e.target.value = e.target.value.replace(/[^a-zA-Z\s]/g, '');
            });
        }
    });

    // ===== PHONE INPUT - ONLY NUMBERS =====
    document.querySelectorAll('input[type="tel"]').forEach(input => {
        input.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, 10);
        });
    });

    // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ===== LOCATION SEARCH =====
    const searchBranch = document.getElementById('searchBranch');
    const citySelect = document.getElementById('city-select');

    if (searchBranch && citySelect) {
        searchBranch.addEventListener('click', () => {
            const city = citySelect.value;
            if (!city) {
                citySelect.focus();
                citySelect.style.borderColor = '#EF4444';
                setTimeout(() => { citySelect.style.borderColor = ''; }, 2000);
                return;
            }
            // Scroll to results
            const results = document.getElementById('location-results');
            if (results) {
                results.scrollIntoView({ behavior: 'smooth', block: 'center' });
                // Flash animation
                results.querySelectorAll('.location-card').forEach((card, i) => {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.transition = 'all 0.4s ease';
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, i * 100);
                });
            }
        });
    }

    // ===== RESULTS BANNER PAUSE ON HOVER =====
    const resultsBanner = document.querySelector('.results-track');
    if (resultsBanner) {
        resultsBanner.addEventListener('mouseenter', () => {
            resultsBanner.style.animationPlayState = 'paused';
        });
        resultsBanner.addEventListener('mouseleave', () => {
            resultsBanner.style.animationPlayState = 'running';
        });
    }

});
