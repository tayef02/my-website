// ── Mobile menu ───────────────────────────────────────────────────────────
const navToggle = document.querySelector('.nav-toggle');
const navLinks  = document.querySelector('.nav-links');
navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
  navToggle.textContent = open ? '✕' : '☰';
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
  navToggle.setAttribute('aria-expanded', false);
  navToggle.textContent = '☰';
}));

// ── Contact Form (Formspree) ──────────────────────────────────────────────
document.getElementById('fs-form').addEventListener('submit', async function (e) {
  e.preventDefault();

  const btn     = document.getElementById('sendBtn');
  const success = document.getElementById('fs-success');
  const error   = document.getElementById('fs-error');

  btn.textContent = 'Sending…';
  btn.disabled    = true;
  success.style.display = 'none';
  error.style.display   = 'none';

  try {
    const response = await fetch(this.action, {
      method:  'POST',
      body:    new FormData(this),
      headers: { 'Accept': 'application/json' }
    });

    if (response.ok) {
      success.style.display = 'block';
      this.reset();
    } else {
      error.style.display = 'block';
    }
  } catch {
    error.style.display = 'block';
  }

  btn.textContent = 'Send Message';
  btn.disabled    = false;
});

// ── Certificates: show all / show less ────────────────────────────────────
const certToggle = document.querySelector('.cert-toggle');
if (certToggle) {
  const certGrid = document.querySelector('.cert-grid');
  const label = certToggle.textContent;
  certToggle.addEventListener('click', () => {
    const open = certGrid.classList.toggle('show-all');
    certToggle.setAttribute('aria-expanded', open);
    certToggle.textContent = open ? 'Show less' : label;
  });
}
