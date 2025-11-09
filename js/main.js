// Año dinámico
document.addEventListener('DOMContentLoaded', () => {
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Menú móvil
  const btn = document.getElementById('menuBtn');
  const nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', () => {
      nav.style.display = (nav.style.display === 'flex' || getComputedStyle(nav).display === 'flex') ? 'none' : 'flex';
    });
  }

  // Botón WhatsApp
  const wa = document.getElementById('waFloat');
  if (wa) {
    const phone = '573123314116'; // +57 3123314116
    const text = encodeURIComponent('Hola, deseo más información sobre servicios de JC PowerConnect.');
    wa.href = `https://wa.me/${phone}?text=${text}`;
  }
});
