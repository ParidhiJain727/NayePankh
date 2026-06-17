import { galleryImages } from '../data/gallery-images.js';
import { initGalleryLightbox } from '../utils/gallery-lightbox.js';

export function GalleryPage() {
  return `
    <header class="page-header">
      <div class="container reveal">
        <h1>Gallery</h1>
        <p>Glimpses of our field work, distribution drives, and events.</p>
      </div>
    </header>

    <section class="section">
      <div class="container">
        <!-- Filter Buttons (For UI representation. Actual filtering would need a bit more JS logic, kept simple here) -->
        <div class="gallery-filters reveal delay-100">
          <button class="gallery-filter-btn active" data-filter="all">All</button>
          <button class="gallery-filter-btn" data-filter="food">Food Drives</button>
          <button class="gallery-filter-btn" data-filter="education">Education</button>
          <button class="gallery-filter-btn" data-filter="health">Health & Hygiene</button>
          <button class="gallery-filter-btn" data-filter="events">Events</button>
        </div>

        <div class="gallery-grid">
          ${galleryImages.map((img, i) => `
            <div class="gallery-item reveal delay-${(i % 4) * 100}" data-category="${img.category}">
              <img src="${img.src}" alt="${img.caption}" loading="lazy" />
              <div class="gallery-item-overlay">
                <p>${img.caption}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- Lightbox Modal -->
    <div id="lightbox" class="lightbox">
      <div id="lightbox-close" class="lightbox-close">&times;</div>
      <div id="lightbox-prev" class="lightbox-nav lightbox-prev">&#10094;</div>
      <img id="lightbox-img" class="lightbox-img" src="" alt="Gallery Image" />
      <div id="lightbox-next" class="lightbox-nav lightbox-next">&#10095;</div>
      <div id="lightbox-counter" class="lightbox-counter"></div>
    </div>
  `;
}

GalleryPage.afterRender = () => {
  initGalleryLightbox();

  // Basic Filter Logic
  const filterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
          item.style.display = 'block';
          // Trigger reflow for animation
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.9)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300); // Wait for transition
        }
      });
    });
  });
};
