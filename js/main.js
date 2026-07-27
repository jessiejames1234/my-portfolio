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
    }

    if (themeToggleBtn) themeToggleBtn.addEventListener('click', toggleTheme);
    if (themeToggleMobile) themeToggleMobile.addEventListener('click', toggleTheme);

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
    const offsetToCss = (steps) => {
        if (steps === 0) return '0px';
        const distance = Math.abs(steps);
        const sign = steps < 0 ? '-' : '';
        return `calc(${sign}${distance * 100}% ${steps < 0 ? '-' : '+'} ${distance * 0.75}rem)`;
    };

    const directionVectors = {
        U: [0, -1], D: [0, 1], L: [-1, 0], R: [1, 0]
    };
    const desktopPuzzles = [
        ['DLD', 'UUU', 'UUL', 'UUR', 'UDL', 'ULU'],
        ['UDD', 'ULD', 'UDR', 'ULL', 'URU', 'DUL'],
        ['URD', 'DUU', 'URR'],
        ['DUR', 'DDD', 'DDL', 'DLU', 'DDR', 'DLL'],
        ['DRU', 'DRD', 'DRR']
    ];
    const mobilePuzzles = [
        ['DLD', 'UUU', 'UUR', 'UUL', 'UDD', 'ULU'],
        ['UDL', 'ULD', 'UDR', 'ULL', 'URU', 'URD'],
        ['URR', 'DUU', 'DUR'],
        ['DUL', 'DDD', 'DDR', 'DDL', 'DLU', 'DLL'],
        ['DRU', 'DRD', 'DRR']
    ];
    const desktopSchedules = [
        [[1,2,3],[1,2,3],[1,2,3],[1,2,3],[1,2,4],[2,3,5]],
        [[1,2,3],[1,3,4],[1,2,3],[1,2,3],[1,2,4],[1,2,3]],
        [[1,2,3],[1,2,4],[1,2,3]],
        [[1,2,3],[1,2,3],[1,2,3],[1,2,4],[1,2,3],[1,2,3]],
        [[1,2,3],[2,3,4],[1,2,3]]
    ];
    const mobileSchedules = [
        [[1,2,3],[1,2,3],[1,2,4],[1,2,4],[1,2,3],[2,3,4]],
        [[1,2,3],[1,3,4],[1,2,3],[1,2,4],[1,2,3],[1,2,3]],
        [[1,2,3],[1,2,3],[1,2,3]],
        [[1,2,3],[1,2,4],[1,2,3],[1,2,3],[1,2,3],[1,2,3]],
        [[1,2,3],[1,2,3],[1,3,4]]
    ];

    const getFramesFromMoves = (moves) => {
        const vectors = [...moves].map(move => directionVectors[move]);
        const start = vectors.reduce((position, [x, y]) => [position[0] - x, position[1] - y], [0, 0]);
        const offsets = [start];
        vectors.forEach(([x, y]) => {
            const previous = offsets[offsets.length - 1];
            offsets.push([previous[0] + x, previous[1] + y]);
        });
        return offsets.map(([x, y]) => [offsetToCss(x), offsetToCss(y)]);
    };

    const getScheduledTimeline = (frames, moveTicks) => {
        return Array.from({ length: 6 }, (_, tick) => {
            const completedMoves = moveTicks.filter(moveTick => moveTick <= tick).length;
            return frames[completedMoves];
        });
    };

    skillsData.forEach((group, groupIndex) => {
        const category = document.createElement('section');
        category.className = 'skill-category section-reveal';

        const toolsHtml = group.tools.map((tool, toolIndex) => {
            const desktopFrames = getFramesFromMoves(desktopPuzzles[groupIndex][toolIndex]);
            const mobileFrames = getFramesFromMoves(mobilePuzzles[groupIndex][toolIndex]);
            const desktopTimeline = getScheduledTimeline(desktopFrames, desktopSchedules[groupIndex][toolIndex]);
            const mobileTimeline = getScheduledTimeline(mobileFrames, mobileSchedules[groupIndex][toolIndex]);
            const iconHtml = tool.icon
                ? `<i class="${tool.icon} ${tool.tone ? `tool-tone-${tool.tone}` : ''}" aria-hidden="true"></i>`
                : `<span class="tool-letter tool-tone-${tool.tone}">${tool.fallback}</span>`;
            const desktopStyle = desktopTimeline.map((frame, frameIndex) => `--d${frameIndex}x:${frame[0]};--d${frameIndex}y:${frame[1]}`).join(';');
            const mobileStyle = mobileTimeline.map((frame, frameIndex) => `--m${frameIndex}x:${frame[0]};--m${frameIndex}y:${frame[1]}`).join(';');
            const animationDelay = '--puzzle-delay:250ms';

            return `<article class="skill-tile" style="${desktopStyle};${mobileStyle};${animationDelay}" tabindex="0" aria-label="${tool.name} skill">
                <span class="skill-tile-icon">${iconHtml}</span>
                <span class="skill-tile-name">${tool.name}</span>
            </article>`;
        }).join('');

        category.innerHTML = `
            <header class="skill-category-header">
                <span class="skill-category-symbol"><i class="fa-solid ${group.icon}" aria-hidden="true"></i></span>
                <div><span>Category ${String(groupIndex + 1).padStart(2, '0')}</span><h3>${group.category}</h3></div>
            </header>
            <div class="skill-tool-grid">${toolsHtml}</div>
        `;
        skillsContainer.appendChild(category);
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
    const scrollProgressBar = document.getElementById('scroll-progress-bar');
    let scrollFrameRequested = false;

    function updateScrollProgress() {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollableHeight > 0
            ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight))
            : 0;

        if (scrollProgressBar) {
            scrollProgressBar.style.transform = `scaleX(${progress})`;
        }
        scrollFrameRequested = false;
    }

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

        if (!scrollFrameRequested) {
            scrollFrameRequested = true;
            requestAnimationFrame(updateScrollProgress);
        }
    });
    window.addEventListener('resize', updateScrollProgress, { passive: true });
    updateScrollProgress();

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

    // --- Profile 3D Mouse Tilt (keeps the existing floating animation) ---
    const supportsProfileTilt = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (supportsProfileTilt) {
        document.querySelectorAll('[data-profile-tilt]').forEach(profile => {
            const frame = profile.querySelector('[data-profile-tilt-target]');
            if (!frame) return;

            const updateTilt = (event) => {
                const rect = profile.getBoundingClientRect();
                const mouseX = (event.clientX - rect.left) / rect.width - 0.5;
                const mouseY = (event.clientY - rect.top) / rect.height - 0.5;

                frame.style.transform = `perspective(900px) rotateX(${-mouseY * 10}deg) rotateY(${mouseX * 12}deg) scale3d(1.02, 1.02, 1.02)`;
            };

            const resetTilt = () => {
                frame.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
            };

            profile.addEventListener('pointerdown', updateTilt, { passive: true });
            profile.addEventListener('pointermove', updateTilt, { passive: true });
            profile.addEventListener('pointerleave', resetTilt);
            profile.addEventListener('pointerup', resetTilt);
            profile.addEventListener('pointercancel', resetTilt);
        });
    }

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
