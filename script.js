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

// ── Projects: workflows / websites tabs ───────────────────────────────────
const tabs = [...document.querySelectorAll('.tab')];
tabs.forEach((tab, i) => {
  tab.tabIndex = i ? -1 : 0;
  tab.addEventListener('click', () => tabs.forEach(t => {
    const on = t === tab;
    t.classList.toggle('active', on);
    t.setAttribute('aria-selected', on);
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  }));
  tab.addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const next = tabs[(i + 1) % tabs.length];
    next.click();
    next.focus();
  });
});

// ── Workflows and certificates: show all / show less ──────────────────────
document.querySelectorAll('.cert-toggle').forEach(btn => {
  const grid = document.querySelector(btn.dataset.grid);
  const label = btn.textContent;
  btn.addEventListener('click', () => {
    const open = grid.classList.toggle('show-all');
    btn.setAttribute('aria-expanded', open);
    btn.textContent = open ? 'Show less' : label;
    if (!open) grid.scrollIntoView({ block: 'nearest' });
  });
});
