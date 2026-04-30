// ── Nomor WhatsApp (ganti sesuai nomormu) ──
const WA_NUMBER = '6281284418997';

// ── Fade-up on scroll ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// ── Order via WhatsApp ──
function orderWA(item) {
  const msg = encodeURIComponent(
    'Halo Kopi Liter! Saya mau pesan:\n\n' + item + '\n\nMohon konfirmasi ya 🙏'
  );
  window.open('https://wa.me/' + WA_NUMBER + '?text=' + msg, '_blank');
}