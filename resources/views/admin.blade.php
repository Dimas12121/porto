<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>Admin Panel - Portfolio Manager</title>
    <link rel="stylesheet" href="{{ asset('css/admin.css') }}">
</head>
<body>
    <div class="admin-container">
        <!-- Sidebar -->
        <aside class="sidebar">
            <div class="sidebar-header">
                <h2>Admin Panel</h2>
                <p>Portfolio Manager</p>
            </div>
            <nav class="sidebar-nav">
                <button class="nav-item active" data-section="gallery">
                    <span class="icon">🖼️</span>
                    <span>Gallery</span>
                </button>
                <button class="nav-item" data-section="project">
                    <span class="icon">💼</span>
                    <span>Projects</span>
                </button>
                <button class="nav-item" data-section="certificate">
                    <span class="icon">🏆</span>
                    <span>Certificates</span>
                </button>
                <button class="nav-item" data-section="testimonial">
                    <span class="icon">💬</span>
                    <span>Testimonials</span>
                </button>
            </nav>
            <div class="sidebar-footer">
                <button class="logout-btn" onclick="logout()">
                    <span class="icon">🚪</span>
                    <span>Logout</span>
                </button>
            </div>
        </aside>

        <!-- Main Content -->
        <main class="main-content">
            <div class="content-header">
                <h1 id="sectionTitle">Gallery Management</h1>
                <button class="btn-add" onclick="openAddModal()">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="12" y1="8" x2="12" y2="16"></line>
                        <line x1="8" y1="12" x2="16" y2="12"></line>
                    </svg>
                    Add New
                </button>
            </div>

            <!-- Gallery Section -->
            <div id="gallerySection" class="content-section active">
                <div class="items-grid" id="galleryGrid"></div>
            </div>

            <!-- Project Section -->
            <div id="projectSection" class="content-section">
                <div class="items-grid" id="projectGrid"></div>
            </div>

            <!-- Certificate Section -->
            <div id="certificateSection" class="content-section">
                <div class="items-grid" id="certificateGrid"></div>
            </div>

            <!-- Testimonial Section -->
            <div id="testimonialSection" class="content-section">
                <div class="testimonials-list" id="testimonialGrid"></div>
            </div>
        </main>
    </div>

    <!-- Add/Edit Modal -->
    <div id="itemModal" class="modal">
        <div class="modal-content">
            <div class="modal-header">
                <h2 id="modalTitle">Add New Item</h2>
                <span class="modal-close" onclick="closeModal()">&times;</span>
            </div>
            <form id="itemForm" class="modal-body">
                <input type="hidden" id="itemId">
                <div class="form-group">
                    <label>Title</label>
                    <input type="text" id="itemTitle" required>
                </div>
                <div class="form-group">
                    <label>Description</label>
                    <textarea id="itemDesc" rows="3" required></textarea>
                </div>
                <div class="form-group" id="linkGroup">
                    <label>Google Drive Image Link</label>
                    <input type="url" id="itemLink" placeholder="https://drive.google.com/file/d/...">
                    <small style="color: rgba(255,255,255,0.6); font-size: 0.875rem; display: block; margin-top: 0.5rem;">
                        Paste Google Drive direct image link. Right click image → Copy image address
                    </small>
                </div>
                <div class="form-group" id="imageGroup">
                    <label>Image</label>
                    <input type="file" id="itemImage" accept="image/*" required>
                    <small style="color: rgba(255,255,255,0.6); font-size: 0.875rem; display: block; margin-top: 0.5rem;">
                        Maximum file size: 15MB. Supported formats: JPEG, PNG, GIF, WebP
                    </small>
                    <div id="imagePreview" class="image-preview"></div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn-cancel" onclick="closeModal()">Cancel</button>
                    <button type="submit" class="btn-save">Save</button>
                </div>
            </form>
        </div>
    </div>

    <script>
        const API_URL = '{{ url("/api") }}';
        const STORAGE_URL = '{{ asset("storage_link") }}';
        const CSRF_TOKEN = document.querySelector('meta[name="csrf-token"]').content;
    </script>
    <script src="{{ asset('js/admin.js') }}"></script>
</body>
</html>
