// Add this right at the start of your main.js file
VANTA.NET({
  el: "body", // This applies the effect to your whole body background
  mouseControls: true,
  touchControls: true,
  gyroControls: false,
  minHeight: 200.00,
  minWidth: 200.00,
  scale: 1.00,
  scaleMobile: 1.00,
  color: 0x059669, // This matches your 'brand' green color
  backgroundColor: 0x0f172a // This matches your 'dark' background
})




document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Theme Toggle Logic (Dark/Light Mode) ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const htmlElement = document.documentElement;

    // Update Icon based on current theme
    function updateIcon() {
        if (htmlElement.classList.contains('dark')) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
            themeIcon.classList.add('text-amber-400');
        } else {
            themeIcon.classList.remove('fa-sun', 'text-amber-400');
            themeIcon.classList.add('fa-moon');
        }
    }
    
    updateIcon(); // Run on load

    themeToggleBtn.addEventListener('click', () => {
        htmlElement.classList.toggle('dark');
        
        if (htmlElement.classList.contains('dark')) {
            localStorage.theme = 'dark';
        } else {
            localStorage.theme = 'light';
        }
        updateIcon();
    });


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

        const imageCol = `
            <div class="relative group rounded-2xl overflow-hidden shadow-2xl ${!isEven ? 'lg:order-2' : ''}">
                <div class="absolute inset-0 bg-brand/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                <div class="w-full aspect-video bg-slate-800 flex items-center justify-center text-slate-600">
                     <i class="fa-solid fa-image text-5xl"></i>
                     <img src="${project.image}" alt="${project.title}" class="absolute inset-0 w-full h-full object-cover z-0 opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" onerror="this.style.display='none'">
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