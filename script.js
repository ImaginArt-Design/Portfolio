// 1. Translations dictionary (FR & EN)
const translations = {
    en: {
        navHome: "Home",
        navAbout: "About",
        navSkills: "Expertise",
        navProjects: "Work",
        navContact: "Contact",
        navStatus: "Available",
        navCta: "Let's Talk",
        heroTitle: "Imagin'Art",
        heroTag: "Graphic Designer &nbsp;·&nbsp; Workshop Designer &nbsp;·&nbsp; Illustrator Extensions Developer",
        heroRole: "Graphic Designer &bull; Workshop Designer &bull; Illustrator Extensions Developer",
        heroDescStart: "I design: ",
        heroWords: [
            "timeless brand identities & logos.",
            "book covers & publishing design.",
            "complete editorial systems.",
            "automation extensions for Illustrator."
        ],
        heroBtn: "Explore My Work",
        stat1: "Years of experience",
        stat2: "Projects completed",
        stat3: "Automation tools developed",
        aboutTitle: "About & Craft",
        aboutText: "Graphic designer by trade with over 8 years of practice, my background was forged in the reality of print shops and fabrication workshops.",
        aboutText2: "Working directly on production floors changed everything: operating digital presses (Xerox...), testing substrates, and printing hundreds of formats (stationery, business cards, posters, menus, packaging), I learned how a digital design truly behaves once translated into physical matter.",
        aboutText3: "From 3D signage (panels, acrylic, PVC) to laser cutting and engraving (CO2, fiber, custom stamps), I don't just create visuals: I engineer production-ready vector files and dielines optimized for CNC milling and laser machines down to the millimeter.",
        aboutText4: "This dual background in creative design and hands-on printing realities led me to develop my own workflow automation extensions for Adobe Illustrator (Imagin'Art Suite).",
        scopeTitle: "What I Design",
        skill1: "Custom brand identity & logos",
        skill2: "Print art direction & publishing",
        skill3: "Packaging & custom dielines",
        skill4: "Illuminated signs & 3D relief lettering",
        skill5: "Technical vector paths for laser & CNC",
        skill6: "Modern Arabic calligraphy (Kelk)",
        skill7: "Adobe Illustrator extensions & scripting",
        skill8: "Acrylic, PVC & technical parts",
        storyText: "<strong>Between a beautiful mockup on screen and a tangible finished piece, lies the precision of the vector path.</strong> At Imagin'Art, every project is conceived with deep respect for physical matter: ink behavior, material thickness, guillotine trim, or CNC router bit radius. This dual culture of design elegance and manufacturing rigor ensures projects that are visually striking, durable, and precise to the millimeter.",
        skillsTitle: "Software & Tools",
        aiMention: "Workflows accelerated by custom vector engineering tools.",
        projectsTitle: "Projects & Work",
        filterAll: "All (4)",
        filterDesign: "Design & Signage (2)",
        filterTools: "Tools & Software (2)",
        projectsPlaceholder: "Gallery in progress",
        projectsPlaceholderSub: "Flagship projects — print, fabrication, identities & tools — coming soon.",
        contactTitle: "Let's Talk About Your Project",
        contactNamePlaceholder: "Your Name",
        contactMessagePlaceholder: "Describe your project or production needs...",
        contactBtn: "Send via WhatsApp",
        googleReviewTitle: "Certified Google Reviews (5.0 ★)",
        googleReviewText: "Have a project in mind or already collaborated with me? Check out client reviews or share your experience.",
        googleReviewBtn: "Leave a Google Review",
        footerGoogleReview: "Certified Google Reviews (5.0 ★)",
        footerText: "© 2026 Imagin'Art — All rights reserved. Developed by Laabidi Abdelghani."
    },
    fr: {
        navHome: "Accueil",
        navAbout: "À Propos",
        navSkills: "Expertise",
        navProjects: "Réalisations",
        navContact: "Contact",
        navStatus: "Disponible",
        navCta: "Me contacter",
        heroTitle: "Imagin'Art",
        heroTag: "Graphiste &nbsp;·&nbsp; Concepteur d'Atelier &nbsp;·&nbsp; Développeur d'Extensions Illustrator",
        heroRole: "Graphiste &bull; Concepteur d'Atelier &bull; Développeur d'Extensions Illustrator",
        heroDescStart: "Je conçois&nbsp;: ",
        heroWords: [
            "des identités visuelles durables.",
            "des systèmes de marque complets.",
            "des couvertures de livres soignées.",
            "des extensions pour Adobe Illustrator."
        ],
        heroBtn: "Explorer mes réalisations",
        stat1: "Années d'expérience",
        stat2: "Projets réalisés",
        stat3: "Outils d'automatisation développés",
        aboutTitle: "À Propos & Savoir-Faire",
        aboutText: "Graphiste de formation avec plus de 8 ans d’expérience, mon parcours s’est enrichi ces dernières années au cœur même d'imprimeries et d'ateliers de fabrication.",
        aboutText2: "Ce passage sur le terrain a tout changé&nbsp;: en exploitant des presses numériques (Xerox...), en jaugeant les supports et en tirant des centaines d'éditions (papeterie, cartes de visite, affiches, menus, packaging), j’ai appris comment un fichier réagit concrètement une fois sorti de l'écran.",
        aboutText3: "De la signalétique 3D (panneaux, plexiglas, forex) à la découpe et gravure laser (CO2, fibre, fabrication de cachets), je ne conçois pas de simples visuels abstraits&nbsp;: je prépare et optimise des tracés techniques rigoureux, prêts pour la découpe et l'usinage au millimètre près.",
        aboutText4: "C'est cette double culture entre exigence graphique et contraintes de production qui m'a conduit à concevoir et développer mes propres extensions d'automatisation sur Adobe Illustrator (Imagin'Art Suite).",
        scopeTitle: "Ce que je conçois",
        skill1: "Identité visuelle & logotypes sur mesure",
        skill2: "Direction artistique print & édition",
        skill3: "Packaging & gabarits techniques de découpe",
        skill4: "Enseignes lumineuses & lettrages 3D",
        skill5: "Tracés techniques pour découpe laser & CNC",
        skill6: "Calligraphie arabe moderne (Kelk)",
        skill7: "Extensions & scripts pour Adobe Illustrator",
        skill8: "Plexiglas, forex & pièces techniques",
        storyText: "<strong>Entre une belle image à l'écran et un produit réel sorti d'atelier, il y a la rigueur du tracé.</strong> Chez Imagin'Art, chaque projet est pensé dès la première esquisse avec la conscience de la matière&nbsp;: le comportement de l'encre, l'épaisseur du matériau, le passage du massicot ou la fraise de la machine. Cette double culture du design et de la fabrication garantit des réalisations esthétiques, durables et fidèles au millimètre.",
        skillsTitle: "Logiciels & Outils",
        aiMention: "Flux de travail accéléré par mes propres outils d'ingénierie vectorielle.",
        projectsTitle: "Réalisations & Projets",
        filterAll: "Tous (4)",
        filterDesign: "Design & Signalétique (2)",
        filterTools: "Outils & Logiciels (2)",
        projectsPlaceholder: "Galerie en cours de constitution",
        projectsPlaceholderSub: "Les réalisations phares — print, fabrication, identités & outils — arrivent bientôt.",
        contactTitle: "Discutons de votre projet",
        contactNamePlaceholder: "Votre Nom",
        contactMessagePlaceholder: "Décrivez votre projet, vos besoins en design ou en fabrication...",
        contactBtn: "Envoyer via WhatsApp",
        googleReviewTitle: "Avis Clients Google Certifiés (5.0 ★)",
        googleReviewText: "Vous avez un projet en tête ou nous avons déjà collaboré&nbsp;? Découvrez les retours d'expérience ou laissez votre avis.",
        googleReviewBtn: "Laisser un avis sur Google",
        footerGoogleReview: "Avis Clients Google (5.0 ★)",
        footerText: "© 2026 Imagin'Art — Tous droits réservés. Développé par Laabidi Abdelghani."
    }
};

// 2. Logiciels
const softwares = [
    { name: "Illustrator", icon: "img/softwares/illustrator.svg", alt: "Adobe Illustrator" },
    { name: "Photoshop", icon: "img/softwares/photoshop.svg", alt: "Adobe Photoshop" },
    { name: "InDesign", icon: "img/softwares/indesign.svg", alt: "Adobe InDesign" },
    { name: "CorelDraw", icon: "img/softwares/coreldraw.svg", alt: "CorelDRAW" },
    { name: "Affinity Designer", icon: "img/softwares/affinity.svg", alt: "Affinity Designer" },
    { name: "Inkscape", icon: "img/softwares/inkscape.svg", alt: "Inkscape" },
    { name: "Kelk", icon: "img/softwares/kelk.webp", alt: "Kelk Calligraphie", subtitle: { fr: "Calligraphie", en: "Calligraphy" } },
    { name: "Dev & Scripting", icon: "img/softwares/javascript.svg", alt: "Dev & Scripting", subtitle: { fr: "JS / CEP / JSX", en: "JS / CEP / JSX" } }
];

// 3. Projects
const projects = [
    {
        id: "suite",
        categoryKey: "tools",
        title: {
            fr: "Imagin'Art Suite V4.0",
            en: "Imagin'Art Suite V4.0"
        },
        category: {
            fr: "Extension Illustrator — Automatisation & Prépresse",
            en: "Illustrator Extension — Automation & Prepress"
        },
        badge: {
            fr: "Outil Pro",
            en: "Pro Tool"
        },
        btnText: {
            fr: "Visiter le site &rarr;",
            en: "Visit website &rarr;"
        },
        image: "img/logo_2.0.svg",
        isLogo: true,
        link: "https://suite.imaginart-design.com/"
    },
    {
        id: "wlidi",
        categoryKey: "tools",
        title: {
            fr: "Wlidi (وليدي) V1.0",
            en: "Wlidi (وليدي) V1.0"
        },
        category: {
            fr: "Application Desktop — Saisie Vocale Notes Massar",
            en: "Desktop App — Voice Input Massar Grades"
        },
        badge: {
            fr: "Application Gratuite",
            en: "Free Application"
        },
        btnText: {
            fr: "Visiter le site &rarr;",
            en: "Visit website &rarr;"
        },
        image: "img/wlidi_header_logo.webp",
        isLogo: true,
        link: "https://wlidi.imaginart-design.com/"
    },
    {
        id: "univers",
        categoryKey: "design",
        title: {
            fr: "Blanchisserie Univers",
            en: "Univers Laundry",
            ar: "مصبنة يونيفرس (Univers)"
        },
        category: {
            fr: "Refonte Signalétique & Habillage Visuel (Réalisation Maxwell Design)",
            en: "Signage & Visual Identity Redesign (Maxwell Design Project)",
            ar: "تجديد اللوحات الإشهارية والهوية البصرية (إنجاز Maxwell Design)"
        },
        badge: {
            fr: "11 Vues",
            en: "11 Views",
            ar: "11 صورة"
        },
        btnText: {
            fr: "Explorer la galerie &rarr;",
            en: "Explore gallery &rarr;",
            ar: "استكشف المعرض &rarr;"
        },
        image: "img/projects/projects_univers/cover.webp",
        isLogo: false,
        gallery: [
            "img/projects/projects_univers/vue (1).webp",
            "img/projects/projects_univers/vue (2).webp",
            "img/projects/projects_univers/vue (3).webp",
            "img/projects/projects_univers/vue (4).webp",
            "img/projects/projects_univers/vue (5).webp",
            "img/projects/projects_univers/vue (6).webp",
            "img/projects/projects_univers/vue (7).webp",
            "img/projects/projects_univers/vue (8).webp",
            "img/projects/projects_univers/vue (9).webp",
            "img/projects/projects_univers/vue (10).webp",
            "img/projects/projects_univers/vue (11).webp"
        ]
    },
    {
        id: "logofolio",
        categoryKey: "design",
        title: {
            fr: "Logofolio — Sélection de Logos",
            en: "Logofolio — Curated Logo Collection",
            ar: "لوغوفوليو — باقة مختارة من الشعارات"
        },
        category: {
            fr: "Création de Logos & Identités Visuelles",
            en: "Logo Design & Visual Identity",
            ar: "تصميم الشعارات والهويات البصرية"
        },
        badge: {
            fr: "13 Logos",
            en: "13 Logos",
            ar: "13 شعاراً"
        },
        btnText: {
            fr: "Explorer la galerie &rarr;",
            en: "Explore gallery &rarr;",
            ar: "استكشف المعرض &rarr;"
        },
        image: "img/projects/LogoFolio/cover.webp",
        isLogo: false,
        gallery: [
            "img/projects/LogoFolio/1 (1).webp",
            "img/projects/LogoFolio/1 (2).webp",
            "img/projects/LogoFolio/1 (3).webp",
            "img/projects/LogoFolio/1 (4).webp",
            "img/projects/LogoFolio/1 (5).webp",
            "img/projects/LogoFolio/1 (6).webp",
            "img/projects/LogoFolio/1 (7).webp",
            "img/projects/LogoFolio/1 (8).webp",
            "img/projects/LogoFolio/1 (9).webp",
            "img/projects/LogoFolio/1 (10).webp",
            "img/projects/LogoFolio/1 (11).webp",
            "img/projects/LogoFolio/1 (12).webp",
            "img/projects/LogoFolio/1 (13).webp"
        ]
    }
];

// 4. Document Ready
document.addEventListener('DOMContentLoaded', () => {

    const htmlLang = document.documentElement;
    const langButtons = document.querySelectorAll('.lang-switcher button');
    const skillsGrid = document.getElementById('skills-grid');
    const projectsFilters = document.getElementById('project-filters');
    const projectsGrid = document.getElementById('projects-grid');
    const navbar = document.getElementById('navbar');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    // Lightbox DOM Elements
    const lightboxModal = document.getElementById('project-lightbox');
    const lightboxBackdrop = document.querySelector('.lightbox-backdrop');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxCategory = document.getElementById('lightbox-category');
    const lightboxCounter = document.getElementById('lightbox-counter');
    const lightboxThumbs = document.getElementById('lightbox-thumbs');

    let currentLang = 'fr';
    let currentProjectFilter = 'all';
    let activeProject = null;
    let currentSlideIndex = 0;
    let lastFocusedEl = null;

    function setLanguage(lang) {
        currentLang = lang;
        htmlLang.setAttribute('lang', lang);
        htmlLang.setAttribute('dir', 'ltr');

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key] !== undefined) {
                el.innerHTML = translations[lang][key];
            }
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (translations[lang] && translations[lang][key]) {
                el.setAttribute('placeholder', translations[lang][key]);
            }
        });

        langButtons.forEach(btn => btn.classList.remove('active'));
        const activeBtn = document.querySelector(`.lang-switcher button[data-lang="${lang}"]`);
        if (activeBtn) activeBtn.classList.add('active');

        // Re-render skills on lang change
        renderSkills(lang);

        // Restart slide-up on lang change
        slideIndex = 0;
        startSlideUp(lang);

        // Re-render filters & projects on lang change
        renderProjectFilters(lang);
        renderProjects(lang);
    }

    langButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            setLanguage(e.target.getAttribute('data-lang'));
        });
    });

    // Populate Skills Grid
    function renderSkills(lang) {
        if (!skillsGrid) return;
        skillsGrid.innerHTML = '';
        softwares.forEach(skill => {
            const item = document.createElement('div');
            item.className = 'skill-item glass-card';
            const subHtml = skill.subtitle ? `<span class="skill-sub">${skill.subtitle[lang] || skill.subtitle.fr}</span>` : '';
            item.innerHTML = `
                <div class="skill-icon">
                    <img src="${skill.icon}" alt="${skill.alt || skill.name}" class="software-logo" loading="lazy">
                </div>
                <div class="skill-name">
                    <span>${skill.name}</span>
                    ${subHtml}
                </div>
            `;
            skillsGrid.appendChild(item);
        });
    }

    // Project Filters (View Transitions API + progressive fallback)
    function renderProjectFilters(lang) {
        if (!projectsFilters) return;
        const t = translations[lang] || translations.fr;
        const filterDefs = [
            { id: 'all', label: t.filterAll },
            { id: 'design', label: t.filterDesign },
            { id: 'tools', label: t.filterTools }
        ];
        projectsFilters.innerHTML = '';
        filterDefs.forEach(f => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `project-filter-btn ${currentProjectFilter === f.id ? 'active' : ''}`;
            btn.setAttribute('role', 'tab');
            btn.setAttribute('aria-selected', currentProjectFilter === f.id ? 'true' : 'false');
            btn.textContent = f.label;
            btn.addEventListener('click', () => {
                if (currentProjectFilter === f.id) return;
                currentProjectFilter = f.id;
                const applyUpdate = () => {
                    renderProjectFilters(currentLang);
                    renderProjects(currentLang);
                };
                if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                    document.startViewTransition(applyUpdate);
                } else {
                    applyUpdate();
                }
            });
            projectsFilters.appendChild(btn);
        });
    }

    // Populate Projects Grid
    function renderProjects(lang) {
        if (!projectsGrid) return;
        projectsGrid.innerHTML = '';
        const visibleProjects = currentProjectFilter === 'all'
            ? projects
            : projects.filter(p => p.categoryKey === currentProjectFilter);

        if (visibleProjects.length === 0) {
            renderProjectsPlaceholder(lang);
        } else {
            visibleProjects.forEach((project) => {
                const item = document.createElement('div');
                item.className = 'project-card glass-card';
                item.style.viewTransitionName = `proj-${project.id}`;
                item.setAttribute('tabindex', '0');
                item.setAttribute('role', 'button');

                const titleText = typeof project.title === 'object' ? (project.title[lang] || project.title.fr) : project.title;
                item.setAttribute('aria-label', titleText);
                const catText = typeof project.category === 'object' ? (project.category[lang] || project.category.fr) : project.category;
                const badgeText = project.badge ? (typeof project.badge === 'object' ? (project.badge[lang] || project.badge.fr) : project.badge) : '';
                const btnText = project.btnText ? (typeof project.btnText === 'object' ? (project.btnText[lang] || project.btnText.fr) : project.btnText) : (project.link ? 'Voir la page &rarr;' : 'Explorer &rarr;');

                item.innerHTML = `
                    <div class="project-card-thumb">
                        ${badgeText ? `
                            <div class="project-badge">
                                <span class="project-badge-dot"></span>
                                <span>${badgeText}</span>
                            </div>
                        ` : ''}
                        <img src="${project.image}" alt="${titleText}" class="${project.isLogo ? 'img-contain' : ''}" loading="lazy" decoding="async">
                    </div>
                    <div class="project-card-body">
                        <div>
                            <h3 class="project-title">${titleText}</h3>
                            <span class="project-category">${catText}</span>
                        </div>
                        <div class="project-action-btn">
                            <span>${btnText}</span>
                        </div>
                    </div>
                `;

                const triggerProject = (e) => {
                    e.preventDefault();
                    if (project.link) {
                        window.open(project.link, '_blank', 'noopener,noreferrer');
                    } else if (project.gallery && project.gallery.length > 0) {
                        openLightbox(project);
                    }
                };
                item.addEventListener('click', triggerProject);
                item.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        triggerProject(e);
                    }
                });

                projectsGrid.appendChild(item);
            });
        }
    }

    // ═══ Lightbox Carousel Engine ═══
    function openLightbox(project) {
        if (!lightboxModal || !project || !project.gallery || !project.gallery.length) return;
        lastFocusedEl = document.activeElement;
        activeProject = project;
        currentSlideIndex = 0;

        const titleText = typeof project.title === 'object' ? (project.title[currentLang] || project.title.fr) : project.title;
        const catText = typeof project.category === 'object' ? (project.category[currentLang] || project.category.fr) : project.category;

        if (lightboxTitle) lightboxTitle.textContent = titleText;
        if (lightboxCategory) lightboxCategory.textContent = catText;

        // Render thumbs
        if (lightboxThumbs) {
            lightboxThumbs.innerHTML = '';
            project.gallery.forEach((src, idx) => {
                const thumb = document.createElement('button');
                thumb.type = 'button';
                thumb.className = `lightbox-thumb ${idx === 0 ? 'active' : ''}`;
                thumb.setAttribute('aria-label', `Vue ${idx + 1}`);
                thumb.innerHTML = `<img src="${src}" alt="Vue ${idx + 1}" loading="lazy" decoding="async">`;
                thumb.addEventListener('click', () => {
                    goToSlide(idx);
                });
                lightboxThumbs.appendChild(thumb);
            });
        }

        updateSlide();
        lightboxModal.classList.add('active');
        lightboxModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        if (lightboxClose) setTimeout(() => lightboxClose.focus(), 50);
    }

    function closeLightboxModal() {
        if (!lightboxModal) return;
        lightboxModal.classList.remove('active');
        lightboxModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        activeProject = null;
        if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
            lastFocusedEl.focus();
            lastFocusedEl = null;
        }
    }

    function updateSlide() {
        if (!activeProject || !activeProject.gallery) return;
        const total = activeProject.gallery.length;
        const currentSrc = activeProject.gallery[currentSlideIndex];

        if (lightboxImg) {
            lightboxImg.style.opacity = '0.3';
            setTimeout(() => {
                lightboxImg.src = currentSrc;
                lightboxImg.style.opacity = '1';
            }, 100);
        }

        if (lightboxCounter) {
            lightboxCounter.textContent = `${currentSlideIndex + 1} / ${total}`;
        }

        // Update active thumb
        if (lightboxThumbs) {
            const allThumbs = lightboxThumbs.querySelectorAll('.lightbox-thumb');
            allThumbs.forEach((th, idx) => {
                th.classList.toggle('active', idx === currentSlideIndex);
                if (idx === currentSlideIndex) {
                    th.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
                }
            });
        }
    }

    function goToSlide(idx) {
        if (!activeProject || !activeProject.gallery) return;
        currentSlideIndex = idx;
        updateSlide();
    }

    function nextSlide() {
        if (!activeProject || !activeProject.gallery) return;
        currentSlideIndex = (currentSlideIndex + 1) % activeProject.gallery.length;
        updateSlide();
    }

    function prevSlide() {
        if (!activeProject || !activeProject.gallery) return;
        currentSlideIndex = (currentSlideIndex - 1 + activeProject.gallery.length) % activeProject.gallery.length;
        updateSlide();
    }

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightboxModal);
    if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightboxModal);
    if (lightboxNext) lightboxNext.addEventListener('click', nextSlide);
    if (lightboxPrev) lightboxPrev.addEventListener('click', prevSlide);

    // Keyboard support
    document.addEventListener('keydown', (e) => {
        if (!lightboxModal || !lightboxModal.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightboxModal();
        if (e.key === 'ArrowRight') nextSlide();
        if (e.key === 'ArrowLeft') prevSlide();
    });

    // Touch Swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;

    if (lightboxModal) {
        lightboxModal.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        lightboxModal.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });
    }

    function handleSwipe() {
        const threshold = 45;
        if (touchEndX < touchStartX - threshold) {
            nextSlide();
        } else if (touchEndX > touchStartX + threshold) {
            prevSlide();
        }
    }

    function renderProjectsPlaceholder(lang) {
        const t = translations[lang] || translations.fr;
        const ph = document.createElement('div');
        ph.className = 'projects-placeholder';
        ph.innerHTML = `
            <div class="projects-placeholder-inner">
                <svg class="placeholder-icon" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="4" y="14" width="24" height="18" rx="3" stroke="currentColor" stroke-width="1.5"/>
                    <rect x="36" y="14" width="24" height="18" rx="3" stroke="currentColor" stroke-width="1.5"/>
                    <rect x="4" y="38" width="24" height="12" rx="3" stroke="currentColor" stroke-width="1.5"/>
                    <rect x="36" y="38" width="24" height="12" rx="3" stroke="currentColor" stroke-width="1.5"/>
                    <line x1="14" y1="20" x2="18" y2="20" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                    <line x1="46" y1="20" x2="50" y2="20" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                    <line x1="14" y1="24" x2="22" y2="24" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                    <line x1="46" y1="24" x2="54" y2="24" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                </svg>
                <h3 class="placeholder-title">${t.projectsPlaceholder}</h3>
                <p class="placeholder-sub">${t.projectsPlaceholderSub}</p>
            </div>
        `;
        projectsGrid.appendChild(ph);
    }

    // ═══ Slide-Up Words (CSS + JS orchestration) ═══
    const slideWordEl = document.getElementById('slideWord');
    let slideIndex = 0;
    let slideTimeout = null;

    function startSlideUp(lang) {
        if (slideTimeout) clearTimeout(slideTimeout);
        if (!slideWordEl) return;

        const words = (translations[lang] && translations[lang].heroWords) || [];
        if (!words.length) return;

        function showNextWord() {
            const word = words[slideIndex % words.length];
            slideWordEl.classList.remove('slide-enter', 'slide-exit');

            // Force reflow to restart animation
            void slideWordEl.offsetWidth;

            slideWordEl.textContent = word;
            slideWordEl.classList.add('slide-enter');

            // After display time, trigger exit
            slideTimeout = setTimeout(() => {
                slideWordEl.classList.remove('slide-enter');
                slideWordEl.classList.add('slide-exit');

                // After exit animation, load next word
                slideTimeout = setTimeout(() => {
                    slideIndex++;
                    showNextWord();
                }, 400);
            }, 2800);
        }

        showNextWord();
    }

    // Navbar scroll (Smart Hide on Scroll Down / Show on Scroll Up)
    let lastScrollY = window.scrollY;
    const scrollThreshold = 10;

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        // Effet de fond au scroll
        navbar.classList.toggle('scrolled', currentScrollY > 40);

        // Si le menu mobile est ouvert, ne pas masquer
        if (navLinks && navLinks.classList.contains('active')) {
            navbar.classList.remove('nav-hidden');
            return;
        }

        // Tout en haut de page : toujours visible
        if (currentScrollY <= 80) {
            navbar.classList.remove('nav-hidden');
        } else if (currentScrollY > lastScrollY + scrollThreshold) {
            // L'utilisateur descend pour lire : on masque la capsule pour dégager 100% de l'écran
            navbar.classList.add('nav-hidden');
        } else if (currentScrollY < lastScrollY - scrollThreshold) {
            // L'utilisateur remonte ou veut naviguer : réapparition fluide instantanée
            navbar.classList.remove('nav-hidden');
        }

        lastScrollY = currentScrollY;
    }, { passive: true });

    // Mobile menu
    if (hamburger && navLinks) {
        const closeMobileNav = () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
            navbar.classList.remove('nav-hidden');
        };
        hamburger.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('active');
            hamburger.classList.toggle('active', isOpen);
            hamburger.setAttribute('aria-expanded', String(isOpen));
        });
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', closeMobileNav);
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navLinks.classList.contains('active')) {
                closeMobileNav();
                hamburger.focus();
            }
        });
    }

    // Scroll reveal (désactivé si prefers-reduced-motion)
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealElements = document.querySelectorAll('.glass-card, .section-title');
    if (!reduceMotion && 'IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        revealElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(40px)';
            revealObserver.observe(el);
        });
    }

    // Form — WhatsApp
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const message = document.getElementById('message').value;
            const phoneNumber = '212663280311';
            const whatsappMessage = `*Message de ${name} via Imagin'Art Portfolio :*\n\n${message}`;
            const encodedMessage = encodeURIComponent(whatsappMessage);
            window.open(`https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodedMessage}`, '_blank');

            const btn = form.querySelector('.submit-btn');
            const originalText = btn.innerText;
            btn.innerText = 'Envoyé';
            btn.style.backgroundColor = 'var(--beige)';
            btn.style.color = 'var(--dark)';
            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.backgroundColor = '';
                btn.style.color = '';
                form.reset();
            }, 3000);
        });
    }

    // Back to top
    const backToTop = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
        if (backToTop) backToTop.classList.toggle('visible', window.scrollY > 500);
    });
    if (backToTop) {
        backToTop.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Mouse glow (uniquement sur appareils avec curseur, O(1) sur la carte survolée)
    if (window.matchMedia('(hover: hover)').matches && !reduceMotion) {
        document.addEventListener('mousemove', e => {
            const card = e.target.closest('.glass-card');
            if (!card) return;
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
            card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
        }, { passive: true });
    }



    // Init
    setLanguage('fr');
});
