// Register GSAP Plugins
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// GSAP Smooth Scroll Configuration
document.addEventListener('DOMContentLoaded', () => {
    
    // ===== SMOOTH SCROLL WITH GSAP =====
    // Override default smooth scroll behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                gsap.to(window, {
                    duration: 1.5,
                    scrollTo: {
                        y: target,
                        offsetY: 0,
                        autoKill: true
                    },
                    ease: "power3.inOut"
                });
            }
        });
    });

    // ===== HERO SECTION ANIMATIONS =====
    // Initial zoom animation untuk background
    const heroBg = document.querySelector('.hero-bg');
    if (heroBg) {
        gsap.from(heroBg, {
            scale: 1.5,
            filter: 'brightness(0.3) blur(10px)',
            duration: 2.5,
            delay: 0.5,
            ease: "power3.out"
        });
    }

    // Light overlay initial animation
    gsap.from('.light-overlay', {
        opacity: 0.3,
        scale: 2,
        duration: 2.5,
        delay: 0.5,
        ease: "power3.out"
    });

    // Dark overlay fade in
    gsap.from('.hero-bg::after', {
        opacity: 0,
        duration: 1.5,
        delay: 1,
        ease: "power2.out"
    });

    // Title animation dengan delay
    gsap.from('.hero-title .title-outline', {
        opacity: 0,
        y: 100,
        scale: 0.8,
        duration: 1.2,
        stagger: 0.2,
        ease: "power4.out",
        delay: 1.5
    });

    gsap.from('.hero-footer', {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power3.out",
        delay: 2.2
    });

    // Shapes animation dengan stagger
    const shapes = ['.star-shape', '.square-shape', '.circle-shape', '.triangle-shape'];
    shapes.forEach((shape, index) => {
        gsap.from(shape, {
            opacity: 0,
            scale: 0,
            rotation: index % 2 === 0 ? -180 : 180,
            duration: 1.5,
            ease: "back.out(1.7)",
            delay: 2 + (index * 0.2)
        });
    });

    // ===== ABOUT SECTION ANIMATIONS =====
    // About section fade in dari cahaya - seperti video
    const aboutSection = document.querySelector('.about');
    
    if (aboutSection) {
        // Fade in dari putih terang
        gsap.from(aboutSection, {
            scrollTrigger: {
                trigger: aboutSection,
                start: 'top bottom',
                end: 'top 60%',
                scrub: 1.5
            },
            opacity: 0,
            filter: 'brightness(3) blur(10px)',
            ease: "power2.out"
        });
    }

    gsap.from('.about-photo', {
        scrollTrigger: {
            trigger: '.about',
            start: 'top 80%',
            end: 'top 40%',
            scrub: 1
        },
        opacity: 0,
        x: -100,
        scale: 0.9,
        ease: "power2.out"
    });

    gsap.from('.about-text', {
        scrollTrigger: {
            trigger: '.about',
            start: 'top 80%',
            end: 'top 40%',
            scrub: 1
        },
        opacity: 0,
        x: 100,
        scale: 0.9,
        ease: "power2.out"
    });

    gsap.from('.about-description p', {
        scrollTrigger: {
            trigger: '.about-description',
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out"
    });

    gsap.from('.about-buttons a', {
        scrollTrigger: {
            trigger: '.about-buttons',
            start: 'top 90%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        scale: 0.8,
        y: 20,
        duration: 0.6,
        stagger: 0.1,
        ease: "back.out(1.7)"
    });

    // ===== WORK SECTION ANIMATIONS =====
    gsap.from('.work-tabs', {
        scrollTrigger: {
            trigger: '.work',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        y: -50,
        duration: 1,
        ease: "power3.out"
    });

    // Animate work items when they appear
    gsap.utils.toArray('.work-item').forEach((item, index) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 90%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            y: 50,
            scale: 0.9,
            duration: 0.8,
            delay: index * 0.1,
            ease: "power3.out"
        });
    });

    // ===== CONTACT SECTION ANIMATIONS =====
    gsap.from('.contact-info', {
        scrollTrigger: {
            trigger: '.contact',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        x: -80,
        duration: 1,
        ease: "power3.out"
    });

    gsap.from('.contact-form', {
        scrollTrigger: {
            trigger: '.contact',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        x: 80,
        duration: 1,
        ease: "power3.out"
    });

    gsap.from('.contact-link', {
        scrollTrigger: {
            trigger: '.contact-links',
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        x: -30,
        duration: 0.6,
        stagger: 0.15,
        ease: "power2.out"
    });

    // ===== PARALLAX EFFECTS =====
    // Hero background zoom effect seperti video - continuous zoom in saat scroll
    const heroSection = document.querySelector('.hero');
    const heroBgBefore = document.querySelector('.hero-bg');
    
    if (heroSection && heroBgBefore) {
        // Smooth continuous zoom effect
        gsap.to(heroBgBefore, {
            scrollTrigger: {
                trigger: heroSection,
                start: 'top top',
                end: 'bottom top',
                scrub: 1.5,
                pin: false,
                anticipatePin: 1
            },
            scale: 2.5,
            transformOrigin: 'center center',
            ease: "none"
        });

        // Brightness increase untuk efek cahaya
        gsap.to(heroBgBefore, {
            scrollTrigger: {
                trigger: heroSection,
                start: 'top top',
                end: 'bottom top',
                scrub: 1.5
            },
            filter: 'brightness(3) blur(20px)',
            ease: "power2.in"
        });
    }

    // Light overlay fade in saat scroll - lebih dramatis
    gsap.to('.light-overlay', {
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        },
        opacity: 1,
        scale: 0.3,
        ease: "power2.in"
    });

    // Dark overlay fade out untuk efek cahaya
    gsap.to('.hero-bg::after', {
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: '70% top',
            scrub: 1
        },
        opacity: 0,
        ease: "none"
    });

    // Parallax layers dengan kecepatan berbeda
    gsap.to('.layer-1', {
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 2
        },
        y: 150,
        ease: "none"
    });

    gsap.to('.layer-2', {
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 2.5
        },
        y: 200,
        ease: "none"
    });

    gsap.to('.layer-3', {
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 3
        },
        y: 250,
        ease: "none"
    });

    // Hero shapes parallax dengan efek berbeda
    gsap.to('.star-shape', {
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 2
        },
        y: 200,
        rotation: 180,
        scale: 0.5,
        ease: "none"
    });

    gsap.to('.square-shape', {
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 2.5
        },
        y: -150,
        rotation: -180,
        scale: 1.5,
        ease: "none"
    });

    gsap.to('.circle-shape', {
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1.8
        },
        y: 180,
        x: -100,
        rotation: 360,
        ease: "none"
    });

    gsap.to('.triangle-shape', {
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 2.2
        },
        y: -120,
        x: 80,
        rotation: -180,
        ease: "none"
    });

    // Hero title parallax - fade out smooth seperti video
    gsap.to('.hero-title', {
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: '40% top',
            scrub: 1
        },
        y: -150,
        opacity: 0,
        scale: 1.2,
        ease: "power1.in"
    });

    // Hero footer parallax - fade out smooth
    gsap.to('.hero-footer', {
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: '40% top',
            scrub: 1
        },
        y: 100,
        opacity: 0,
        ease: "power1.in"
    });

    // Hero shapes fade out untuk fokus ke cahaya
    gsap.to('.hero-shapes', {
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: '50% top',
            scrub: 1
        },
        opacity: 0,
        scale: 1.5,
        ease: "power1.in"
    });

    // About background parallax - lebih smooth
    gsap.to('.about::before', {
        scrollTrigger: {
            trigger: '.about',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 2
        },
        y: -150,
        scale: 1.1,
        ease: "none"
    });

    // About photo parallax
    gsap.to('.about-photo', {
        scrollTrigger: {
            trigger: '.about',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5
        },
        y: -80,
        ease: "none"
    });

    // About text parallax (bergerak lebih lambat dari foto)
    gsap.to('.about-text', {
        scrollTrigger: {
            trigger: '.about',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 2.5
        },
        y: 50,
        ease: "none"
    });

    // About marquee parallax
    gsap.to('.about-marquee', {
        scrollTrigger: {
            trigger: '.about',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
        },
        x: -200,
        ease: "none"
    });

    // Work background gradient parallax
    gsap.to('.work-bg-gradient', {
        scrollTrigger: {
            trigger: '.work',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 2
        },
        y: -100,
        scale: 1.2,
        ease: "none"
    });

    // Work decoration parallax - lebih dramatis
    gsap.to('.work-decoration', {
        scrollTrigger: {
            trigger: '.work',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5
        },
        y: 200,
        rotation: 90,
        scale: 1.3,
        ease: "none"
    });

    // Work tabs parallax
    gsap.to('.work-tabs', {
        scrollTrigger: {
            trigger: '.work',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 2
        },
        y: -50,
        ease: "none"
    });

    // Work items parallax - setiap item bergerak dengan kecepatan berbeda
    gsap.utils.toArray('.work-item').forEach((item, index) => {
        const speed = 1 + (index % 3) * 0.5; // Variasi kecepatan
        gsap.to(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top bottom',
                end: 'bottom top',
                scrub: speed
            },
            y: -30 * speed,
            ease: "none"
        });
    });

    // Contact background parallax
    gsap.to('.contact::before', {
        scrollTrigger: {
            trigger: '.contact',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 2
        },
        y: -120,
        scale: 1.15,
        ease: "none"
    });

    // Contact content parallax
    gsap.to('.contact-info', {
        scrollTrigger: {
            trigger: '.contact',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 2.5
        },
        y: -60,
        ease: "none"
    });

    gsap.to('.contact-form', {
        scrollTrigger: {
            trigger: '.contact',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.8
        },
        y: -40,
        ease: "none"
    });

    // ===== NAVBAR SCROLL EFFECT =====
    ScrollTrigger.create({
        start: 'top -80',
        end: 99999,
        toggleClass: {
            className: 'scrolled',
            targets: '.navbar'
        }
    });

    // ===== SMOOTH REVEAL ON SCROLL =====
    gsap.utils.toArray('.skill-item').forEach((item, index) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 90%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            y: 40,
            duration: 0.8,
            delay: index * 0.1,
            ease: "power3.out"
        });
    });

    // ===== MARQUEE ANIMATION =====
    const marqueeContent = document.querySelector('.marquee-content');
    if (marqueeContent) {
        // Clone content for seamless loop
        const clone = marqueeContent.cloneNode(true);
        marqueeContent.parentElement.appendChild(clone);
    }

    // ===== CURSOR FOLLOW WITH GSAP =====
    const cursor = document.querySelector('.custom-cursor');
    const cursorFollower = document.querySelector('.cursor-follower');

    if (cursor && cursorFollower) {
        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;
        let followerX = 0, followerY = 0;

        // Update mouse position
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        // Animate cursor with GSAP ticker for smooth 60fps animation
        gsap.ticker.add(() => {
            // Smooth interpolation for cursor
            cursorX += (mouseX - cursorX) * 0.3;
            cursorY += (mouseY - cursorY) * 0.3;
            
            // Smooth interpolation for follower (slower)
            followerX += (mouseX - followerX) * 0.1;
            followerY += (mouseY - followerY) * 0.1;
            
            // Apply transforms
            gsap.set(cursor, {
                x: cursorX,
                y: cursorY,
                xPercent: -50,
                yPercent: -50
            });
            
            gsap.set(cursorFollower, {
                x: followerX,
                y: followerY,
                xPercent: -50,
                yPercent: -50
            });
        });

        // Hover effects
        const hoverElements = document.querySelectorAll('a, button, .work-item, .work-tab');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                gsap.to(cursor, {
                    scale: 2,
                    duration: 0.3,
                    ease: "power2.out"
                });
                gsap.to(cursorFollower, {
                    scale: 1.5,
                    duration: 0.3,
                    ease: "power2.out"
                });
            });
            
            el.addEventListener('mouseleave', () => {
                gsap.to(cursor, {
                    scale: 1,
                    duration: 0.3,
                    ease: "power2.out"
                });
                gsap.to(cursorFollower, {
                    scale: 1,
                    duration: 0.3,
                    ease: "power2.out"
                });
            });
        });
    }

    // ===== BUTTON HOVER ANIMATIONS =====
    document.querySelectorAll('.cv-button').forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            gsap.to(btn, {
                y: -5,
                duration: 0.3,
                ease: "power2.out"
            });
        });
        
        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                y: 0,
                duration: 0.3,
                ease: "power2.out"
            });
        });
    });

    // ===== WORK TAB ANIMATIONS =====
    document.querySelectorAll('.work-tab').forEach(tab => {
        tab.addEventListener('mouseenter', () => {
            if (!tab.classList.contains('active')) {
                gsap.to(tab, {
                    scale: 0.95,
                    duration: 0.3,
                    ease: "power2.out"
                });
            }
        });
        
        tab.addEventListener('mouseleave', () => {
            if (!tab.classList.contains('active')) {
                gsap.to(tab, {
                    scale: 0.8,
                    duration: 0.3,
                    ease: "power2.out"
                });
            }
        });
    });

    // ===== PRELOADER ANIMATION =====
    window.addEventListener('load', () => {
        gsap.to('.preloader', {
            opacity: 0,
            duration: 0.8,
            delay: 2.5,
            ease: "power2.inOut",
            onComplete: () => {
                document.querySelector('.preloader').style.display = 'none';
            }
        });
    });

    // ===== MOUSE PARALLAX EFFECT =====
    let mouseX = 0, mouseY = 0;
    let targetX = 0, targetY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    // Smooth mouse parallax animation
    gsap.ticker.add(() => {
        targetX += (mouseX - targetX) * 0.05;
        targetY += (mouseY - targetY) * 0.05;

        // Apply parallax to hero elements
        gsap.set('.gradient-blur', {
            x: targetX * 30,
            y: targetY * 30
        });

        gsap.set('.star-shape', {
            x: targetX * 50,
            y: targetY * 50
        });

        gsap.set('.square-shape', {
            x: targetX * -40,
            y: targetY * -40
        });

        gsap.set('.circle-shape', {
            x: targetX * 60,
            y: targetY * 60
        });

        gsap.set('.triangle-shape', {
            x: targetX * -35,
            y: targetY * -35
        });

        gsap.set('.layer-1', {
            x: targetX * 20,
            y: targetY * 20
        });

        gsap.set('.layer-2', {
            x: targetX * -25,
            y: targetY * -25
        });

        gsap.set('.layer-3', {
            x: targetX * 15,
            y: targetY * 15
        });
    });

    console.log('GSAP Animations Initialized ✨');
});
