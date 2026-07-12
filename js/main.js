// Add this right at the start of your main.js file
let vantaEffect = null;
let vantaEnabled = false;

function initVanta() {
    if (!vantaEnabled) return;
    if (vantaEffect) {
        vantaEffect.destroy();
        vantaEffect = null;
    }
    const isDark = document.documentElement.classList.contains('dark');
    vantaEffect = VANTA.NET({
        el: "body",
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.00,
        minWidth: 200.00,
        scale: 0.50,
        scaleMobile: 0.30,
        color: 0x059669,
        backgroundColor: isDark ? 0x0f172a : 0xf8fafc,
        points: 8.00,
        maxDistance: 15.00,
        spacing: 12.00
    });
}




document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Theme Toggle Logic (Dark/Light Mode) ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const themeToggleMobile = document.getElementById('theme-toggle-mobile');
    const themeIconMobile = document.getElementById('theme-icon-mobile');
    const htmlElement = document.documentElement;

    // Update Icon based on current theme
    function updateIcon() {
        const isDark = htmlElement.classList.contains('dark');
        // Desktop
        if (themeIcon) {
            if (isDark) {
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun', 'text-amber-400');
            } else {
                themeIcon.classList.remove('fa-sun', 'text-amber-400');
                themeIcon.classList.add('fa-moon');
            }
        }
        // Mobile
        if (themeIconMobile) {
            if (isDark) {
                themeIconMobile.classList.remove('fa-moon');
                themeIconMobile.classList.add('fa-sun', 'text-amber-400');
            } else {
                themeIconMobile.classList.remove('fa-sun', 'text-amber-400');
                themeIconMobile.classList.add('fa-moon');
            }
        }
    }
    
    updateIcon(); // Run on load

    function toggleTheme() {
        htmlElement.classList.toggle('dark');
        
        if (htmlElement.classList.contains('dark')) {
            localStorage.theme = 'dark';
        } else {
            localStorage.theme = 'light';
        }
        updateIcon();
        initVanta(); // Reinitialize Vanta with correct background color
    }

    if (themeToggleBtn) themeToggleBtn.addEventListener('click', toggleTheme);
    if (themeToggleMobile) themeToggleMobile.addEventListener('click', toggleTheme);

    // --- Vanta Toggle (Desktop + Mobile) ---
    function toggleVanta(vantaIconElement) {
        vantaEnabled = !vantaEnabled;
        if (vantaEnabled) {
            if (vantaIconElement) {
                vantaIconElement.classList.remove('text-slate-400');
                vantaIconElement.classList.add('text-brand');
            }
            initVanta();
        } else {
            if (vantaEffect) {
                vantaEffect.destroy();
                vantaEffect = null;
            }
            document.querySelectorAll('#vanta-icon, #vanta-icon-mobile').forEach(el => {
                el.classList.remove('text-brand');
                el.classList.add('text-slate-400');
            });
        }
    }

    const vantaToggle = document.getElementById('vanta-toggle');
    const vantaIcon = document.getElementById('vanta-icon');
    const vantaToggleMobile = document.getElementById('vanta-toggle-mobile');
    const vantaIconMobile = document.getElementById('vanta-icon-mobile');

    if (vantaToggle && vantaIcon) {
        vantaToggle.addEventListener('click', () => toggleVanta(vantaIcon));
    }
    if (vantaToggleMobile && vantaIconMobile) {
        vantaToggleMobile.addEventListener('click', () => toggleVanta(vantaIconMobile));
    }

    // --- Mobile Menu Toggle ---
    const menuToggle = document.getElementById('menu-toggle');
    const menuIcon = document.getElementById('menu-icon');
    const mobileMenu = document.getElementById('mobile-menu');

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            if (mobileMenu.classList.contains('hidden')) {
                menuIcon.classList.remove('fa-xmark');
                menuIcon.classList.add('fa-bars');
            } else {
                menuIcon.classList.remove('fa-bars');
                menuIcon.classList.add('fa-xmark');
            }
        });

        // Close mobile menu when clicking a link
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                menuIcon.classList.remove('fa-xmark');
                menuIcon.classList.add('fa-bars');
            });
        });
    }


    // --- 2. Render Skills Dynamically ---
    const skillsContainer = document.getElementById('skills-container');
    skillsData.forEach((skill, index) => {
        const delay = index * 100; // Staggered animation delay
        const skillCard = document.createElement('div');
        skillCard.className = `card-base p-8 hover:border-brand dark:hover:border-brand transform hover:-translate-y-2 group section-reveal`;
        skillCard.style.transitionDelay = `${delay}ms`;
        
        let itemsHtml = skill.items.map(item => `
            <li class="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                <i class="fa-solid fa-check text-brand text-sm"></i>
                <span class="text-sm font-medium">${item}</span>
            </li>
        `).join('');
        
        skillCard.innerHTML = `
            <div class="w-14 h-14 bg-brand/10 rounded-xl flex items-center justify-center text-brand text-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                <i class="fa-solid ${skill.icon}"></i>
            </div>
            <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-6">${skill.category}</h3>
            <ul class="space-y-4">
                ${itemsHtml}
            </ul>
        `;
        skillsContainer.appendChild(skillCard);
    });

    // --- 3. Render Projects Dynamically (Alternating Layout) ---
    const projectsContainer = document.getElementById('projects-container');
    projectsData.forEach((project, index) => {
        const isEven = index % 2 === 0;
        const projectElement = document.createElement('div');
        projectElement.className = `grid grid-cols-1 lg:grid-cols-2 gap-12 items-center section-reveal`;
        
        // Generate Tech Badges
        const techBadges = project.tech.map(t => `<span class="badge bg-brand/5 text-brand border-brand/20">${t}</span>`).join('');
        
        // Generate Highlights
        const highlightsList = project.highlights.map(h => `<li class="flex items-start gap-3"><i class="fa-solid fa-arrow-right text-brand mt-1.5 text-xs"></i> <span>${h}</span></li>`).join('');

        // Generate image carousel
        const carouselId = `carousel-${index}`;
        let imagesHtml = project.images.map((img, i) => `
            <div class="carousel-slide ${i === 0 ? 'active' : ''}" data-carousel="${carouselId}" data-index="${i}">
                <img src="${img}" alt="${project.title}" class="w-full h-full object-contain" onerror="this.parentElement.innerHTML='<div class=flex items-center justify-center h-full><i class=\\'fa-solid fa-image text-5xl text-slate-400\\'></i><span class=ml-2 text-slate-400>Image unavailable</span></div>'">
            </div>
        `).join('');

        // Navigation dots
        let dotsHtml = project.images.map((_, i) => `
            <button class="carousel-dot w-2 h-2 rounded-full transition-all duration-300 ${i === 0 ? 'bg-brand w-6' : 'bg-slate-400 dark:bg-slate-600 hover:bg-slate-500'}" data-carousel="${carouselId}" data-index="${i}"></button>
        `).join('');

        // Use portrait aspect ratio for mobile app screenshots (Bakeshop project)
        const isMobileApp = project.title.includes("Bakeshop");
        const aspectClass = isMobileApp ? 'aspect-[3/5] max-w-xs mx-auto' : 'aspect-video';
        
        const imageCol = `
            <div class="relative group rounded-2xl overflow-hidden shadow-2xl bg-slate-900 ${!isEven ? 'lg:order-2' : ''}">
                <div id="${carouselId}" class="w-full ${aspectClass} relative flex items-center justify-center bg-slate-200 dark:bg-slate-800">
                    ${imagesHtml}
                </div>
                <!-- Navigation Arrows -->
                <button class="carousel-prev absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-all z-20 opacity-0 group-hover:opacity-100" data-carousel="${carouselId}">
                    <i class="fa-solid fa-chevron-left text-sm"></i>
                </button>
                <button class="carousel-next absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-all z-20 opacity-0 group-hover:opacity-100" data-carousel="${carouselId}">
                    <i class="fa-solid fa-chevron-right text-sm"></i>
                </button>
                <!-- Dots -->
                <div class="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
                    ${dotsHtml}
                </div>
            </div>
        `;

        const contentCol = `
            <div class="space-y-6 ${!isEven ? 'lg:order-1' : ''}">
                <div class="flex items-center gap-3 mb-2">
                    <span class="text-brand font-semibold tracking-wider text-sm uppercase">${project.type}</span>
                    <span class="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700"></span>
                    <span class="text-slate-500 dark:text-slate-400 text-sm"><i class="fa-regular fa-calendar mr-2"></i>${project.date}</span>
                </div>
                
                <h3 class="text-3xl font-heading font-bold text-slate-900 dark:text-white leading-tight">${project.title}</h3>
                <p class="text-slate-600 dark:text-slate-400 text-lg">${project.description}</p>
                
                <ul class="text-slate-600 dark:text-slate-400 space-y-3 text-sm">
                    ${highlightsList}
                </ul>

                <div class="flex flex-wrap gap-2 pt-4">
                    ${techBadges}
                </div>
                
                <div class="pt-6 flex gap-4">
                    <a href="#" class="px-6 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-lg font-semibold hover:bg-brand dark:hover:bg-brand hover:text-white transition-colors flex items-center gap-2">
                        <i class="fa-brands fa-github"></i> Repository
                    </a>
                </div>
            </div>
        `;

        projectElement.innerHTML = imageCol + contentCol;
        projectsContainer.appendChild(projectElement);
    });

    // --- Carousel Navigation with Auto-Play ---
    function goToSlide(carouselId, targetIndex) {
        const slides = document.querySelectorAll(`.carousel-slide[data-carousel="${carouselId}"]`);
        const dots = document.querySelectorAll(`.carousel-dot[data-carousel="${carouselId}"]`);
        slides.forEach(s => s.classList.remove('active'));
        slides[targetIndex].classList.add('active');
        dots.forEach((d, i) => {
            d.className = `carousel-dot w-2 h-2 rounded-full transition-all duration-300 ${i === targetIndex ? 'bg-brand w-6' : 'bg-slate-400 dark:bg-slate-600 hover:bg-slate-500'}`;
        });
        // Update data attribute for auto-play
        document.getElementById(carouselId).dataset.current = targetIndex;
    }

    function nextSlide(carouselId) {
        const slides = document.querySelectorAll(`.carousel-slide[data-carousel="${carouselId}"]`);
        const current = parseInt(document.getElementById(carouselId).dataset.current || 0);
        const next = (current + 1) % slides.length;
        goToSlide(carouselId, next);
    }

    function prevSlide(carouselId) {
        const slides = document.querySelectorAll(`.carousel-slide[data-carousel="${carouselId}"]`);
        const current = parseInt(document.getElementById(carouselId).dataset.current || 0);
        const prev = (current - 1 + slides.length) % slides.length;
        goToSlide(carouselId, prev);
    }

    // Initialize and start auto-play for all carousels
    const carouselTimers = {};
    document.querySelectorAll('[id^="carousel-"]').forEach(container => {
        container.dataset.current = 0;
        // Auto-play every 4 seconds
        const carouselId = container.id;
        carouselTimers[carouselId] = setInterval(() => nextSlide(carouselId), 4000);
    });

    // Previous button
    document.querySelectorAll('.carousel-prev').forEach(btn => {
        btn.addEventListener('click', () => {
            const carouselId = btn.dataset.carousel;
            prevSlide(carouselId);
            // Reset timer
            clearInterval(carouselTimers[carouselId]);
            carouselTimers[carouselId] = setInterval(() => nextSlide(carouselId), 4000);
        });
    });

    // Next button
    document.querySelectorAll('.carousel-next').forEach(btn => {
        btn.addEventListener('click', () => {
            const carouselId = btn.dataset.carousel;
            nextSlide(carouselId);
            // Reset timer
            clearInterval(carouselTimers[carouselId]);
            carouselTimers[carouselId] = setInterval(() => nextSlide(carouselId), 4000);
        });
    });

    // Dot navigation
    document.querySelectorAll('.carousel-dot').forEach(dot => {
        dot.addEventListener('click', () => {
            const carouselId = dot.dataset.carousel;
            const targetIndex = parseInt(dot.dataset.index);
            goToSlide(carouselId, targetIndex);
            // Reset timer
            clearInterval(carouselTimers[carouselId]);
            carouselTimers[carouselId] = setInterval(() => nextSlide(carouselId), 4000);
        });
    });

    // Pause auto-play on hover
    document.querySelectorAll('[id^="carousel-"]').forEach(container => {
        container.closest('.relative.group').addEventListener('mouseenter', () => {
            clearInterval(carouselTimers[container.id]);
        });
        container.closest('.relative.group').addEventListener('mouseleave', () => {
            carouselTimers[container.id] = setInterval(() => nextSlide(container.id), 4000);
        });
    });

    // --- 4. Navbar Scroll Effect ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.classList.add('bg-white/80', 'dark:bg-surface-dark/80', 'backdrop-blur-lg', 'shadow-sm', 'border-slate-200', 'dark:border-slate-800');
            navbar.classList.remove('py-5', 'border-transparent');
            navbar.classList.add('py-3');
        } else {
            navbar.classList.remove('bg-white/80', 'dark:bg-surface-dark/80', 'backdrop-blur-lg', 'shadow-sm', 'border-slate-200', 'dark:border-slate-800');
            navbar.classList.add('py-5', 'border-transparent');
            navbar.classList.remove('py-3');
        }
    });

    // --- 5. Typewriter Effect ---
    const words = ["Web Development.", "Game Development.", "System Architecture.", "UI/UX Design."];
    let i = 0;
    let timer;

    function typingEffect() {
        let word = words[i].split("");
        var loopTyping = function() {
            if (word.length > 0) {
                document.getElementById('typewriter').innerHTML += word.shift();
            } else {
                setTimeout(deletingEffect, 2000);
                return false;
            }
            timer = setTimeout(loopTyping, 100);
        };
        loopTyping();
    }

    function deletingEffect() {
        let word = words[i].split("");
        var loopDeleting = function() {
            if (word.length > 0) {
                word.pop();
                document.getElementById('typewriter').innerHTML = word.join("");
            } else {
                if (words.length > (i + 1)) {
                    i++;
                } else {
                    i = 0;
                }
                typingEffect();
                return false;
            }
            timer = setTimeout(loopDeleting, 50);
        };
        loopDeleting();
    }
    setTimeout(typingEffect, 1000); // Start after 1 second

    // --- Contact Form Submission (EmailJS) ---
    const contactForm = document.getElementById('contact-form');
    const formSuccess = document.getElementById('form-success');
    const submitBtn = document.getElementById('submit-btn');
    const btnText = document.getElementById('btn-text');

    // Initialize EmailJS with your Public Key
    emailjs.init('FV0_W5XoBs6UAetV4');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Disable button and show loading
            submitBtn.disabled = true;
            btnText.textContent = 'Sending...';
            submitBtn.classList.add('opacity-75', 'cursor-not-allowed');
            
            const formData = {
                from_name: contactForm.from_name.value,
                from_email: contactForm.from_email.value,
                subject: contactForm.subject.value,
                message: contactForm.message.value
            };
            
            try {
                const result = await emailjs.send(
                    'service_44qhtyf',    // Service ID
                    'template_pyxws4z',   // Template ID
                    formData
                );
                
                if (result.status === 200) {
                    // Hide form, show success
                    contactForm.classList.add('hidden');
                    formSuccess.classList.remove('hidden');
                } else {
                    throw new Error('Failed to send message');
                }
            } catch (error) {
                // Re-enable button
                submitBtn.disabled = false;
                btnText.textContent = 'Send Message';
                submitBtn.classList.remove('opacity-75', 'cursor-not-allowed');
                alert('Oops! Something went wrong. Please try again.');
            }
        });
    }

    // Initialize Vanta after page load
    initVanta();

    // --- 6. Scroll Reveal Observer ---
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.section-reveal').forEach((section) => {
        observer.observe(section);
    });

    // --- 7. Hero Staggered Load ---
    setTimeout(() => {
        document.querySelectorAll('.stagger-element').forEach((el, index) => {
            setTimeout(() => {
                el.style.transition = 'all 0.8s cubic-bezier(0.5, 0, 0, 1)';
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }, index * 200);
        });
    }, 100);
});