/* ══════════════════════════════════════════════════════
   YES AFRICA FAST FOOD — Livreur Dashboard JS
══════════════════════════════════════════════════════ */

/* ── Sidebar navigation ───────────────────────────── */
function showDash(id, btn) {
  document.querySelectorAll('.dash-view').forEach(v => v.classList.remove('on'));
  document.getElementById(id).classList.add('on');
  document.querySelectorAll('.sb-item').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
}

/* ── Take Order ───────────────────────────────────── */
function takeOrder(btn, ref) {
  btn.textContent = 'En cours de livraison';
  btn.style.background = 'var(--GOLD)';
  btn.style.color = 'var(--GD)';
  btn.disabled = true;
  showToast(`Commande ${ref} prise en charge !`, 'gold');
}

/* ── Update delivery status ───────────────────────── */
function updateStatus(label, toastType) {
  showToast(`Statut mis à jour : ${label}`, toastType);
}

/* ── Logout ───────────────────────────────────────── */
function logout() {
  window.location.href = 'login.html';
}

/* ── Init ─────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initNavbarScroll();
  // Animate bar charts
  setTimeout(() => {
    document.querySelectorAll('.chart-bar-fill').forEach(el => {
      const w = el.style.width;
      el.style.width = '0';
      requestAnimationFrame(() => { el.style.width = w; });
    });
  }, 300);
});
