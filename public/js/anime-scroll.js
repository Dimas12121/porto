// Anime.js Scroll Animations
document.addEventListener('DOMContentLoaded', () => {
    
    // ===== SCROLL PROGRESS TRACKER =====
    let scrollProgress = 0;
    let ticking = false;

    function updateScrollProgress() {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight - windowHeight;
        scrollProgress = window.scrollY / documentHeight;
    }

    function requestTick() {
        if (!ticking) {
            window.requestAnimationFrame(updateAnimations);
            ticking = true;
        }
    }

    // ===== HERO SECTION ZOOM ANIMATION =====
    const heroBg = document.querySelector('.hero-bg');
    const heroVideo = document.querySelector('.hero-video');
    const heroTitle = document.querySelector('.hero-title');
    const heroFooter = document.querySelector('.hero-footer');
    const heroShapes = document.querySelector('.hero-shapes');
    const lightOverlay = document.querySelector('.light-overlay');
    const heroSection = document.querySelector('.hero');

    function updateAnimations() {
        ticking = false;
        
        if (!heroSection) return;
        
        const heroRect = heroSection.getBoundingClientRect();
        const heroProgress = Math.max(0, Math.min(1, 1 - (heroRect.bottom / window.innerHeight)));
        
        // Easing function untuk smooth transitions
        const easeOutQuad = (t) => t * (2 - t);
        const easeInOutCubic = (t) => t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
        
        const smoothProgress = easeInOutCubic(heroProgress);
        
        // Hero video zoom effect - sangat smooth
        if (heroVideo && heroProgress > 0) {
            const scale = 1 + (smoothProgress * 0.8); // 1 to 1.8 (lebih kecil)
            const brightness = 1 + (smoothProgress * 1.5); // 1 to 2.5 (lebih kecil)
            const blur = smoothProgress * 15; // 0 to 15px (lebih kecil)
            
            heroVideo.style.transform = `translate(-50%, -50%) scale(${scale})`;
            heroVideo.style.filter = `brightness(${brightness}) blur(${blur}px)`;
            heroVideo.style.transition = 'transform 0.1s ease-out, filter 0.1s ease-out';
        }
        
        // Light overlay fade in - sangat smooth
        if (lightOverlay && heroProgress > 0) {
            const lightOpacity = Math.min(0.6, smoothProgress * 0.8); // Max 0.6
            const lightScale = 1 - (smoothProgress * 0.5); // 1 to 0.5
            
            lightOverlay.style.opacity = lightOpacity;
            lightOverlay.style.transform = `translate(-50%, -50%) scale(${lightScale})`;
            lightOverlay.style.transition = 'opacity 0.2s ease-out, transform 0.2s ease-out';
        }
        
        // Hero title fade out - sangat smooth
        if (heroTitle && heroProgress > 0) {
            const titleOpacity = 1 - (smoothProgress * 1.5);
            const titleY = -(smoothProgress * 60);
            const titleScale = 1 + (smoothProgress * 0.1);
            
            heroTitle.style.opacity = Math.max(0, titleOpacity);
            heroTitle.style.transform = `translateY(${titleY}px) scale(${titleScale})`;
            heroTitle.style.transition = 'opacity 0.15s ease-out, transform 0.15s ease-out';
        }
        
        // Hero footer fade out - sangat smooth
        if (heroFooter && heroProgress > 0) {
            const footerOpacity = 1 - (smoothProgress * 1.5);
            const footerY = smoothProgress * 50;
            
            heroFooter.style.opacity = Math.max(0, footerOpacity);
            heroFooter.style.transform = `translateY(${footerY}px)`;
            heroFooter.style.transition = 'opacity 0.15s ease-out, transform 0.15s ease-out';
        }
        
        // Hero shapes fade out - sangat smooth
        if (heroShapes && heroProgress > 0) {
            const shapesOpacity = 1 - (smoothProgress * 1.3);
            const shapesScale = 1 + (smoothProgress * 0.2);
            
            heroShapes.style.opacity = Math.max(0, shapesOpacity);
            heroShapes.style.transform = `scale(${shapesScale})`;
            heroShapes.style.transition = 'opacity 0.15s ease-out, transform 0.15s ease-out';
        }
        
        // About section fade in from light dengan zoom in effect - sangat smooth
        const aboutSection = document.querySelector('.about');
        if (aboutSection) {
            const aboutRect = aboutSection.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            
            const aboutProgress = Math.max(0, Math.min(1, 1 - (aboutRect.top / windowHeight)));
            const smoothAboutProgress = easeOutQuad(aboutProgress);
            
            // Zoom in dari cahaya (0 - 0.6) - lebih lambat dan smooth
            if (aboutProgress >= 0 && aboutProgress < 0.6) {
                const fadeInProgress = smoothAboutProgress / 0.6;
                const aboutOpacity = fadeInProgress;
                const aboutBrightness = 2 - (fadeInProgress * 1); // 2 to 1
                const aboutBlur = 10 - (fadeInProgress * 10); // 10 to 0
                const aboutScale = 0.7 + (fadeInProgress * 0.3); // 0.7 to 1
                
                aboutSection.style.opacity = aboutOpacity;
                aboutSection.style.filter = `brightness(${aboutBrightness}) blur(${aboutBlur}px)`;
                aboutSection.style.transform = `scale(${aboutScale})`;
                aboutSection.style.transition = 'opacity 0.2s ease-out, filter 0.2s ease-out, transform 0.2s ease-out';
            }
            // Fully visible dan tetap terlihat
            else if (aboutProgress >= 0.6) {
                aboutSection.style.opacity = 1;
                aboutSection.style.filter = 'brightness(1) blur(0px)';
                aboutSection.style.transform = 'scale(1)';
            }
        }
    }

    window.addEventListener('scroll', () => {
        updateScrollProgress();
        requestTick();
    });

    // Initial update
    updateScrollProgress();
    updateAnimations();

    // ===== INITIAL PAGE LOAD ANIMATIONS WITH ANIME.JS =====
    
    // Hero video zoom in animation
    anime({
        targets: '.hero-video',
        scale: [1.5, 1],
        filter: ['brightness(0.3) blur(10px)', 'brightness(1) blur(0px)'],
        duration: 2500,
        delay: 500,
        easing: 'easeOutExpo'
    });

    // Light overlay initial animation
    anime({
        targets: '.light-overlay',
        opacity: [0.3, 0],
        scale: [2, 1],
        duration: 2500,
        delay: 500,
        easing: 'easeOutExpo'
    });

    // Hero title animation
    anime({
        targets: '.hero-title .title-outline',
        opacity: [0, 1],
        translateY: [100, 0],
        scale: [0.8, 1],
        duration: 1200,
        delay: anime.stagger(200, {start: 1500}),
        easing: 'easeOutExpo'
    });

    // Hero subtitle animation
    anime({
        targets: '.hero-subtitle',
        opacity: [0, 1],
        translateY: [20, 0],
        duration: 1000,
        delay: 2000,
        easing: 'easeOutExpo'
    });

    // Hero footer animation
    anime({
        targets: '.hero-footer',
        opacity: [0, 1],
        translateY: [50, 0],
        duration: 1000,
        delay: 2200,
        easing: 'easeOutExpo'
    });

    // Hero shapes animation
    const shapes = ['.star-shape', '.square-shape', '.circle-shape', '.triangle-shape'];
    shapes.forEach((shape, index) => {
        anime({
            targets: shape,
            opacity: [0, 1],
            scale: [0, 1],
            rotate: [index % 2 === 0 ? -180 : 180, 0],
            duration: 1500,
            delay: 2000 + (index * 200),
            easing: 'easeOutBack'
        });
    });

    // ===== SMOOTH SCROLL WITH ANIME.JS =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                anime({
                    targets: 'html, body',
                    scrollTop: target.offsetTop,
                    duration: 1500,
                    easing: 'easeInOutQuart'
                });
            }
        });
    });

    // ===== SCROLL REVEAL ANIMATIONS =====
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                
                anime({
                    targets: element,
                    opacity: [0, 1],
                    translateY: [50, 0],
                    scale: [0.9, 1],
                    duration: 800,
                    easing: 'easeOutExpo'
                });
                
                observer.unobserve(element);
            }
        });
    }, observerOptions);

    // Observe elements for scroll reveal
    document.querySelectorAll('.work-item, .skill-item, .contact-link').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });

    // ===== ABOUT SECTION ELEMENTS ANIMATION =====
    const aboutObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // About photo animation
                anime({
                    targets: '.about-photo',
                    opacity: [0, 1],
                    translateX: [-100, 0],
                    scale: [0.9, 1],
                    duration: 1200,
                    easing: 'easeOutExpo'
                });

                // About text animation
                anime({
                    targets: '.about-text',
                    opacity: [0, 1],
                    translateX: [100, 0],
                    scale: [0.9, 1],
                    duration: 1200,
                    easing: 'easeOutExpo'
                });

                // About description paragraphs
                anime({
                    targets: '.about-description p',
                    opacity: [0, 1],
                    translateY: [30, 0],
                    duration: 800,
                    delay: anime.stagger(200, {start: 400}),
                    easing: 'easeOutExpo'
                });

                // About buttons
                anime({
                    targets: '.about-buttons a',
                    opacity: [0, 1],
                    scale: [0.8, 1],
                    translateY: [20, 0],
                    duration: 600,
                    delay: anime.stagger(100, {start: 800}),
                    easing: 'easeOutBack'
                });

                // Tech stack logos
                anime({
                    targets: '.tech-logo',
                    opacity: [0, 1],
                    scale: [0, 1],
                    rotate: [180, 0],
                    duration: 600,
                    delay: anime.stagger(80, {start: 1000}),
                    easing: 'easeOutBack'
                });

                aboutObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    const aboutSection = document.querySelector('.about');
    if (aboutSection) {
        aboutObserver.observe(aboutSection);
    }

    // ===== WORK SECTION ANIMATIONS =====
    const workObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                anime({
                    targets: '.work-tabs',
                    opacity: [0, 1],
                    translateY: [-50, 0],
                    duration: 1000,
                    easing: 'easeOutExpo'
                });

                workObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    const workSection = document.querySelector('.work');
    if (workSection) {
        workObserver.observe(workSection);
    }

    // ===== TESTIMONIAL SECTION ANIMATIONS =====
    const testimonialObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                anime({
                    targets: '.testimonial-card',
                    opacity: [0, 1],
                    translateY: [50, 0],
                    scale: [0.9, 1],
                    duration: 800,
                    delay: anime.stagger(200),
                    easing: 'easeOutExpo'
                });

                testimonialObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    const testimonialSection = document.querySelector('.testimonial');
    if (testimonialSection) {
        testimonialObserver.observe(testimonialSection);
    }

    // ===== CURSOR ANIMATION WITH ANIME.JS =====
    const cursor = document.querySelector('.custom-cursor');
    const cursorFollower = document.querySelector('.cursor-follower');

    if (cursor && cursorFollower) {
        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;
        let followerX = 0, followerY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        // Smooth cursor follow
        function animateCursor() {
            cursorX += (mouseX - cursorX) * 0.3;
            cursorY += (mouseY - cursorY) * 0.3;
            followerX += (mouseX - followerX) * 0.1;
            followerY += (mouseY - followerY) * 0.1;

            cursor.style.transform = `translate(${cursorX}px, ${cursorY}px) translate(-50%, -50%)`;
            cursorFollower.style.transform = `translate(${followerX}px, ${followerY}px) translate(-50%, -50%)`;

            requestAnimationFrame(animateCursor);
        }
        animateCursor();

        // Hover effects
        const hoverElements = document.querySelectorAll('a, button, .work-item, .work-tab');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                anime({
                    targets: cursor,
                    scale: 2,
                    duration: 300,
                    easing: 'easeOutExpo'
                });
                anime({
                    targets: cursorFollower,
                    scale: 1.5,
                    duration: 300,
                    easing: 'easeOutExpo'
                });
            });

            el.addEventListener('mouseleave', () => {
                anime({
                    targets: cursor,
                    scale: 1,
                    duration: 300,
                    easing: 'easeOutExpo'
                });
                anime({
                    targets: cursorFollower,
                    scale: 1,
                    duration: 300,
                    easing: 'easeOutExpo'
                });
            });
        });
    }


    console.log('Anime.js Scroll Animations Initialized ✨');
});
