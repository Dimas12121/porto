<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>Dimas Al Ghofiqi | Creative Portfolio</title>
    <link rel="stylesheet" href="{{ asset('css/styles.css') }}">
</head>
<body>
    <!-- Preloader -->
    <div class="preloader">
        <div class="clouds">
            <div class="cloud cloud1"></div>
            <div class="cloud cloud2"></div>
            <div class="cloud cloud3"></div>
            <div class="cloud cloud4"></div>
            <div class="cloud cloud5"></div>
        </div>
        <div class="loader">
            <span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
            </span>
            <div class="base">
                <span></span>
                <div class="face"></div>
            </div>
        </div>
        <div class="longfazers">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
        </div>
        <div class="loading-text">
            <h2>LOADING</h2>
            <div class="loading-dots">
                <span>.</span>
                <span>.</span>
                <span>.</span>
            </div>
        </div>
    </div>

    <!-- Hero Section -->
    <section id="home" class="hero">
        <div class="hero-bg">
            <video class="hero-video" autoplay muted loop playsinline preload="auto" id="heroVideo">
                <source src="{{ asset('video/walpaper3d.mp4') }}" type="video/mp4">
            </video>
            <div class="hero-bg-fallback"></div>
            <div class="gradient-blur"></div>
            <div class="light-overlay"></div>
            <div class="parallax-layer layer-1"></div>
            <div class="parallax-layer layer-2"></div>
            <div class="parallax-layer layer-3"></div>
        </div>
        <div class="hero-shapes">
            <div class="star-shape">✦</div>
            <div class="square-shape"></div>
            <div class="circle-shape"></div>
            <div class="triangle-shape"></div>
        </div>
        <div class="hero-content">
            <div class="title-decoration">
                <div class="deco-line deco-line-1"></div>
                <div class="deco-line deco-line-2"></div>
            </div>
             <h5 class="hero-title">welcome</h5>
            <p class="hero-subtitle">Creative Developer & Designer</p>
        </div>
        <div class="hero-footer">
            <div class="footer-right">
                <h3>portofolio</h3>
                <p>BRODIMS.MY.ID</p>
              
            </div>
        </div>
    </section>

    <!-- About Section -->
    <section id="about" class="about">
        <div class="about-marquee">
            <div class="marquee-content">
                <span>ABOUT ME !</span>
                <span class="gold">ABOUT ME !</span>
                <span>ABOUT ME !</span>
                <span class="gold">ABOUT ME !</span>
                <span>ABOUT ME !</span>
                <span class="gold">ABOUT ME !</span>
                <span>ABOUT ME !</span>
                <span class="gold">ABOUT ME !</span>
                <span>ABOUT ME !</span>
                <span class="gold">ABOUT ME !</span>
                <span>ABOUT ME !</span>
                <span class="gold">ABOUT ME !</span>
            </div>
        </div>
        <div class="container">
            <div class="about-content">
                <div class="about-photo">
                    <a href="{{ asset('images/profile.png') }}"></a>
                </div>
                <div class="about-text">
                    <div class="about-footer-text">
                        <h1 class="">Dimas Al Ghofiqi Binsig</h1>
                        <h4 class="highlight">TALL STACK DEVELOPER</h4>
                        <div class="tech-stack-logos">
                            <div class="tech-logo" title="Tailwind CSS">
                                <img src="https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg" alt="Tailwind CSS">
                            </div>
                            <div class="tech-logo" title="Alpine.js">
                                <svg viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
                                    <path fill="#77C1D2" d="M0 128L128 0l128 128-128 128L0 128z"/>
                                    <path fill="#2D3441" d="M128 0L0 128l64 64 64-64 64 64 64-64L128 0z"/>
                                </svg>
                            </div>
                            <div class="tech-logo" title="Laravel">
                                <img src="https://www.vectorlogo.zone/logos/laravel/laravel-icon.svg" alt="Laravel">
                            </div>
                            <div class="tech-logo" title="Livewire">
                                <svg viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
                                    <circle cx="128" cy="128" r="120" fill="none" stroke="#FB70A9" stroke-width="16"/>
                                    <circle cx="128" cy="128" r="80" fill="none" stroke="#FB70A9" stroke-width="16"/>
                                    <circle cx="128" cy="128" r="40" fill="#FB70A9"/>
                                </svg>
                            </div>
                            <div class="tech-logo" title="PHP">
                                <img src="https://www.vectorlogo.zone/logos/php/php-icon.svg" alt="PHP">
                            </div>
                            <div class="tech-logo" title="JavaScript">
                                <img src="https://www.vectorlogo.zone/logos/javascript/javascript-icon.svg" alt="JavaScript">
                            </div>
                            <div class="tech-logo" title="MySQL">
                                <img src="https://www.vectorlogo.zone/logos/mysql/mysql-icon.svg" alt="MySQL">
                            </div>
                            <div class="tech-logo" title="Git">
                                <img src="https://www.vectorlogo.zone/logos/git-scm/git-scm-icon.svg" alt="Git">
                            </div>
                        </div>
                    </div>
                    <div class="about-description">
                        <p>A passionate developer specializing in building modern web applications using the TALL Stack (Tailwind CSS, Alpine.js, Laravel, Livewire). Focused on developing efficient, scalable, and user-friendly solutions.</p>
                        <p>Experienced in designing and implementing full-stack web systems, from concept to deployment. Always eager to learn new technologies and tackle challenges in the world of programming.</p>
                    </div>
                    <div class="about-buttons">
                        <a href="{{ asset('CV_DIMAS.pdf') }}" target="_blank" class="cv-button" download>
                            <div class="cv-wrap">
                                <p><span>✧</span><span>✦</span>Download CV</p>
                            </div>
                        </a>
                        <a href="https://instagram.com/dimsagf" target="_blank" class="Btn">
                            <span class="svgContainer">
                                <svg fill="white" class="svgIcon" viewBox="0 0 448 512" height="1.5em" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"></path>
                                </svg>
                            </span>
                            <span class="BG"></span>
                        </a>
                        <a href="https://linkedin.com/in/dimas-al-ghofiqi-binsig-6627b0371/" target="_blank" class="linkedin-btn">
                            <span class="svgContainer">
                                <svg fill="white" class="svgIcon" viewBox="0 0 448 512" height="1.5em" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z"></path>
                                </svg>
                            </span>
                            <span class="BG"></span>
                        </a>
                        <a href="https://github.com/dimasalgh68-ship-it" target="_blank" class="github-btn">
                            <span class="svgContainer">
                                <svg fill="white" class="svgIcon" viewBox="0 0 496 512" height="1.5em" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z"></path>
                                </svg>
                            </span>
                            <span class="BG"></span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Work Section -->
    <section id="work" class="work">
        <div class="work-bg-gradient"></div>
        <div class="work-decoration">
            <div class="work-star">✦</div>
            <div class="work-orbit"></div>
        </div>
        <div class="container">
            <div class="work-tabs">
                <button class="work-tab" data-tab="gallery">GALERI</button>
                <button class="work-tab active" data-tab="project">PROJECT</button>
                <button class="work-tab" data-tab="certificate">SERTIFIKAT</button>
            </div>
            
            <div class="work-content">
                <div class="work-grid" id="galleryGrid" style="display: none;">
                    <!-- Gallery items will be loaded here -->
                </div>
                <div class="work-grid" id="projectGrid">
                    <!-- Project items will be loaded here -->
                </div>
                <div class="work-grid" id="certificateGrid" style="display: none;">
                    <!-- Certificate items will be loaded here -->
                </div>
            </div>
        </div>
    </section>

    <!-- Testimonial Section -->
    <section id="testimonial" class="testimonial">
        <div class="container">
            <div class="testimonial-header">
                <h2 class="testimonial-title">What Clients Say</h2>
                <p class="testimonial-subtitle">Trusted by businesses across Indonesia</p>
            </div>
            
            <!-- Add Testimonial Form -->
            <div class="add-testimonial-section">
                <button class="btn-add-testimonial" onclick="toggleTestimonialForm()">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="12" y1="8" x2="12" y2="16"></line>
                        <line x1="8" y1="12" x2="16" y2="12"></line>
                    </svg>
                    Write a Testimonial
                </button>
                
                <div class="testimonial-form-container" id="testimonialFormContainer" style="display: none;">
                    <form class="testimonial-form" id="testimonialForm">
                        <h3>Share Your Experience</h3>
                        <div class="form-group">
                            <label>Your Name</label>
                            <input type="text" id="testimonialName" placeholder="John Doe" required>
                        </div>
                        <div class="form-group">
                            <label>Your Position/Company</label>
                            <input type="text" id="testimonialPosition" placeholder="CEO, Tech Company" required>
                        </div>
                        <div class="form-group">
                            <label>Rating</label>
                            <div class="star-rating">
                                <input type="radio" name="rating" value="5" id="star5" required>
                                <label for="star5">⭐</label>
                                <input type="radio" name="rating" value="4" id="star4">
                                <label for="star4">⭐</label>
                                <input type="radio" name="rating" value="3" id="star3">
                                <label for="star3">⭐</label>
                                <input type="radio" name="rating" value="2" id="star2">
                                <label for="star2">⭐</label>
                                <input type="radio" name="rating" value="1" id="star1">
                                <label for="star1">⭐</label>
                            </div>
                        </div>
                        <div class="form-group">
                            <label>Your Testimonial</label>
                            <textarea id="testimonialText" rows="4" placeholder="Share your experience working with me..." required></textarea>
                        </div>
                        <div class="form-actions">
                            <button type="button" class="btn-cancel" onclick="toggleTestimonialForm()">Cancel</button>
                            <button type="submit" class="btn-submit">Submit Testimonial</button>
                        </div>
                    </form>
                </div>
            </div>

            <!-- Testimonial Marquee Container -->
            <div class="testimonial-marquee-wrapper">
                <div class="testimonial-marquee-track" id="testimonialMarqueeTrack">
                    <!-- Default testimonials for immediate display -->
                    <div class="testimonial-card">
                        <div class="testimonial-stars">⭐⭐⭐⭐⭐</div>
                        <p class="testimonial-text">"Sangat profesional dalam mengerjakan sistem POS kami. Aplikasi kasir yang dibuat sangat user-friendly dan membantu meningkatkan efisiensi bisnis kami."</p>
                        <div class="testimonial-author">
                            <div class="author-avatar">
                                <img src="https://ui-avatars.com/api/?name=Andi+Wijaya&background=6366f1&color=fff" alt="Andi Wijaya">
                            </div>
                            <div class="author-info">
                                <h4>Andi Wijaya</h4>
                                <p>Owner, Toko Elektronik Jaya</p>
                            </div>
                        </div>
                    </div>
                    <div class="testimonial-card">
                        <div class="testimonial-stars">⭐⭐⭐⭐⭐</div>
                        <p class="testimonial-text">"Website e-commerce yang dibuat sangat menarik dan responsif. Penjualan online kami meningkat drastis setelah menggunakan platform ini. Terima kasih!"</p>
                        <div class="testimonial-author">
                            <div class="author-avatar">
                                <img src="https://ui-avatars.com/api/?name=Siti+Nurhaliza&background=ec4899&color=fff" alt="Siti Nurhaliza">
                            </div>
                            <div class="author-info">
                                <h4>Siti Nurhaliza</h4>
                                <p>Founder, Batik Nusantara</p>
                            </div>
                        </div>
                    </div>
                    <div class="testimonial-card">
                        <div class="testimonial-stars">⭐⭐⭐⭐⭐</div>
                        <p class="testimonial-text">"Dashboard analytics yang dibuat sangat membantu dalam monitoring bisnis. Data visualisasi yang jelas dan mudah dipahami. Highly recommended!"</p>
                        <div class="testimonial-author">
                            <div class="author-avatar">
                                <img src="https://ui-avatars.com/api/?name=Budi+Santoso&background=f59e0b&color=fff" alt="Budi Santoso">
                            </div>
                            <div class="author-info">
                                <h4>Budi Santoso</h4>
                                <p>CEO, PT Digital Solusi</p>
                            </div>
                        </div>
                    </div>
                    <div class="testimonial-card">
                        <div class="testimonial-stars">⭐⭐⭐⭐⭐</div>
                        <p class="testimonial-text">"Sistem inventory yang dibuat sangat membantu dalam pengelolaan stok barang. Fitur-fiturnya lengkap dan mudah digunakan oleh tim kami."</p>
                        <div class="testimonial-author">
                            <div class="author-avatar">
                                <img src="https://ui-avatars.com/api/?name=Dewi+Lestari&background=22c55e&color=fff" alt="Dewi Lestari">
                            </div>
                            <div class="author-info">
                                <h4>Dewi Lestari</h4>
                                <p>Manager, Gudang Sentral</p>
                            </div>
                        </div>
                    </div>
                    <div class="testimonial-card">
                        <div class="testimonial-stars">⭐⭐⭐⭐⭐</div>
                        <p class="testimonial-text">"Platform booking yang dibuat sangat memudahkan pelanggan kami untuk reservasi. Interface yang clean dan proses yang cepat. Excellent work!"</p>
                        <div class="testimonial-author">
                            <div class="author-avatar">
                                <img src="https://ui-avatars.com/api/?name=Rudi+Hartono&background=8b5cf6&color=fff" alt="Rudi Hartono">
                            </div>
                            <div class="author-info">
                                <h4>Rudi Hartono</h4>
                                <p>Owner, Salon & Spa Cantik</p>
                            </div>
                        </div>
                    </div>
                    <!-- Duplicate for seamless loop -->
                    <div class="testimonial-card">
                        <div class="testimonial-stars">⭐⭐⭐⭐⭐</div>
                        <p class="testimonial-text">"Sangat profesional dalam mengerjakan sistem POS kami. Aplikasi kasir yang dibuat sangat user-friendly dan membantu meningkatkan efisiensi bisnis kami."</p>
                        <div class="testimonial-author">
                            <div class="author-avatar">
                                <img src="https://ui-avatars.com/api/?name=Andi+Wijaya&background=6366f1&color=fff" alt="Andi Wijaya">
                            </div>
                            <div class="author-info">
                                <h4>Andi Wijaya</h4>
                                <p>Owner, Toko Elektronik Jaya</p>
                            </div>
                        </div>
                    </div>
                    <div class="testimonial-card">
                        <div class="testimonial-stars">⭐⭐⭐⭐⭐</div>
                        <p class="testimonial-text">"Website e-commerce yang dibuat sangat menarik dan responsif. Penjualan online kami meningkat drastis setelah menggunakan platform ini. Terima kasih!"</p>
                        <div class="testimonial-author">
                            <div class="author-avatar">
                                <img src="https://ui-avatars.com/api/?name=Siti+Nurhaliza&background=ec4899&color=fff" alt="Siti Nurhaliza">
                            </div>
                            <div class="author-info">
                                <h4>Siti Nurhaliza</h4>
                                <p>Founder, Batik Nusantara</p>
                            </div>
                        </div>
                    </div>
                    <div class="testimonial-card">
                        <div class="testimonial-stars">⭐⭐⭐⭐⭐</div>
                        <p class="testimonial-text">"Dashboard analytics yang dibuat sangat membantu dalam monitoring bisnis. Data visualisasi yang jelas dan mudah dipahami. Highly recommended!"</p>
                        <div class="testimonial-author">
                            <div class="author-avatar">
                                <img src="https://ui-avatars.com/api/?name=Budi+Santoso&background=f59e0b&color=fff" alt="Budi Santoso">
                            </div>
                            <div class="author-info">
                                <h4>Budi Santoso</h4>
                                <p>CEO, PT Digital Solusi</p>
                            </div>
                        </div>
                    </div>
                    <div class="testimonial-card">
                        <div class="testimonial-stars">⭐⭐⭐⭐⭐</div>
                        <p class="testimonial-text">"Sistem inventory yang dibuat sangat membantu dalam pengelolaan stok barang. Fitur-fiturnya lengkap dan mudah digunakan oleh tim kami."</p>
                        <div class="testimonial-author">
                            <div class="author-avatar">
                                <img src="https://ui-avatars.com/api/?name=Dewi+Lestari&background=22c55e&color=fff" alt="Dewi Lestari">
                            </div>
                            <div class="author-info">
                                <h4>Dewi Lestari</h4>
                                <p>Manager, Gudang Sentral</p>
                            </div>
                        </div>
                    </div>
                    <div class="testimonial-card">
                        <div class="testimonial-stars">⭐⭐⭐⭐⭐</div>
                        <p class="testimonial-text">"Platform booking yang dibuat sangat memudahkan pelanggan kami untuk reservasi. Interface yang clean dan proses yang cepat. Excellent work!"</p>
                        <div class="testimonial-author">
                            <div class="author-avatar">
                                <img src="https://ui-avatars.com/api/?name=Rudi+Hartono&background=8b5cf6&color=fff" alt="Rudi Hartono">
                            </div>
                            <div class="author-info">
                                <h4>Rudi Hartono</h4>
                                <p>Owner, Salon & Spa Cantik</p>
                            </div>
                        </div>
                    </div>
                        <div class="testimonial-stars">⭐⭐⭐⭐⭐</div>
                        <p class="testimonial-text">"Dimas delivered exceptional work on our web application. His attention to detail and technical expertise made the project a huge success. Highly recommended!"</p>
                        <div class="testimonial-author">
                            <div class="author-avatar">
                                <img src="https://ui-avatars.com/api/?name=John+Doe&background=6366f1&color=fff" alt="John Doe">
                            </div>
                            <div class="author-info">
                                <h4>John Doe</h4>
                                <p>CEO, Tech Startup</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Contact Section -->
    <section id="contact" class="contact">
        <div class="container">
            <div class="contact-content">
                <div class="contact-text">
                    <h2 class="contact-title">Let's Work Together</h2>
                    <p class="contact-subtitle">Have a project in mind? Let's discuss how I can help bring your ideas to life.</p>
                </div>
                
                <!-- Project Examples -->
                <div class="project-examples">
                    <h3 class="examples-title">What I Can Build For You</h3>
                    <div class="examples-grid">
                        <div class="example-card">
                            <div class="example-icon">🛒</div>
                            <h4>POS System</h4>
                            <p>Point of Sale & Cashier Applications</p>
                        </div>
                        <div class="example-card">
                            <div class="example-icon">🛍️</div>
                            <h4>E-Commerce</h4>
                            <p>Online Store & Marketplace</p>
                        </div>
                        <div class="example-card">
                            <div class="example-icon">📦</div>
                            <h4>Inventory System</h4>
                            <p>Stock & Warehouse Management</p>
                        </div>
                        <div class="example-card">
                            <div class="example-icon">👥</div>
                            <h4>CRM System</h4>
                            <p>Customer Relationship Management</p>
                        </div>
                        <div class="example-card">
                            <div class="example-icon">📊</div>
                            <h4>Dashboard Analytics</h4>
                            <p>Data Visualization & Reports</p>
                        </div>
                        <div class="example-card">
                            <div class="example-icon">📅</div>
                            <h4>Booking System</h4>
                            <p>Reservation & Appointment Apps</p>
                        </div>
                        <div class="example-card">
                            <div class="example-icon">🎓</div>
                            <h4>Learning Platform</h4>
                            <p>E-Learning & Course Management</p>
                        </div>
                        <div class="example-card">
                            <div class="example-icon">💼</div>
                            <h4>Company Profile</h4>
                            <p>Corporate Website & Portfolio</p>
                        </div>
                    </div>
                </div>
                
                <a href="https://wa.me/6282246984167?text=Hi%20Dimas,%20I'm%20interested%20in%20working%20with%20you!" target="_blank" class="whatsapp-button">
                    <div class="whatsapp-icon">
                        <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                            <path d="M16 0c-8.837 0-16 7.163-16 16 0 2.825 0.737 5.607 2.137 8.048l-2.137 7.952 7.933-2.127c2.42 1.37 5.173 2.127 8.067 2.127 8.837 0 16-7.163 16-16s-7.163-16-16-16zM16 29.467c-2.482 0-4.908-0.646-7.07-1.87l-0.507-0.292-5.247 1.408 1.417-5.267-0.315-0.517c-1.318-2.17-2.011-4.652-2.011-7.262 0-7.51 6.123-13.633 13.633-13.633s13.633 6.123 13.633 13.633c0 7.51-6.123 13.633-13.633 13.633zM21.751 18.893c-0.291-0.147-1.712-0.847-1.977-0.943-0.267-0.095-0.461-0.147-0.655 0.147s-0.753 0.943-0.923 1.137c-0.17 0.196-0.34 0.221-0.631 0.073-0.291-0.147-1.229-0.453-2.341-1.445-0.865-0.771-1.449-1.723-1.619-2.014s-0.018-0.452 0.128-0.598c0.132-0.131 0.291-0.34 0.437-0.511s0.194-0.291 0.291-0.485c0.097-0.196 0.049-0.364-0.024-0.511s-0.655-1.579-0.898-2.161c-0.236-0.567-0.476-0.49-0.655-0.499-0.17-0.007-0.364-0.009-0.558-0.009s-0.511 0.073-0.779 0.364c-0.267 0.291-1.021 0.998-1.021 2.433s1.045 2.821 1.191 3.015c0.147 0.196 2.059 3.144 4.989 4.409 0.697 0.301 1.241 0.481 1.665 0.616 0.7 0.223 1.337 0.191 1.84 0.116 0.562-0.084 1.712-0.699 1.953-1.375s0.241-1.255 0.17-1.375c-0.073-0.122-0.267-0.196-0.558-0.34z" fill="currentColor"/>
                        </svg>
                    </div>
                    <span class="whatsapp-text">Contact Me on WhatsApp</span>
                    <div class="whatsapp-shine"></div>
                </a>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
        <div class="container">
            <p>&copy; 2025 Dimas Al Ghofiqi. All rights reserved.</p>
            <button title="Admin Access" class="footer-admin-btn group cursor-pointer outline-none hover:rotate-90 duration-300" onclick="showAdminLogin()">
                <svg xmlns="http://www.w3.org/2000/svg" width="50px" height="50px" viewBox="0 0 24 24" class="stroke-zinc-400 fill-none group-hover:fill-zinc-800 group-active:stroke-zinc-200 group-active:fill-zinc-600 group-active:duration-0 duration-300">
                    <path d="M12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22Z" stroke-width="1.5"></path>
                    <path d="M8 12H16" stroke-width="1.5"></path>
                    <path d="M12 16V8" stroke-width="1.5"></path>
                </svg>
            </button>
        </div>
    </footer>

    <!-- Admin Login Modal -->
    <div id="adminLoginModal" class="admin-modal" style="display: none;">
        <div class="admin-modal-content">
            <span class="admin-close" onclick="closeAdminLogin()">&times;</span>
            <h2>Admin Access</h2>
            <input type="password" id="adminPassword" placeholder="Enter Password" />
            <button onclick="checkAdminPassword()">Login</button>
            <p id="adminError" style="color: red; display: none;">Wrong password!</p>
        </div>
    </div>

    <script>
        // Base URL for API
        const API_URL = window.location.origin + '/api';
        const STORAGE_URL = "{{ asset('storage_link') }}";
    </script>
    <!-- Anime.js -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/animejs/3.2.1/anime.min.js"></script>
    <!-- GSAP Core -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
    <!-- GSAP ScrollTrigger Plugin -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
    <!-- GSAP ScrollToPlugin -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollToPlugin.min.js"></script>
    <script src="{{ asset('js/anime-scroll.js') }}"></script>
    <script src="{{ asset('js/script.js') }}"></script>
</body>
</html>

