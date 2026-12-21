document.addEventListener('DOMContentLoaded', () => {
    // --- 1. M3 GALERİ PENCERESİ YÖNETİMİ ---
    const galleryModal = document.getElementById('m3-gallery-modal');
    const galleryTitle = document.getElementById('gallery-modal-title');
    const galleryGrid = document.getElementById('gallery-modal-grid');
    const closeGalleryBtn = document.getElementById('close-gallery-btn');

    document.querySelectorAll('.gallery-trigger-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const images = btn.dataset.gallery.split(',').map(item => item.trim());
            const title = btn.dataset.title || 'Arşiv Galerisi';

            galleryTitle.textContent = title;
            galleryGrid.innerHTML = images
                .map(src => `<img src="${src}" alt="${title}" loading="lazy">`)
                .join('');

            galleryModal.classList.add('open');
        });
    });

    const closeModal = () => galleryModal.classList.remove('open');

    if (closeGalleryBtn) closeGalleryBtn.addEventListener('click', closeModal);
    if (galleryModal) {
        galleryModal.addEventListener('click', (e) => {
            if (e.target === galleryModal) closeModal();
        });
    }
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && galleryModal && galleryModal.classList.contains('open')) closeModal();
    });

    // --- 2. SCROLLYTELLING TARİHSEL GÖRSEL VE KART TAKİBİ ---
    const scrollyCards = document.querySelectorAll('.scrolly-card');
    const captionEl = document.getElementById('history-map-caption');

    if (scrollyCards.length > 0) {
        const observerOptions = {
            root: null,
            rootMargin: '-35% 0px -35% 0px',
            threshold: 0
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Aktif kartı güncelle
                    scrollyCards.forEach(c => c.classList.remove('active'));
                    const activeCard = entry.target;
                    activeCard.classList.add('active');

                    // Varsa fotoğraf altyazısını/dönem etiketini güncelle
                    const label = activeCard.dataset.label;
                    if (captionEl && label) {
                        captionEl.textContent = label;
                    }
                }
            });
        }, observerOptions);

        scrollyCards.forEach(card => observer.observe(card));
    }
});
