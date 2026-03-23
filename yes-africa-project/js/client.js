/* ══════════════════════════════════════════════════════
   YES AFRICA FAST FOOD — Client Dashboard JS
══════════════════════════════════════════════════════ */

let starCount = 3;

/* ── Sidebar navigation ───────────────────────────── */
function showDash(id, btn) {
  document.querySelectorAll('.dash-view').forEach(v => v.classList.remove('on'));
  document.getElementById(id).classList.add('on');
  document.querySelectorAll('.sb-item').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
  if (id === 'c-orders') renderClientOrders();
}

/* ── Orders list ──────────────────────────────────── */
const CLIENT_ORDERS = [
  { ref:'YAFF-2026-0042', name:'Ndolé au Bœuf × 2 + Eau × 1', total:'7 800 FCFA', date:'19 Mars 2026', status:'route', img:'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=120&h=120&fit=crop&q=80' },
  { ref:'YAFF-2026-0038', name:'Poulet DG × 1',                 total:'4 500 FCFA', date:'15 Mars 2026', status:'conf',  img:'https://images.unsplash.com/photo-1532636875304-0c89119d9b4d?w=120&h=120&fit=crop&q=80' },
  { ref:'YAFF-2026-0031', name:'Grillades × 2 + Jus × 2',       total:'7 600 FCFA', date:'10 Mars 2026', status:'conf',  img:'https://images.unsplash.com/photo-1529565214658-f0f58bf9c0e9?w=120&h=120&fit=crop&q=80' },
  { ref:'YAFF-2026-0025', name:'Jollof Rice × 1 + Milkshake × 1',total:'4 000 FCFA',date:'3 Mars 2026',  status:'conf',  img:'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=120&h=120&fit=crop&q=80' },
];

function renderClientOrders() {
  const el = document.getElementById('client-orders-list');
  if (!el) return;
  const sBadge = {
    route: '<span class="status-badge s-route">En route</span>',
    conf:  '<span class="status-badge s-conf">Confirmée</span>'
  };
  el.innerHTML = CLIENT_ORDERS.map(o => `
    <div class="order-row">
      <img class="or-img" src="${o.img}" alt="">
      <div class="or-info">
        <div class="or-name">${o.name}</div>
        <div class="or-ref">${o.ref}</div>
        <div class="or-date">${o.date}</div>
      </div>
      <div>
        <div class="or-total">${o.total}</div>
        <div style="margin-top:8px">${sBadge[o.status]}</div>
      </div>
    </div>
  `).join('');
}

/* ── Tracking ─────────────────────────────────────── */
function simTrackDash() {
  const v = document.getElementById('dashTrkInput').value.trim();
  if (!v) { showToast('Entrez un numéro de commande', 'red'); return; }
  showToast('Commande trouvée — En route vers vous !', 'gold');
}

/* ── Stars review ─────────────────────────────────── */
function setStars(n) {
  starCount = n;
  document.querySelectorAll('.star').forEach((s, i) => {
    s.classList.toggle('on', i < n);
  });
}

function submitReview() {
  const t = document.getElementById('reviewText').value.trim();
  if (!t) { showToast('Veuillez écrire un commentaire', 'red'); return; }
  showToast(`Avis publié avec ${starCount}/5 étoiles !`, 'gold');
  document.getElementById('reviewText').value = '';
}

/* ── Profile save ─────────────────────────────────── */
function saveProfile() {
  showToast('Profil mis à jour !', 'gold');
}

/* ── Init ─────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // Default star state (3/5)
  document.querySelectorAll('.star').forEach((s, i) => {
    if (i < 3) s.classList.add('on');
  });
  initNavbarScroll();
});
