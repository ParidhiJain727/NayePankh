export function initGalleryLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const lightboxCounter = document.getElementById('lightbox-counter');

  if (!galleryItems.length || !lightbox) return;

  let currentIndex = 0;
  const images = Array.from(galleryItems).map(item => ({
    src: item.querySelector('img').getAttribute('src'),
    alt: item.querySelector('img').getAttribute('alt'),
    caption: item.querySelector('p').innerText
  }));

  function updateLightbox(index) {
    currentIndex = index;
    lightboxImg.src = images[currentIndex].src;
    lightboxImg.alt = images[currentIndex].alt;
    if (lightboxCounter) {
      lightboxCounter.innerText = `${currentIndex + 1} / ${images.length}`;
    }
  }

  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
      updateLightbox(index);
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', () => {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    });
  }

  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      let prevIndex = currentIndex - 1;
      if (prevIndex < 0) prevIndex = images.length - 1;
      updateLightbox(prevIndex);
    });
  }

  if (lightboxNext) {
    lightboxNext.addEventListener('click', (e) => {
      e.stopPropagation();
      let nextIndex = currentIndex + 1;
      if (nextIndex >= images.length) nextIndex = 0;
      updateLightbox(nextIndex);
    });
  }

  // Close on outside click
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    
    if (e.key === 'Escape') {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    } else if (e.key === 'ArrowLeft') {
      let prevIndex = currentIndex - 1;
      if (prevIndex < 0) prevIndex = images.length - 1;
      updateLightbox(prevIndex);
    } else if (e.key === 'ArrowRight') {
      let nextIndex = currentIndex + 1;
      if (nextIndex >= images.length) nextIndex = 0;
      updateLightbox(nextIndex);
    }
  });
}
