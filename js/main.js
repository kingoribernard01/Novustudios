/* Novus Studios — shared site behaviour */
(function () {
    'use strict';

    var WHATSAPP_NUMBER = '254796580516';
    var CONTACT_ENDPOINT = 'https://formsubmit.co/ajax/bernardkingori026@gmail.com';
    var THANK_YOU_URL = '/thank-you.html';

    /* ---------- Footer year ---------- */
    var yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ---------- Active nav state ---------- */
    (function setActiveNav() {
        var path = window.location.pathname.replace(/\/+$/, '') || '/';
        document.querySelectorAll('.nav__links a, .mobile-nav a').forEach(function (link) {
            var href = link.getAttribute('href') || '';
            var linkPath = href.split('#')[0].replace(/\/+$/, '') || '/';
            if (href.indexOf('#') !== -1) return; // anchor links handled separately
            if (linkPath === path || (path !== '/' && path.indexOf(linkPath + '/') === 0)) {
                link.setAttribute('aria-current', 'page');
            }
        });
    })();

    /* ---------- Header scroll state ---------- */
    var header = document.querySelector('.site-header');
    if (header) {
        var onScroll = function () {
            header.classList.toggle('is-scrolled', window.scrollY > 24);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    /* ---------- Mobile navigation ---------- */
    var navToggle = document.querySelector('.nav__toggle');
    var mobileNav = document.getElementById('mobileNav');
    var mobileNavClose = document.getElementById('mobileNavClose');

    function setMobileNav(open) {
        if (!mobileNav || !navToggle) return;
        mobileNav.classList.toggle('is-open', open);
        navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        document.body.style.overflow = open ? 'hidden' : '';
    }

    if (navToggle && mobileNav) {
        navToggle.addEventListener('click', function () {
            setMobileNav(!mobileNav.classList.contains('is-open'));
        });
        if (mobileNavClose) mobileNavClose.addEventListener('click', function () { setMobileNav(false); });
        mobileNav.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () { setMobileNav(false); });
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') setMobileNav(false);
        });
    }

    /* ---------- Services dropdown (keyboard + click; hover via CSS) ---------- */
    var dropdownToggle = document.getElementById('servicesDropdownToggle');
    var servicesDropdown = document.getElementById('servicesDropdown');

    if (dropdownToggle && servicesDropdown) {
        dropdownToggle.addEventListener('click', function (e) {
            e.stopPropagation();
            var open = dropdownToggle.getAttribute('aria-expanded') === 'true';
            dropdownToggle.setAttribute('aria-expanded', open ? 'false' : 'true');
            servicesDropdown.classList.toggle('is-open', !open);
        });
        document.addEventListener('click', function (e) {
            if (!servicesDropdown.parentElement.contains(e.target)) {
                dropdownToggle.setAttribute('aria-expanded', 'false');
                servicesDropdown.classList.remove('is-open');
            }
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                dropdownToggle.setAttribute('aria-expanded', 'false');
                servicesDropdown.classList.remove('is-open');
                dropdownToggle.focus();
            }
        });
    }

    /* ---------- Reveal on scroll ---------- */
    var revealEls = document.querySelectorAll('.reveal');
    if (revealEls.length) {
        if (!('IntersectionObserver' in window) ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            revealEls.forEach(function (el) { el.classList.add('is-visible'); });
        } else {
            var revealObserver = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        revealObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
            revealEls.forEach(function (el) { revealObserver.observe(el); });
        }
    }

    /* ---------- Portfolio filter (portfolio page) ---------- */
    var filterBar = document.querySelector('[data-filter-bar]');
    if (filterBar) {
        var cards = document.querySelectorAll('[data-filter-card]');
        filterBar.querySelectorAll('button').forEach(function (btn) {
            btn.addEventListener('click', function () {
                var filter = btn.getAttribute('data-filter');
                filterBar.querySelectorAll('button').forEach(function (b) {
                    b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
                });
                cards.forEach(function (card) {
                    var show = filter === 'all' || card.getAttribute('data-filter-card') === filter;
                    card.style.display = show ? '' : 'none';
                });
            });
        });
    }

    /* ---------- FAQ: close siblings ---------- */
    document.querySelectorAll('.faq__item').forEach(function (item) {
        item.addEventListener('toggle', function () {
            if (item.open) {
                item.closest('.faq').querySelectorAll('.faq__item[open]').forEach(function (other) {
                    if (other !== item) other.open = false;
                });
            }
        });
    });

    /* ---------- WhatsApp lead modal ---------- */
    var waButton = document.querySelector('.whatsapp-float');
    var waModal = document.getElementById('whatsappLeadModal');
    var waForm = document.getElementById('whatsappLeadForm');

    if (waButton && waModal && waForm) {
        var waError = document.getElementById('whatsappLeadError');
        var waSubmit = waForm.querySelector('.whatsapp-lead-submit');

        function openWaModal(e) {
            if (e) e.preventDefault();
            waModal.classList.add('is-open');
            waModal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
            setTimeout(function () {
                var first = waForm.querySelector('input, select, textarea');
                if (first) first.focus();
            }, 60);
        }

        function closeWaModal() {
            waModal.classList.remove('is-open');
            waModal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
            waError.classList.remove('is-visible');
            waError.textContent = '';
            var otherField = document.getElementById('leadServiceOtherField');
            if (otherField) otherField.hidden = true;
        }

        function setWaError(msg) {
            waError.textContent = msg;
            waError.classList.add('is-visible');
        }

        waButton.addEventListener('click', openWaModal);
        waModal.querySelectorAll('[data-close-wa-modal]').forEach(function (el) {
            el.addEventListener('click', closeWaModal);
        });

        // "Other" service → reveal specify field
        var waServiceSel = waForm.querySelector('[name="lead_service"]');
        var waServiceOtherField = document.getElementById('leadServiceOtherField');
        var waServiceOtherInput = document.getElementById('leadServiceOther');
        if (waServiceSel && waServiceOtherField) {
            waServiceSel.addEventListener('change', function () {
                var isOther = waServiceSel.value === 'Other';
                waServiceOtherField.hidden = !isOther;
                if (!isOther) waServiceOtherInput.value = '';
                if (isOther) waServiceOtherInput.focus();
            });
        }
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && waModal.classList.contains('is-open')) closeWaModal();
        });

        waForm.addEventListener('submit', function (e) {
            e.preventDefault();
            var data = new FormData(waForm);
            var name = (data.get('lead_name') || '').toString().trim();
            var email = (data.get('lead_email') || '').toString().trim();
            var phone = (data.get('lead_phone') || '').toString().trim();
            var service = (data.get('lead_service') || '').toString().trim();
            var serviceOther = (data.get('lead_service_other') || '').toString().trim();
            var message = (data.get('lead_message') || '').toString().trim();

            if (!name) { setWaError('Please enter your name.'); return; }
            if (service === 'Other' && !serviceOther) { setWaError('Please tell us what you need help with.'); return; }
            if (!email && !phone) { setWaError('Please enter your email or phone number.'); return; }
            if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                setWaError('Please enter a valid email address.');
                return;
            }

            waError.classList.remove('is-visible');
            waError.textContent = '';
            waSubmit.disabled = true;
            waSubmit.textContent = 'Opening WhatsApp...';

            var lines = ['Hi Novus Studios, I would like to chat.', '', 'Name: ' + name];
            if (email) lines.push('Email: ' + email);
            if (phone) lines.push('Phone: ' + phone);
            if (service) lines.push('Interested in: ' + (service === 'Other' ? serviceOther : service));
            if (message) lines.push('', 'Project details: ' + message);

            var waUrl = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));

            try {
                var leads = JSON.parse(localStorage.getItem('novus_whatsapp_leads') || '[]');
                leads.push({
                    name: name, email: email, phone: phone,
                    service: service === 'Other' ? serviceOther : service,
                    message: message, captured_at: new Date().toISOString()
                });
                localStorage.setItem('novus_whatsapp_leads', JSON.stringify(leads.slice(-100)));
            } catch (err) { /* storage unavailable */ }

            window.open(waUrl, '_blank', 'noopener,noreferrer');

            setTimeout(function () {
                waSubmit.disabled = false;
                waSubmit.textContent = 'Continue to WhatsApp';
                waForm.reset();
                closeWaModal();
            }, 600);
        });
    }

    /* ---------- Contact form (FormSubmit AJAX) ---------- */
    var contactForm = document.getElementById('contactForm');
    if (contactForm) {
        // "Other" subject → reveal specify field
        var subjectSel = contactForm.querySelector('[name="subject"]');
        var subjectOtherField = document.getElementById('subjectOtherField');
        var subjectOtherInput = document.getElementById('subjectOther');
        if (subjectSel && subjectOtherField) {
            subjectSel.addEventListener('change', function () {
                var isOther = subjectSel.value === 'Other';
                subjectOtherField.hidden = !isOther;
                if (!isOther) subjectOtherInput.value = '';
                if (isOther) subjectOtherInput.focus();
            });
        }

        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            var submitBtn = contactForm.querySelector('button[type="submit"]');
            var formStatus = document.getElementById('formStatus');
            var btnText = submitBtn ? submitBtn.querySelector('.btn-text') : null;
            var originalBtnHTML = submitBtn ? submitBtn.innerHTML : '';

            var name = contactForm.querySelector('[name="name"]').value.trim();
            var email = contactForm.querySelector('[name="email"]').value.trim();
            var subject = contactForm.querySelector('[name="subject"]').value;
            var subjectOther = document.getElementById('subjectOther');
            var message = contactForm.querySelector('[name="message"]').value.trim();

            function showStatus(kind, text) {
                formStatus.className = 'form-status is-visible is-' + kind;
                formStatus.textContent = text;
            }

            if (!name || !email || !subject || !message) {
                showStatus('error', 'Please fill in all required fields.');
                return;
            }
            if (subject === 'Other' && subjectOther && !subjectOther.value.trim()) {
                showStatus('error', 'Please specify what your enquiry is about.');
                subjectOther.focus();
                return;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                showStatus('error', 'Please enter a valid email address.');
                return;
            }

            showStatus('success', 'Sending your message...');
            submitBtn.disabled = true;
            if (btnText) btnText.textContent = 'Sending...';

            var controller = window.AbortController ? new AbortController() : null;
            var timeoutId = controller ? setTimeout(function () { controller.abort(); }, 20000) : null;

            fetch(CONTACT_ENDPOINT, {
                method: 'POST',
                body: new FormData(contactForm),
                headers: { 'Accept': 'application/json' },
                signal: controller ? controller.signal : undefined
            })
            .then(function (response) {
                return response.json().then(function (data) {
                    return { ok: response.ok, data: data };
                });
            })
            .then(function (result) {
                clearTimeout(timeoutId);
                if (result.ok && result.data && result.data.success === 'true') {
                    window.location.href = THANK_YOU_URL;
                } else {
                    throw new Error('FormSubmit rejected the submission');
                }
            })
            .catch(function () {
                clearTimeout(timeoutId);
                showStatus('error', 'Message could not be sent. Please try again or email us directly.');
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHTML;
            });
        });
    }

    /* ---------- Testimonial slider (homepage) ---------- */
    var tSlider = document.querySelector('[data-t-slider]');
    if (tSlider) {
        var track = tSlider.querySelector('[data-t-track]');
        var slides = track ? Array.prototype.slice.call(track.children) : [];
        var prevBtn = tSlider.querySelector('[data-t-prev]');
        var nextBtn = tSlider.querySelector('[data-t-next]');
        var dotsWrap = tSlider.querySelector('[data-t-dots]');
        var counter = tSlider.querySelector('[data-t-counter]');
        var current = 0;
        var timer = null;
        var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        function pad2(n) { return (n < 10 ? '0' : '') + n; }

        function updateCounter() {
            if (counter) {
                counter.textContent = pad2(current + 1) + ' / ' + pad2(slides.length);
            }
        }

        function goTo(index, instant) {
            if (!slides.length) return;
            current = (index + slides.length) % slides.length;
            if (instant) track.classList.add('no-transition');
            track.style.transform = 'translateX(-' + current * 100 + '%)';
            if (instant) {
                // Force reflow so the jump is instant, then restore transition
                void track.offsetWidth;
                track.classList.remove('no-transition');
            }
            updateCounter();
            if (dotsWrap) {
                dotsWrap.querySelectorAll('.t-slider__dot').forEach(function (dot, i) {
                    dot.classList.toggle('is-active', i === current);
                    dot.setAttribute('aria-selected', i === current ? 'true' : 'false');
                });
            }
        }

        function schedule() {
            stopAuto();
            if (reduceMotion || slides.length < 2 || document.hidden) return;
            timer = setTimeout(function () {
                goTo(current + 1);
                schedule();
            }, 6000);
        }

        function startAuto() { schedule(); }

        function stopAuto() {
            if (timer) { clearTimeout(timer); timer = null; }
        }

        // Pause autoplay while the tab is hidden
        document.addEventListener('visibilitychange', function () {
            if (document.hidden) stopAuto(); else schedule();
        });

        // Build dots
        if (dotsWrap && slides.length > 1) {
            slides.forEach(function (_, i) {
                var dot = document.createElement('button');
                dot.type = 'button';
                dot.className = 't-slider__dot' + (i === 0 ? ' is-active' : '');
                dot.setAttribute('role', 'tab');
                dot.setAttribute('aria-label', 'Go to testimonial ' + (i + 1));
                dot.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
                dot.addEventListener('click', function () {
                    goTo(i);
                    startAuto();
                });
                dotsWrap.appendChild(dot);
            });
        }

        if (prevBtn) prevBtn.addEventListener('click', function () { goTo(current - 1); startAuto(); });
        if (nextBtn) nextBtn.addEventListener('click', function () { goTo(current + 1); startAuto(); });

        // Pause on hover / keyboard focus inside slider
        tSlider.addEventListener('mouseenter', stopAuto);
        tSlider.addEventListener('mouseleave', startAuto);
        tSlider.addEventListener('focusin', stopAuto);
        tSlider.addEventListener('focusout', function (e) {
            if (!tSlider.contains(e.relatedTarget)) startAuto();
        });

        // Arrow-key navigation when the slider has focus
        tSlider.setAttribute('tabindex', '0');
        tSlider.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(current - 1); startAuto(); }
            if (e.key === 'ArrowRight') { e.preventDefault(); goTo(current + 1); startAuto(); }
        });

        // Touch swipe support
        var touchStartX = null;
        tSlider.addEventListener('touchstart', function (e) {
            touchStartX = e.touches[0].clientX;
        }, { passive: true });
        tSlider.addEventListener('touchend', function (e) {
            if (touchStartX === null) return;
            var dx = e.changedTouches[0].clientX - touchStartX;
            if (Math.abs(dx) > 40) {
                goTo(current + (dx < 0 ? 1 : -1));
                startAuto();
            }
            touchStartX = null;
        }, { passive: true });

        startAuto();
    }
})();
