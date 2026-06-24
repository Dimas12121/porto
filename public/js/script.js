// Preloader Logic
function hidePreloader() {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        preloader.classList.add('hidden');
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500); // Wait for transition
    }
}

// Hide on Window Load (all assets ready)
window.addEventListener('load', () => {
    setTimeout(hidePreloader, 1000); // 1s delay instead of 2.5s
});

// Fallback: Hide after 5 seconds anyway in case something blocks the load event
setTimeout(hidePreloader, 5000);
    
    // Force play hero video
    const heroVideo = document.getElementById('heroVideo');
    if (heroVideo) {
        console.log('Video element found');
        console.log('Video src:', heroVideo.currentSrc);
        
        heroVideo.play().then(() => {
            console.log('Video playing successfully');
        }).catch(err => {
            console.log('Video autoplay failed:', err);
        });
        
        heroVideo.addEventListener('loadeddata', () => {
            console.log('Video loaded successfully');
        });
        
        heroVideo.addEventListener('error', (e) => {
            console.error('Video error:', e);
        });
    }

// Custom Cursor (handled by GSAP now, keeping as fallback)
const cursor = document.querySelector('.custom-cursor');
const cursorFollower = document.querySelector('.cursor-follower');

// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });
}

// Close menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu) navMenu.classList.remove('active');
        if (menuToggle) menuToggle.classList.remove('active');
    });
});

// Active Navigation
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Load Projects from Local API
async function loadProjects() {
    console.log('Loading projects from local API...');
    
    try {
        const [projectData, galleryData, certificateData] = await Promise.all([
            fetch(`${API_URL}/portfolio/project`).then(r => r.json()),
            fetch(`${API_URL}/portfolio/gallery`).then(r => r.json()),
            fetch(`${API_URL}/portfolio/certificate`).then(r => r.json())
        ]);
        
        console.log('Data loaded:', { 
            projects: projectData.length, 
            gallery: galleryData.length, 
            certificates: certificateData.length 
        });
        
        const projectGrid = document.getElementById('projectGrid');
        const galleryGrid = document.getElementById('galleryGrid');
        const certificateGrid = document.getElementById('certificateGrid');
        
        if (!projectGrid || !galleryGrid || !certificateGrid) {
            console.error('Grids not found!');
            return;
        }
        
        // Load Projects - NO DUMMY DATA
        if (projectData.length > 0) {
            projectGrid.innerHTML = projectData.map(project => {
                // Check if image is a URL or a storage path
                const isImageUrl = project.image && project.image.startsWith('http');
                const imageUrl = isImageUrl ? project.image : `${STORAGE_URL}/${project.image}`;
                
                console.log('Project:', project.title, 'Image URL:', imageUrl);
                
                return `
                    <a href="${project.link || '#'}" target="_blank" rel="noopener noreferrer" class="project-item" title="View project">
                        <div class="project-card">
                            <div class="project-card_form">
                                <img src="${imageUrl}" alt="${project.title}" onerror="this.src='https://via.placeholder.com/600x450?text=Project'">
                                <span>${project.title}</span>
                            </div>
                            <div class="project-card_data">
                                <div class="data">
                                    <div class="project-text">
                                        <label class="project-text_m">Project</label>
                                        <div class="project-cube project-text_s">
                                            <label class="project-side front">${project.desc || 'View Project'}</label>
                                            <label class="project-side top">🚀 Click to Open</label>
                                        </div>
                                    </div>
                                </div>
                                <span title="View Project">View</span>
                            </div>
                        </div>
                    </a>
                `;
            }).join('');
        } else {
            projectGrid.innerHTML = '<p style="color: rgba(255,255,255,0.5); text-align: center; grid-column: 1/-1;">No projects yet. Add projects from admin panel.</p>';
        }
        
        // Load Gallery - NO DUMMY DATA
        if (galleryData.length > 0) {
            galleryGrid.innerHTML = galleryData.map(item => {
                // Check if image is a URL or a storage path
                const isImageUrl = item.image && item.image.startsWith('http');
                const imageUrl = isImageUrl ? item.image : `${STORAGE_URL}/${item.image}`;
                
                console.log('Gallery:', item.title, 'Image URL:', imageUrl);
                
                return `
                    <div class="work-item">
                        <img src="${imageUrl}" alt="${item.title}" onerror="this.src='https://via.placeholder.com/600x450?text=Image+Not+Found'">
                        <div class="work-overlay">
                            <h3 class="work-title">${item.title}</h3>
                            <p class="work-category">${item.desc || ''}</p>
                        </div>
                    </div>
                `;
            }).join('');
        } else {
            galleryGrid.innerHTML = '<p style="color: rgba(255,255,255,0.5); text-align: center; grid-column: 1/-1;">No gallery items yet. Add gallery from admin panel.</p>';
        }
        
        // Load Certificates - NO DUMMY DATA
        if (certificateData.length > 0) {
            certificateGrid.innerHTML = certificateData.map(item => {
                // Check if image is a URL (Google Drive link) or a storage path
                const isImageUrl = item.image && item.image.startsWith('http');
                const imageUrl = isImageUrl ? item.image : `${STORAGE_URL}/${item.image}`;
                
                // Check if item has a separate link (for viewing certificate)
                const hasLink = item.link && item.link.trim() !== '';
                const linkUrl = hasLink ? item.link : imageUrl;
                
                console.log('Certificate:', item.title, 'Image URL:', imageUrl, 'Has Link:', hasLink);
                
                return `
                    <a href="${linkUrl}" target="_blank" rel="noopener noreferrer" class="certificate-item" title="Click to view certificate">
                        <div class="certificate-card">
                            <div class="certificate-card_form">
                                <img src="${imageUrl}" alt="${item.title}" onerror="this.src='https://via.placeholder.com/600x450?text=Certificate'">
                                <span>${item.title}</span>
                            </div>
                            <div class="certificate-card_data">
                                <div class="data">
                                    <div class="certificate-text">
                                        <label class="certificate-text_m">Certificate</label>
                                        <div class="certificate-cube certificate-text_s">
                                            <label class="certificate-side front">${item.desc || 'View Certificate'}</label>
                                            <label class="certificate-side top">🔗 Click to Open</label>
                                        </div>
                                    </div>
                                </div>
                                <span title="View Certificate">View</span>
                            </div>
                        </div>
                    </a>
                `;
            }).join('');
        } else {
            certificateGrid.innerHTML = '<p style="color: rgba(255,255,255,0.5); text-align: center; grid-column: 1/-1;">No certificates yet. Add certificates from admin panel.</p>';
        }
        
        // Initial animation for project grid
        setTimeout(() => {
            const items = projectGrid.querySelectorAll('.work-item');
            items.forEach((item, index) => {
                item.style.opacity = '0';
                item.style.transform = 'translateY(30px) scale(0.9)';
                
                setTimeout(() => {
                    item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0) scale(1)';
                }, index * 100);
            });
        }, 100);
        
    } catch (error) {
        console.error('Error loading projects:', error);
        // Show error message in grids
        const projectGrid = document.getElementById('projectGrid');
        const galleryGrid = document.getElementById('galleryGrid');
        const certificateGrid = document.getElementById('certificateGrid');
        
        if (projectGrid) projectGrid.innerHTML = '<p style="color: rgba(255,100,100,0.8); text-align: center; grid-column: 1/-1;">⚠️ Failed to load projects</p>';
        if (galleryGrid) galleryGrid.innerHTML = '<p style="color: rgba(255,100,100,0.8); text-align: center; grid-column: 1/-1;">⚠️ Failed to load gallery</p>';
        if (certificateGrid) certificateGrid.innerHTML = '<p style="color: rgba(255,100,100,0.8); text-align: center; grid-column: 1/-1;">⚠️ Failed to load certificates</p>';
    }
}

// Load Testimonials from Laravel API
async function loadTestimonials() {
    try {
        const response = await fetch(`${API_URL}/testimonials`);
        const testimonials = await response.json();
        
        const testimonialTrack = document.getElementById('testimonialMarqueeTrack');
        if (!testimonialTrack) return;
        
        // Default testimonials if empty
        const defaultTestimonials = [
            {
                name: 'Budi Santoso',
                position: 'CEO, PT Digital Nusantara',
                rating: 5,
                text: 'Dimas sangat profesional dalam mengerjakan website perusahaan kami. Hasil kerjanya melampaui ekspektasi dan tepat waktu. Highly recommended!'
            },
            {
                name: 'Rina Wijaya',
                position: 'Marketing Manager, Tokopedia',
                rating: 5,
                text: 'Bekerja dengan Dimas sangat menyenangkan. Dia memahami kebutuhan bisnis kami dan memberikan solusi yang tepat. Website yang dibuatnya sangat user-friendly.'
            },
            {
                name: 'Ahmad Fauzi',
                position: 'Product Owner, Gojek',
                rating: 5,
                text: 'Developer yang sangat kompeten! Dimas berhasil mengimplementasikan fitur-fitur kompleks dengan clean code. Pasti akan bekerja sama lagi di project berikutnya.'
            }
        ];
        
        const testimonialsToShow = testimonials.length > 0 ? testimonials : defaultTestimonials;
        
        // Create testimonial cards HTML
        const testimonialCards = testimonialsToShow.map(testimonial => {
            const stars = '⭐'.repeat(testimonial.rating);
            return `
                <div class="testimonial-card">
                    <div class="testimonial-stars">${stars}</div>
                    <p class="testimonial-text">"${testimonial.text}"</p>
                    <div class="testimonial-author">
                        <div class="author-avatar">
                            <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(testimonial.name)}&background=random&color=fff" alt="${testimonial.name}">
                        </div>
                        <div class="author-info">
                            <h4>${testimonial.name}</h4>
                            <p>${testimonial.position}</p>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
        
        // Duplicate cards for seamless loop (show 2 sets)
        testimonialTrack.innerHTML = testimonialCards + testimonialCards;
        
    } catch (error) {
        console.error('Error loading testimonials:', error);
    }
}

// Work Tabs Functionality with Smooth Animation
document.addEventListener('DOMContentLoaded', () => {
    const workTabsContainer = document.querySelector('.work-tabs');
    
    if (!workTabsContainer) return;
    
    workTabsContainer.addEventListener('click', (e) => {
        const clickedTab = e.target.closest('.work-tab');
        if (!clickedTab) return;
        
        const clickedTabType = clickedTab.getAttribute('data-tab');
        const allTabs = Array.from(workTabsContainer.querySelectorAll('.work-tab'));
        const clickedIndex = allTabs.indexOf(clickedTab);
        
        // Reorder tabs if not center with animation
        if (clickedIndex !== 1) {
            // Get positions before reorder
            const positions = allTabs.map(tab => ({
                tab: tab,
                rect: tab.getBoundingClientRect()
            }));
            
            let newOrder;
            if (clickedIndex === 0) {
                newOrder = [allTabs[1], allTabs[0], allTabs[2]];
            } else {
                newOrder = [allTabs[0], allTabs[2], allTabs[1]];
            }
            
            // Disable transitions temporarily
            allTabs.forEach(tab => {
                tab.style.transition = 'none';
            });
            
            // Reorder DOM
            allTabs.forEach(tab => tab.remove());
            newOrder.forEach(tab => workTabsContainer.appendChild(tab));
            
            // Get new positions
            const newPositions = newOrder.map(tab => ({
                tab: tab,
                rect: tab.getBoundingClientRect()
            }));
            
            // Animate from old to new positions
            newOrder.forEach((tab, index) => {
                const oldPos = positions.find(p => p.tab === tab).rect;
                const newPos = newPositions[index].rect;
                
                const deltaX = oldPos.left - newPos.left;
                const deltaY = oldPos.top - newPos.top;
                
                // Set initial position (old position)
                tab.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(${index === 1 ? 0.8 : 0.8})`;
                tab.style.opacity = '0.6';
                
                // Force reflow
                tab.offsetHeight;
                
                // Enable transitions
                tab.style.transition = 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
                
                // Animate to new position
                requestAnimationFrame(() => {
                    tab.style.transform = `translate(0, 0) scale(${index === 1 ? 1 : 0.8})`;
                    tab.style.opacity = index === 1 ? '1' : '0.6';
                });
            });
            
            // Update active state after animation
            setTimeout(() => {
                workTabsContainer.querySelectorAll('.work-tab').forEach(t => {
                    t.classList.remove('active');
                    t.style.transition = '';
                    t.style.transform = '';
                    t.style.opacity = '';
                });
                newOrder[1].classList.add('active');
            }, 600);
        } else {
            allTabs.forEach(t => t.classList.remove('active'));
            clickedTab.classList.add('active');
        }
        
        switchTabContent(clickedTabType);
    });
    
    // Load data
    loadProjects();
    loadTestimonials();
});

function switchTabContent(tabType) {
    const galleryGrid = document.getElementById('galleryGrid');
    const projectGrid = document.getElementById('projectGrid');
    const certificateGrid = document.getElementById('certificateGrid');
    
    if (!galleryGrid || !projectGrid || !certificateGrid) return;
    
    [galleryGrid, projectGrid, certificateGrid].forEach(grid => {
        grid.style.display = 'none';
        grid.style.opacity = '0';
    });
    
    let targetGrid;
    if (tabType === 'gallery') {
        targetGrid = galleryGrid;
    } else if (tabType === 'project') {
        targetGrid = projectGrid;
    } else if (tabType === 'certificate') {
        targetGrid = certificateGrid;
    }
    
    if (targetGrid) {
        targetGrid.style.display = 'grid';
        setTimeout(() => {
            targetGrid.style.transition = 'opacity 0.5s ease';
            targetGrid.style.opacity = '1';
            
            const items = targetGrid.querySelectorAll('.work-item');
            items.forEach((item, index) => {
                item.style.opacity = '0';
                item.style.transform = 'translateY(20px)';
                
                setTimeout(() => {
                    item.style.transition = 'all 0.5s ease';
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                }, index * 100);
            });
        }, 50);
    }
}

// Contact Form
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your message! I will get back to you soon.');
        contactForm.reset();
    });
}

// Smooth Scroll - Now handled by GSAP
// Keeping this as fallback for browsers without GSAP

// Scroll Animations - Now handled by GSAP ScrollTrigger
// Keeping IntersectionObserver as fallback

// Admin Login Functions
function showAdminLogin() {
    document.getElementById('adminLoginModal').style.display = 'flex';
    document.getElementById('adminPassword').focus();
}

function closeAdminLogin() {
    document.getElementById('adminLoginModal').style.display = 'none';
    document.getElementById('adminPassword').value = '';
    document.getElementById('adminError').style.display = 'none';
}

function checkAdminPassword() {
    const password = document.getElementById('adminPassword').value;
    const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
    
    // Show loading state
    const loginButton = event.target || document.querySelector('#adminLoginModal button');
    const originalText = loginButton?.textContent;
    if (loginButton) loginButton.textContent = 'Logging in...';
    
    // Send login request to server
    fetch('/admin/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRF-TOKEN': csrfToken,
            'Accept': 'application/json'
        },
        body: JSON.stringify({ password: password })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            // Redirect to admin page
            window.location.href = data.redirect || '/admin';
        } else {
            // Show error
            document.getElementById('adminError').style.display = 'block';
            document.getElementById('adminPassword').value = '';
            
            if (loginButton) loginButton.textContent = originalText;
            
            setTimeout(() => {
                document.getElementById('adminError').style.display = 'none';
            }, 2000);
        }
    })
    .catch(error => {
        console.error('Login error:', error);
        document.getElementById('adminError').textContent = 'Login failed. Please try again.';
        document.getElementById('adminError').style.display = 'block';
        
        if (loginButton) loginButton.textContent = originalText;
        
        setTimeout(() => {
            document.getElementById('adminError').style.display = 'none';
            document.getElementById('adminError').textContent = 'Wrong password!';
        }, 2000);
    });
}

document.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && document.getElementById('adminLoginModal').style.display === 'flex') {
        checkAdminPassword();
    }
});

// Testimonial Form Functions
function toggleTestimonialForm() {
    const formContainer = document.getElementById('testimonialFormContainer');
    if (formContainer.style.display === 'none') {
        formContainer.style.display = 'block';
        formContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else {
        formContainer.style.display = 'none';
    }
}

// Handle Testimonial Form Submission
document.addEventListener('DOMContentLoaded', () => {
    const testimonialForm = document.getElementById('testimonialForm');
    if (testimonialForm) {
        testimonialForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const name = document.getElementById('testimonialName').value;
            const position = document.getElementById('testimonialPosition').value;
            const rating = document.querySelector('input[name="rating"]:checked')?.value;
            const text = document.getElementById('testimonialText').value;
            
            if (!rating) {
                alert('Please select a rating');
                return;
            }
            
            try {
                // Get CSRF token
                const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
                
                // Submit to API
                const response = await fetch(`${API_URL}/testimonials`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-CSRF-TOKEN': csrfToken,
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        name: name,
                        position: position,
                        rating: parseInt(rating),
                        text: text
                    })
                });
                
                const result = await response.json();
                
                if (response.ok) {
                    // Show success message
                    alert('Thank you for your testimonial! 🎉\nIt will be visible after admin approval.');
                    
                    // Reset form and hide
                    testimonialForm.reset();
                    toggleTestimonialForm();
                } else {
                    alert('Error submitting testimonial. Please try again.');
                }
            } catch (error) {
                console.error('Error submitting testimonial:', error);
                alert('Error submitting testimonial. Please try again.');
            }
        });
    }
});
