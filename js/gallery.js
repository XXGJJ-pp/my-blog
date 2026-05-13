

const GalleryManager = (() => {
  
  

  const GALLERY_IMAGES = [
    {
      src: 'images/1.jpg',
      alt: '照片1',
      caption: '',
      date: ''
    },
    {
      src: 'images/2.jpg',
      alt: '照片2',
      caption: '',
      date: ''
    },
    {
      src: 'images/3.jpg',
      alt: '照片3',
      caption: '',
      date: ''
    }
  ];

  
  let currentIndex = 0;
  let lightboxEl = null;

  

  function createLightbox() {
    if (document.getElementById('lightbox')) return;

    lightboxEl = document.createElement('div');
    lightboxEl.id = 'lightbox';
    lightboxEl.className = 'lightbox';
    lightboxEl.innerHTML = `
      <button class="lightbox-close" aria-label="关闭灯箱">&times;</button>
      <button class="lightbox-nav lightbox-prev" aria-label="上一张" style="
        position:absolute;left:1rem;top:50%;transform:translateY(-50%);
        background:rgba(255,255,255,0.15);border:none;color:#fff;
        font-size:2rem;width:48px;height:48px;border-radius:50%;
        cursor:pointer;z-index:101;transition:background 0.2s;
      " onmouseover="this.style.background='rgba(255,255,255,0.3)'"
         onmouseout="this.style.background='rgba(255,255,255,0.15)'">
        <i class="fas fa-chevron-left"></i>
      </button>
      <button class="lightbox-nav lightbox-next" aria-label="下一张" style="
        position:absolute;right:1rem;top:50%;transform:translateY(-50%);
        background:rgba(255,255,255,0.15);border:none;color:#fff;
        font-size:2rem;width:48px;height:48px;border-radius:50%;
        cursor:pointer;z-index:101;transition:background 0.2s;
      " onmouseover="this.style.background='rgba(255,255,255,0.3)'"
         onmouseout="this.style.background='rgba(255,255,255,0.15)'">
        <i class="fas fa-chevron-right"></i>
      </button>
      <img src="" alt="" id="lightbox-img" />
    `;
    document.body.appendChild(lightboxEl);

    
    lightboxEl.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
    lightboxEl.querySelector('.lightbox-prev').addEventListener('click', prevImage);
    lightboxEl.querySelector('.lightbox-next').addEventListener('click', nextImage);
    lightboxEl.addEventListener('click', (e) => {
      
      if (e.target === lightboxEl) closeLightbox();
    });
  }

  

  function renderGallery() {
    const grid = document.getElementById('gallery-grid');
    if (!grid) return;

    grid.innerHTML = '';

    GALLERY_IMAGES.forEach((img, index) => {
      const item = document.createElement('div');
      item.className = 'gallery-item fade-in';
      item.setAttribute('data-index', index);
      item.innerHTML = `
        <img
          src="${img.src}"
          alt="${img.alt}"
          loading="lazy"
        />
        <div class="gallery-overlay">
          <p style="margin:0;font-weight:600;">${img.caption}</p>
          ${img.date ? `<p style="margin:0.2rem 0 0;font-size:0.75rem;opacity:0.8;">${img.date}</p>` : ''}
        </div>
      `;
      item.addEventListener('click', () => openLightbox(index));
      grid.appendChild(item);
    });
  }

  

  function openLightbox(index) {
    if (!lightboxEl) createLightbox();
    currentIndex = index;
    updateLightboxImage();
    lightboxEl.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  

  function closeLightbox() {
    if (!lightboxEl) return;
    lightboxEl.classList.remove('active');
    document.body.style.overflow = '';
  }

  
  function updateLightboxImage() {
    const img = document.getElementById('lightbox-img');
    if (!img) return;
    const data = GALLERY_IMAGES[currentIndex];
    img.src = data.src;
    img.alt = data.alt;
  }

  
  function prevImage() {
    currentIndex = (currentIndex - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length;
    updateLightboxImage();
  }

  function nextImage() {
    currentIndex = (currentIndex + 1) % GALLERY_IMAGES.length;
    updateLightboxImage();
  }

  

  function handleKeyboard(e) {
    if (!lightboxEl || !lightboxEl.classList.contains('active')) return;
    switch (e.key) {
      case 'Escape':
        closeLightbox();
        break;
      case 'ArrowLeft':
        prevImage();
        break;
      case 'ArrowRight':
        nextImage();
        break;
    }
  }

  

  function init() {
    createLightbox();
    renderGallery();
    document.addEventListener('keydown', handleKeyboard);
  }

  
  return {
    init,
    getImages: () => GALLERY_IMAGES,
    addImage: (imgData) => {
      GALLERY_IMAGES.push(imgData);
      renderGallery();
    }
  };
})();

document.addEventListener('DOMContentLoaded', () => {
  GalleryManager.init();
});
