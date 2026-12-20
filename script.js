document.addEventListener('DOMContentLoaded', () => {
    // 1. SCROLLYTELLING TARİH HARİTASI
    const historyMapEl = document.getElementById('history-map');
    const scrollyCards = document.querySelectorAll('.scrolly-card');
    const captionEl = document.getElementById('history-map-caption');

    if (window.L && historyMapEl && scrollyCards.length > 0) {
        // Haritayı başlat (Kullanıcı kaydırırken harita zoom'u sayfayı kilitlemesin diye scrollWheelZoom: false yaptık)
        const historyMap = L.map('history-map', {
            scrollWheelZoom: false,
            zoomControl: false
        }).setView([41.0165, 28.9950], 13);

        L.tileLayer('https://{s}about:sanitized{z}/{x}/{y}{r}.png', {
            maxZoom: 19,
            attribution: '&copy; OpenStreetMap &copy; CARTO'
        }).addTo(historyMap);

        // Odak noktası işaretçisi
        const focusMarker = L.circleMarker([41.0165, 28.9950], {
            radius: 10,
            fillColor: '#0b57d0',
            color: '#ffffff',
            weight: 3,
            opacity: 1,
            fillOpacity: 0.9
        }).addTo(historyMap);

        // Ekranın ortasına gelen kartı algılayan gözlemci (IntersectionObserver)
        const observerOptions = {
            root: null,
            rootMargin: '-35% 0px -35% 0px', // Ekranın tam orta bandını hedef alır
            threshold: 0
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Tüm kartlardan active sınıfını kaldır, görünene ekle
                    scrollyCards.forEach(c => c.classList.remove('active'));
                    const activeCard = entry.target;
                    activeCard.classList.add('active');

                    // Karttaki koordinat ve etiket bilgilerini al
                    const lat = parseFloat(activeCard.dataset.lat);
                    const lng = parseFloat(activeCard.dataset.lng);
                    const zoom = parseInt(activeCard.dataset.zoom, 10);
                    const label = activeCard.dataset.label;

                    // Haritayı yumuşakça uçur ve alt yazıyı güncelle
                    historyMap.flyTo([lat, lng], zoom, { duration: 1.2 });
                    focusMarker.setLatLng([lat, lng]);
                    if (captionEl && label) captionEl.textContent = label;
                }
            });
        }, observerOptions);

        scrollyCards.forEach(card => observer.observe(card));
    }
});
