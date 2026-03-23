/* ══════════════════════════════════════════════════════
   YES AFRICA FAST FOOD — Utils Partagés
══════════════════════════════════════════════════════ */

/* ── Toast ────────────────────────────────────────── */
let _toastTimer;
function showToast(msg, type = '') {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.className = 'toast' + (type ? ' ' + type : '');
  t.classList.add('show');
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => t.classList.remove('show'), 3800);
}

/* ── Reveal on Scroll ─────────────────────────────── */
function initReveal() {
  const ro = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('on'); });
  }, { threshold: 0.12 });
  document.querySelectorAll('.rev, .rev-l, .rev-r').forEach(el => ro.observe(el));
  return ro;
}

/* ── Animated Counter ─────────────────────────────── */
function animateCounter(el, target, suffix = '', duration = 1800) {
  let start = 0;
  const step = target / (duration / 16);
  const iv = setInterval(() => {
    start = Math.min(start + step, target);
    el.textContent = Math.floor(start).toLocaleString('fr-FR') + suffix;
    if (start >= target) clearInterval(iv);
  }, 16);
}

/* ── Navbar scroll ────────────────────────────────── */
function initNavbarScroll() {
  const nb = document.getElementById('navbar');
  if (!nb) return;
  window.addEventListener('scroll', () => {
    nb.classList.toggle('scrolled', window.scrollY > 60);
  });
}

/* ── Hamburger ────────────────────────────────────── */
function initHamburger() {
  const ham = document.getElementById('ham');
  const links = document.getElementById('navLinks');
  if (ham && links) ham.addEventListener('click', () => links.classList.toggle('open'));
}

/* ── Page path helper (relative → root) ────────────── */
// Used by pages inside /pages/ to link back to index.html
function goHome() { window.location.href = '../index.html'; }
function goDash(role) { window.location.href = role + '.html'; }
