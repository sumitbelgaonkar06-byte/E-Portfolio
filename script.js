document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // 1. Loading Screen Fadeout
    // ----------------------------------------------------
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 600); // matches the transition-slow duration (0.6s)
    });
    
    // Fallback if load event takes too long
    setTimeout(() => {
        if (loader.style.display !== 'none') {
            loader.style.opacity = '0';
            setTimeout(() => loader.style.display = 'none', 600);
        }
    }, 3000);

    // ----------------------------------------------------
    // 2. Scroll Progress & Sticky Header
    // ----------------------------------------------------
    const header = document.getElementById('header');
    const scrollProgress = document.getElementById('scrollProgress');
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        
        // Update scroll progress bar width
        scrollProgress.style.width = `${scrollPercent}%`;

        // Sticky header styling on scroll
        if (scrollTop > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Show/hide Back to Top button
        if (scrollTop > 500) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });

    // ----------------------------------------------------
    // 3. Theme Switcher (Dark/Light Mode)
    // ----------------------------------------------------
    const themeToggle = document.getElementById('themeToggle');
    // Read saved theme from localStorage, default to dark
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    
    // Set initial theme state
    document.documentElement.setAttribute('data-theme', savedTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('portfolio-theme', newTheme);
    });

    // ----------------------------------------------------
    // 4. Mobile Hamburger Navigation Menu
    // ----------------------------------------------------
    const burgerMenu = document.getElementById('burgerMenu');
    const navLinks = document.getElementById('navLinks');
    const links = document.querySelectorAll('.nav-link');

    // Toggle menu state
    burgerMenu.addEventListener('click', () => {
        burgerMenu.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when clicking individual navigation links
    links.forEach(link => {
        link.addEventListener('click', () => {
            burgerMenu.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // ----------------------------------------------------
    // 5. Typing Animation (Hero Section)
    // ----------------------------------------------------
    const typedTextSpan = document.getElementById('typed-text');
    const phrases = ["Computer Science Student", "Software Developer", "Problem Solver"];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            // Deleting state: remove a character
            typedTextSpan.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // faster deletion
        } else {
            // Typing state: add a character
            typedTextSpan.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 120; // standard writing speed
        }

        // Handle typing states and loops
        if (!isDeleting && charIndex === currentPhrase.length) {
            // Fully typed: pause before deleting
            typingSpeed = 2000; 
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            // Fully erased: switch to next phrase
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 500; // brief pause before writing next phrase
        }

        setTimeout(typeEffect, typingSpeed);
    }

    // Initialize Typing Effect
    if (typedTextSpan) {
        setTimeout(typeEffect, 1000);
    }

    // ----------------------------------------------------
    // 6. Section Reveal & Highlight Navigation on Scroll
    // ----------------------------------------------------
    const sections = document.querySelectorAll('section');
    
    const navHighlighterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                links.forEach(link => {
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, {
        rootMargin: '-30% 0px -60% 0px' // triggers when section is in active center view
    });

    sections.forEach(section => {
        navHighlighterObserver.observe(section);
    });

    // Scroll reveal effects using IntersectionObserver
    const revealElements = document.querySelectorAll('.reveal');
    const scrollRevealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                scrollRevealObserver.unobserve(entry.target); // reveal only once
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(el => {
        scrollRevealObserver.observe(el);
    });

    // ----------------------------------------------------
    // 7. Skills Progress Fill Animation
    // ----------------------------------------------------
    const skillsSection = document.getElementById('skills');
    const skillFills = document.querySelectorAll('.skill-progress-bar-fill');
    
    const skillFillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                skillFills.forEach(fill => {
                    const targetWidth = fill.getAttribute('data-width');
                    fill.style.width = targetWidth;
                });
                skillFillObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2
    });

    if (skillsSection) {
        skillFillObserver.observe(skillsSection);
    }

    // ----------------------------------------------------
    // 8. Stats Counter Up Animation
    // ----------------------------------------------------
    const statsSection = document.getElementById('about');
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-target'), 10);
                    const duration = 2000; // 2 seconds animation time
                    const stepTime = Math.abs(Math.floor(duration / target));
                    let current = 0;
                    
                    const timer = setInterval(() => {
                        current += Math.ceil(target / 100); // increment steps
                        if (current >= target) {
                            stat.textContent = target;
                            clearInterval(timer);
                        } else {
                            stat.textContent = current;
                        }
                    }, Math.max(stepTime, 15));
                });
                statsObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2
    });

    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    // ----------------------------------------------------
    // 9. Project Filtering Logic
    // ----------------------------------------------------
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active style from other buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                // Hide and reveal with simple transition styles
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                    // Minor timeout to permit transitions to fire
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.9)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // ----------------------------------------------------
    // 10. Copy-to-Clipboard Functionality
    // ----------------------------------------------------
    const clipboardCards = document.querySelectorAll('[data-copy]');

    clipboardCards.forEach(card => {
        card.addEventListener('click', (e) => {
            // If clicking a link directly, let it click
            if (e.target.tagName.toLowerCase() === 'a' || e.target.closest('a')) {
                return;
            }

            const textToCopy = card.getAttribute('data-copy');
            if (textToCopy) {
                // Clipboard API execution
                navigator.clipboard.writeText(textToCopy)
                    .then(() => {
                        card.classList.add('copied');
                        setTimeout(() => {
                            card.classList.remove('copied');
                        }, 2000);
                    })
                    .catch(err => {
                        console.error('Failed to copy: ', err);
                    });
            }
        });
    });

    // ----------------------------------------------------
    // 11. Form Real-time Validation & Submission Handler
    // ----------------------------------------------------
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');
    
    // Inputs
    const formName = document.getElementById('formName');
    const formEmail = document.getElementById('formEmail');
    const formSubject = document.getElementById('formSubject');
    const formMessage = document.getElementById('formMessage');

    // Email Pattern regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Helper functions for showing/hiding validation errors
    function setInvalid(input, errorElement, show = true) {
        if (show) {
            input.classList.add('is-invalid');
            input.classList.remove('is-valid');
            errorElement.style.display = 'block';
        } else {
            input.classList.remove('is-invalid');
            errorElement.style.display = 'none';
        }
    }

    function setValid(input, errorElement) {
        input.classList.remove('is-invalid');
        input.classList.add('is-valid');
        errorElement.style.display = 'none';
    }

    // Input event listeners for real-time validation checks
    formName.addEventListener('input', () => {
        const error = document.getElementById('nameError');
        if (formName.value.trim().length >= 2) {
            setValid(formName, error);
        } else {
            setInvalid(formName, error, false); // clear invalid styling but don't force show error immediately
        }
    });

    formEmail.addEventListener('input', () => {
        const error = document.getElementById('emailError');
        if (emailRegex.test(formEmail.value.trim())) {
            setValid(formEmail, error);
        } else {
            setInvalid(formEmail, error, false);
        }
    });

    formSubject.addEventListener('input', () => {
        const error = document.getElementById('subjectError');
        if (formSubject.value.trim().length >= 4) {
            setValid(formSubject, error);
        } else {
            setInvalid(formSubject, error, false);
        }
    });

    formMessage.addEventListener('input', () => {
        const error = document.getElementById('messageError');
        if (formMessage.value.trim().length >= 10) {
            setValid(formMessage, error);
        } else {
            setInvalid(formMessage, error, false);
        }
    });

    // Submit submission handler
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isValid = true;

        // Name Validation check
        const nameVal = formName.value.trim();
        const nameErr = document.getElementById('nameError');
        if (nameVal.length < 2) {
            setInvalid(formName, nameErr);
            isValid = false;
        } else {
            setValid(formName, nameErr);
        }

        // Email Validation check
        const emailVal = formEmail.value.trim();
        const emailErr = document.getElementById('emailError');
        if (!emailRegex.test(emailVal)) {
            setInvalid(formEmail, emailErr);
            isValid = false;
        } else {
            setValid(formEmail, emailErr);
        }

        // Subject Validation check
        const subjectVal = formSubject.value.trim();
        const subjectErr = document.getElementById('subjectError');
        if (subjectVal.length < 4) {
            setInvalid(formSubject, subjectErr);
            isValid = false;
        } else {
            setValid(formSubject, subjectErr);
        }

        // Message Validation check
        const msgVal = formMessage.value.trim();
        const msgErr = document.getElementById('messageError');
        if (msgVal.length < 10) {
            setInvalid(formMessage, msgErr);
            isValid = false;
        } else {
            setValid(formMessage, msgErr);
        }

        // Handle submission output status
        if (isValid) {
            // Submit form to simulation / API endpoint
            formStatus.className = 'form-status-msg success';
            formStatus.textContent = 'Thank you! Your message has been sent successfully.';
            
            // Clear inputs and classes
            contactForm.reset();
            const inputs = [formName, formEmail, formSubject, formMessage];
            inputs.forEach(input => {
                input.classList.remove('is-valid');
                input.classList.remove('is-invalid');
            });
            
            // Hide notification after 5 seconds
            setTimeout(() => {
                formStatus.style.display = 'none';
            }, 5000);
        } else {
            formStatus.className = 'form-status-msg error';
            formStatus.textContent = 'Please correct the highlighted errors in the form before sending.';
            formStatus.style.display = 'block';
        }
    });
});
