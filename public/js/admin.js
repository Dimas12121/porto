let currentSection = 'gallery';
let editingId = null;

document.addEventListener('DOMContentLoaded', () => {
    loadAllData();
    setupNavigation();
    setupImageUpload();
});

function setupImageUpload() {
    const imageInput = document.getElementById('itemImage');
    const imagePreview = document.getElementById('imagePreview');
    
    imageInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            // Validasi ukuran file maksimum 15MB
            const maxSize = 15 * 1024 * 1024; // 15MB in bytes
            if (file.size > maxSize) {
                alert('Image size should be less than 15MB');
                imageInput.value = '';
                imagePreview.innerHTML = '';
                imagePreview.classList.remove('active');
                return;
            }
            
            // Validasi tipe file
            const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
            if (!validTypes.includes(file.type)) {
                alert('Please upload a valid image file (JPEG, PNG, GIF, or WebP)');
                imageInput.value = '';
                imagePreview.innerHTML = '';
                imagePreview.classList.remove('active');
                return;
            }
            
            // Tampilkan ukuran file
            const fileSizeMB = (file.size / (1024 * 1024)).toFixed(2);
            console.log(`File size: ${fileSizeMB}MB`);
            
            const reader = new FileReader();
            reader.onload = (event) => {
                imagePreview.innerHTML = `
                    <img src="${event.target.result}" alt="Preview">
                    <p style="font-size: 0.875rem; color: rgba(255,255,255,0.6); margin-top: 0.5rem;">
                        ${file.name} (${fileSizeMB}MB)
                    </p>
                `;
                imagePreview.classList.add('active');
            };
            reader.readAsDataURL(file);
        }
    });
}

function setupNavigation() {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            const section = item.getAttribute('data-section');
            switchSection(section);
        });
    });
}

function switchSection(section) {
    currentSection = section;
    
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('data-section') === section) {
            item.classList.add('active');
        }
    });
    
    document.querySelectorAll('.content-section').forEach(sec => {
        sec.classList.remove('active');
    });
    document.getElementById(section + 'Section').classList.add('active');
    
    const titles = {
        gallery: 'Gallery Management',
        project: 'Project Management',
        certificate: 'Certificate Management',
        testimonial: 'Testimonial Management'
    };
    document.getElementById('sectionTitle').textContent = titles[section];
    
    // Hide/show add button for testimonials
    const addButton = document.querySelector('.btn-add');
    if (section === 'testimonial') {
        addButton.style.display = 'none';
    } else {
        addButton.style.display = 'flex';
    }
    
    // Show/hide link field for certificates
    const linkGroup = document.getElementById('linkGroup');
    if (linkGroup) {
        linkGroup.style.display = (section === 'certificate' || section === 'project') ? 'block' : 'none';
        
        // Update labels based on section
        const linkLabel = linkGroup.querySelector('label');
        const linkInput = document.getElementById('itemLink');
        const linkSmall = linkGroup.querySelector('small');
        
        if (section === 'project') {
            linkLabel.textContent = 'Project URL (GitHub/Live Demo)';
            linkInput.placeholder = 'https://github.com/... or https://demo.com';
            if (linkSmall) linkSmall.style.display = 'none';
        } else {
            linkLabel.textContent = 'Google Drive Image Link';
            linkInput.placeholder = 'https://drive.google.com/file/d/...';
            if (linkSmall) linkSmall.style.display = 'block';
        }
    }
}

async function loadAllData() {
    await loadGallery();
    await loadProjects();
    await loadCertificates();
    await loadTestimonials();
}

async function loadGallery() {
    try {
        const response = await fetch(`${API_URL}/portfolio/gallery`);
        const data = await response.json();
        const grid = document.getElementById('galleryGrid');
        
        if (data.length === 0) {
            grid.innerHTML = '<p style="color: rgba(255,255,255,0.5); grid-column: 1/-1; text-align: center; padding: 3rem;">No gallery items yet.</p>';
            return;
        }
        
        grid.innerHTML = data.map(item => {
            // Check if image is a URL or a storage path
            const isImageUrl = item.image && item.image.startsWith('http');
            const imageUrl = isImageUrl ? item.image : `${STORAGE_URL}/${item.image}`;
            
            return `
                <div class="item-card">
                    <img src="${imageUrl}" alt="${item.title}" class="item-image" onerror="this.src='https://via.placeholder.com/400x300?text=Image+Not+Found'">
                    <div class="item-content">
                        <h3 class="item-title">${item.title}</h3>
                        <p class="item-desc">${item.desc || ''}</p>
                        <div class="item-actions">
                            <button class="btn-edit" onclick="editItem('gallery', ${item.id})">Edit</button>
                            <button class="btn-delete" onclick="deleteItem('gallery', ${item.id})">Delete</button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    } catch (error) {
        console.error('Error loading gallery:', error);
    }
}

async function loadProjects() {
    try {
        const response = await fetch(`${API_URL}/portfolio/project`);
        const data = await response.json();
        const grid = document.getElementById('projectGrid');
        
        if (data.length === 0) {
            grid.innerHTML = '<p style="color: rgba(255,255,255,0.5); grid-column: 1/-1; text-align: center; padding: 3rem;">No projects yet.</p>';
            return;
        }
        
        grid.innerHTML = data.map(item => {
            // Check if image is a URL or a storage path
            const isImageUrl = item.image && item.image.startsWith('http');
            const imageUrl = isImageUrl ? item.image : `${STORAGE_URL}/${item.image}`;
            
            const linkBadge = item.link ? `<a href="${item.link}" target="_blank" style="font-size: 0.75rem; color: #4ade80; margin-top: 0.5rem; display: block; text-decoration: none;">🔗 View Project</a>` : '';
            
            return `
                <div class="item-card">
                    <img src="${imageUrl}" alt="${item.title}" class="item-image" onerror="this.src='https://via.placeholder.com/400x300?text=Image+Not+Found'">
                    <div class="item-content">
                        <h3 class="item-title">${item.title}</h3>
                        <p class="item-desc">${item.desc || ''}</p>
                        ${linkBadge}
                        <div class="item-actions">
                            <button class="btn-edit" onclick="editItem('project', ${item.id})">Edit</button>
                            <button class="btn-delete" onclick="deleteItem('project', ${item.id})">Delete</button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    } catch (error) {
        console.error('Error loading projects:', error);
    }
}

async function loadCertificates() {
    try {
        const response = await fetch(`${API_URL}/portfolio/certificate`);
        const data = await response.json();
        const grid = document.getElementById('certificateGrid');
        
        console.log('Certificate data:', data); // Debug log
        
        if (data.length === 0) {
            grid.innerHTML = '<p style="color: rgba(255,255,255,0.5); grid-column: 1/-1; text-align: center; padding: 3rem;">No certificates yet.</p>';
            return;
        }
        
        grid.innerHTML = data.map(item => {
            // Check if image is a URL (Google Drive link) or a storage path
            const isImageUrl = item.image && item.image.startsWith('http');
            const imageUrl = isImageUrl ? item.image : `${STORAGE_URL}/${item.image}`;
            const linkBadge = item.link ? '<span style="font-size: 0.75rem; color: #4ade80; margin-top: 0.5rem; display: block;">🔗 Has Google Drive Link</span>' : '';
            
            console.log('Certificate item:', item.title, 'Image URL:', imageUrl); // Debug log
            
            return `
                <div class="item-card">
                    <img src="${imageUrl}" alt="${item.title}" class="item-image" onerror="this.src='https://via.placeholder.com/400x300?text=Image+Not+Found'; console.error('Failed to load image:', '${imageUrl}');">
                    <div class="item-content">
                        <h3 class="item-title">${item.title}</h3>
                        <p class="item-desc">${item.desc || ''}</p>
                        ${linkBadge}
                        <div class="item-actions">
                            <button class="btn-edit" onclick="editItem('certificate', ${item.id})">Edit</button>
                            <button class="btn-delete" onclick="deleteItem('certificate', ${item.id})">Delete</button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    } catch (error) {
        console.error('Error loading certificates:', error);
    }
}

async function loadTestimonials() {
    try {
        const response = await fetch(`${API_URL}/testimonials/all`);
        const data = await response.json();
        const grid = document.getElementById('testimonialGrid');
        
        if (data.length === 0) {
            grid.innerHTML = '<p style="color: rgba(255,255,255,0.5); text-align: center; padding: 3rem;">No testimonials yet.</p>';
            return;
        }
        
        grid.innerHTML = data.map(item => {
            const stars = '⭐'.repeat(item.rating);
            const statusBadge = item.approved 
                ? '<span class="status-badge approved">✓ Approved</span>' 
                : '<span class="status-badge pending">⏳ Pending</span>';
            
            return `
                <div class="testimonial-item ${item.approved ? 'approved' : 'pending'}">
                    <div class="testimonial-header">
                        <div class="testimonial-author-info">
                            <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(item.name)}&background=random&color=fff" alt="${item.name}" class="testimonial-avatar">
                            <div>
                                <h3>${item.name}</h3>
                                <p>${item.position}</p>
                            </div>
                        </div>
                        ${statusBadge}
                    </div>
                    <div class="testimonial-rating">${stars}</div>
                    <p class="testimonial-text">"${item.text}"</p>
                    <div class="testimonial-actions">
                        ${!item.approved ? `<button class="btn-approve" onclick="approveTestimonial(${item.id})">Approve</button>` : ''}
                        <button class="btn-delete" onclick="deleteTestimonial(${item.id})">Delete</button>
                    </div>
                </div>
            `;
        }).join('');
    } catch (error) {
        console.error('Error loading testimonials:', error);
    }
}

async function approveTestimonial(id) {
    try {
        const response = await fetch(`${API_URL}/testimonials/${id}/approve`, {
            method: 'POST',
            headers: {
                'X-CSRF-TOKEN': CSRF_TOKEN,
                'Content-Type': 'application/json'
            }
        });
        
        if (response.ok) {
            alert('Testimonial approved successfully!');
            await loadTestimonials();
        } else {
            alert('Error approving testimonial');
        }
    } catch (error) {
        console.error('Error approving testimonial:', error);
        alert('Error approving testimonial');
    }
}

async function deleteTestimonial(id) {
    if (!confirm('Are you sure you want to delete this testimonial?')) return;
    
    try {
        const response = await fetch(`${API_URL}/testimonials/${id}`, {
            method: 'DELETE',
            headers: {
                'X-CSRF-TOKEN': CSRF_TOKEN
            }
        });
        
        if (response.ok) {
            alert('Testimonial deleted successfully!');
            await loadTestimonials();
        } else {
            alert('Error deleting testimonial');
        }
    } catch (error) {
        console.error('Error deleting testimonial:', error);
        alert('Error deleting testimonial');
    }
}

function openAddModal() {
    editingId = null;
    document.getElementById('modalTitle').textContent = 'Add New Item';
    document.getElementById('itemForm').reset();
    document.getElementById('imagePreview').classList.remove('active');
    document.getElementById('imagePreview').innerHTML = '';
    document.getElementById('itemLink').value = '';
    
    // Show/hide link field and adjust image requirement based on current section
    const linkGroup = document.getElementById('linkGroup');
    const imageGroup = document.getElementById('imageGroup');
    const imageInput = document.getElementById('itemImage');
    
    if (currentSection === 'certificate' || currentSection === 'project') {
        if (linkGroup) {
            linkGroup.style.display = 'block';
            const linkLabel = linkGroup.querySelector('label');
            const linkInput = document.getElementById('itemLink');
            const linkSmall = linkGroup.querySelector('small');
            
            if (currentSection === 'project') {
                linkLabel.textContent = 'Project URL (GitHub/Live Demo)';
                linkInput.placeholder = 'https://github.com/... or https://demo.com';
                if (linkSmall) linkSmall.style.display = 'none';
            } else {
                linkLabel.textContent = 'Google Drive Image Link';
                linkInput.placeholder = 'https://drive.google.com/file/d/...';
                if (linkSmall) linkSmall.style.display = 'block';
            }
        }
        
        if (currentSection === 'certificate') {
            if (imageGroup) {
                const label = imageGroup.querySelector('label');
                if (label) label.textContent = 'Image (Optional - if not using Google Drive link)';
            }
            imageInput.removeAttribute('required');
        } else {
            // Projects still need an image
            if (imageGroup) {
                const label = imageGroup.querySelector('label');
                if (label) label.textContent = 'Image';
            }
            imageInput.setAttribute('required', 'required');
        }
    } else {
        if (linkGroup) linkGroup.style.display = 'none';
        if (imageGroup) {
            const label = imageGroup.querySelector('label');
            if (label) label.textContent = 'Image';
        }
        imageInput.setAttribute('required', 'required');
    }
    
    document.getElementById('itemModal').classList.add('active');
}

async function editItem(section, id) {
    editingId = id;
    currentSection = section;
    
    try {
        const response = await fetch(`${API_URL}/portfolio/${section}`);
        const data = await response.json();
        const item = data.find(i => i.id === id);
        
        if (!item) {
            alert('Item not found');
            return;
        }
        
        document.getElementById('modalTitle').textContent = 'Edit Item';
        document.getElementById('itemTitle').value = item.title;
        document.getElementById('itemDesc').value = item.desc || '';
        document.getElementById('itemLink').value = item.link || '';
        
        // Show/hide link field based on section
        const linkGroup = document.getElementById('linkGroup');
        const imageGroup = document.getElementById('imageGroup');
        
        if (linkGroup) {
            linkGroup.style.display = (section === 'certificate' || section === 'project') ? 'block' : 'none';
            
            const linkLabel = linkGroup.querySelector('label');
            const linkInput = document.getElementById('itemLink');
            const linkSmall = linkGroup.querySelector('small');
            
            if (section === 'project') {
                linkLabel.textContent = 'Project URL (GitHub/Live Demo)';
                linkInput.placeholder = 'https://github.com/... or https://demo.com';
                if (linkSmall) linkSmall.style.display = 'none';
            } else {
                linkLabel.textContent = 'Google Drive Image Link';
                linkInput.placeholder = 'https://drive.google.com/file/d/...';
                if (linkSmall) linkSmall.style.display = 'block';
            }
        }
        
        if (section === 'certificate' && imageGroup) {
            const label = imageGroup.querySelector('label');
            if (label) label.textContent = 'Image (Optional - if not using Google Drive link)';
        } else if (imageGroup) {
            const label = imageGroup.querySelector('label');
            if (label) label.textContent = 'Image';
        }
        
        // Check if image is a URL (Google Drive link) or a storage path
        const isImageUrl = item.image && item.image.startsWith('http');
        const imageUrl = isImageUrl ? item.image : (item.image ? `${STORAGE_URL}/${item.image}` : '');
        
        const imagePreview = document.getElementById('imagePreview');
        if (imageUrl) {
            imagePreview.innerHTML = `<img src="${imageUrl}" alt="Preview">`;
            imagePreview.classList.add('active');
        } else {
            imagePreview.innerHTML = '';
            imagePreview.classList.remove('active');
        }
        
        document.getElementById('itemImage').removeAttribute('required');
        document.getElementById('itemModal').classList.add('active');
    } catch (error) {
        console.error('Error loading item:', error);
        alert('Error loading item');
    }
}

async function deleteItem(section, id) {
    if (!confirm('Are you sure?')) return;
    
    try {
        const response = await fetch(`${API_URL}/portfolio/${id}`, {
            method: 'DELETE',
            headers: {
                'X-CSRF-TOKEN': CSRF_TOKEN
            }
        });
        
        if (response.ok) {
            alert('Deleted successfully!');
            await loadAllData();
        } else {
            alert('Error deleting item');
        }
    } catch (error) {
        console.error('Error deleting item:', error);
        alert('Error deleting item');
    }
}

function closeModal() {
    document.getElementById('itemModal').classList.remove('active');
    document.getElementById('itemForm').reset();
    document.getElementById('imagePreview').classList.remove('active');
    document.getElementById('imagePreview').innerHTML = '';
    document.getElementById('itemImage').setAttribute('required', 'required');
    editingId = null;
}

document.getElementById('itemForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const title = document.getElementById('itemTitle').value;
    const desc = document.getElementById('itemDesc').value;
    const link = document.getElementById('itemLink').value;
    const imageFile = document.getElementById('itemImage').files[0];
    
    // Validation: For certificate, either link or image must be provided
    if (currentSection === 'certificate') {
        if (!editingId && !link && !imageFile) {
            alert('Please provide either a Google Drive link or upload an image');
            return;
        }
    } else {
        if (!editingId && !imageFile) {
            alert('Please select an image');
            return;
        }
    }
    
    const formData = new FormData();
    formData.append('title', title);
    formData.append('desc', desc);
    formData.append('type', currentSection);
    if (link) {
        formData.append('link', link);
    }
    if (imageFile) {
        formData.append('image', imageFile);
    }
    
    try {
        let url = `${API_URL}/portfolio`;
        if (editingId) {
            url = `${API_URL}/portfolio/${editingId}`;
        }
        
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'X-CSRF-TOKEN': CSRF_TOKEN
            },
            body: formData
        });
        
        if (response.ok) {
            alert('Saved successfully!');
            closeModal();
            await loadAllData();
        } else {
            const error = await response.json();
            alert('Error: ' + (error.message || 'Failed to save'));
        }
    } catch (error) {
        console.error('Error saving item:', error);
        alert('Error saving item');
    }
});

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
        
        fetch('/admin/logout', {
            method: 'POST',
            headers: {
                'X-CSRF-TOKEN': csrfToken,
                'Accept': 'application/json'
            }
        })
        .then(() => {
            window.location.href = '/';
        })
        .catch(error => {
            console.error('Logout error:', error);
            window.location.href = '/';
        });
    }
}

document.getElementById('itemModal').addEventListener('click', (e) => {
    if (e.target.id === 'itemModal') closeModal();
});
