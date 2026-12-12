// Mobile menu toggle
const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const iconMenu = document.getElementById('icon-menu');
const iconClose = document.getElementById('icon-close');
if (mobileBtn && mobileMenu) {
  mobileBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    iconMenu.classList.toggle('hidden');
    iconClose.classList.toggle('hidden');
  });
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      iconMenu.classList.remove('hidden');
      iconClose.classList.add('hidden');
    });
  });
}

// Image modal (matches React ImageModal component behavior)
function openImageModal(src, title) {
  const modal = document.getElementById('image-modal');
  const img = document.getElementById('image-modal-img');
  const titleEl = document.getElementById('image-modal-title');
  if (!modal || !img) return;
  img.src = src;
  if (titleEl) titleEl.textContent = title || '';
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}
function closeImageModal() {
  const modal = document.getElementById('image-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeImageModal(); });

// Smooth scroll to contact form (Contact page "Send Us a Message" button)
function scrollToForm() {
  const el = document.getElementById('contact-form');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
