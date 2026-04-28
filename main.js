document.addEventListener('DOMContentLoaded', () => {
    // 1. Tus animaciones originales
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // 2. Lógica para el modal de la galería (Fondo negro y foto grande)
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImg');
    const closeModal = document.querySelector('.close-modal');

    document.addEventListener('click', function(e) {
        // Abrir imagen
        if (e.target.tagName === 'IMG' && e.target.closest('.gallery-item')) {
            if (modal && modalImg) {
                modal.classList.add('open');
                modalImg.src = e.target.src;
            }
        }
        // Cerrar modal al tocar la X o el fondo
        if (e.target.classList.contains('close-modal') || e.target === modal) {
            if (modal) modal.classList.remove('open');
        }
    });
});