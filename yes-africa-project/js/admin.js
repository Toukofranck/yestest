/* ══════════════════════════════════════════════════════
   YES AFRICA FAST FOOD — Admin Dashboard JS
══════════════════════════════════════════════════════ */

const ADMIN_ORDERS = [
  { ref:'YAFF-2026-0042', client:'Marie-Claire N.', plats:'Ndolé×2, Eau×1',        total:'7 800 FCFA',  livreur:'Pierre K.',   status:'route' },
  { ref:'YAFF-2026-0043', client:'Jean Mbarga',      plats:'Poulet DG×1, Jus×2',    total:'6 100 FCFA',  livreur:'En attente',  status:'prep'  },
  { ref:'YAFF-2026-0044', client:'Christelle M.',    plats:'Ndolé×2, Alloco×1',     total:'11 300 FCFA', livreur:'En attente',  status:'prep'  },
  { ref:'YAFF-2026-0040', client:'Paul Nkeng',       plats:'Grillades×3',           total:'9 000 FCFA',  livreur:'Pierre K.',   status:'done'  },
  { ref:'YAFF-2026-0038', client:'Larissa B.',       plats:'Alloco×2, Jus×1',       total:'6 200 FCFA',  livreur:'Thomas M.',   status:'done'  },
];

let adminOrdersFilter = 'all';

/* ── Sidebar navigation ───────────────────────────── */
function showDash(id, btn) {
  document.querySelectorAll('.dash-view').forEach(v => v.classList.remove('on'));
  document.getElementById(id).classList.add('on');
  document.querySelectorAll('.sb-item').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
  if (id === 'a-orders') renderAdminOrders();
  if (id === 'a-menu')   renderAdminMenu();
}

/* ── Orders filter ────────────────────────────────── */
function filterAdmin(f, btn) {
  adminOrdersFilter = f;
  document.querySelectorAll('.dash-tab').forEach(t => t.classList.remove('on'));
  btn.classList.add('on');
  renderAdminOrders();
}

function renderAdminOrders() {
  const body = document.getElementById('adminOrdersBody');
  if (!body) return;
  const items = adminOrdersFilter === 'all'
    ? ADMIN_ORDERS
    : ADMIN_ORDERS.filter(o => o.status === adminOrdersFilter);
  const sBadge = {
    prep:  '<span class="status-badge s-prep">Préparation</span>',
    route: '<span class="status-badge s-route">En route</span>',
    done:  '<span class="status-badge s-conf">Livrée</span>'
  };
  body.innerHTML = items.map(o => `
    <tr>
      <td style="font-family:'Roboto Mono',monospace;font-size:12.5px">${o.ref}</td>
      <td><strong>${o.client}</strong></td>
      <td style="font-size:13px;color:var(--SL)">${o.plats}</td>
      <td style="font-family:Poppins,sans-serif;font-weight:700;color:var(--GD)">${o.total}</td>
      <td>${o.livreur}</td>
      <td>${sBadge[o.status]}</td>
      <td><button class="btn-edit" onclick="showToast('Commande ${o.ref} ouverte')">Détails</button></td>
    </tr>
  `).join('');
}

/* ── Menu management ──────────────────────────────── */
function renderAdminMenu() {
  const el = document.getElementById('adminMenuList');
  if (!el) return;
  el.innerHTML = MENU.map(d => `
    <div class="menu-item-row">
      <img class="mi-img" src="${d.img}" alt="${d.name}">
      <div class="mi-info">
        <div class="mi-name">${d.name}</div>
        <div class="mi-cat">${d.cat}</div>
      </div>
      <div class="mi-price">${d.price.toLocaleString('fr-FR')} FCFA</div>
      <div class="mi-actions">
        <button class="btn-edit" onclick="showToast('Modification : ${d.name}')">Modifier</button>
        <button class="btn-del"  onclick="showToast('${d.name} désactivé','red')">Désactiver</button>
      </div>
    </div>
  `).join('');
}

/* ── Logout ───────────────────────────────────────── */
function logout() {
  window.location.href = 'login.html';
}

/* ── Init ─────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initNavbarScroll();
  // Animate chart bars on load
  setTimeout(() => {
    document.querySelectorAll('.chart-bar-fill').forEach(el => {
      const w = el.style.width;
      el.style.width = '0';
      requestAnimationFrame(() => { el.style.width = w; });
    });
  }, 400);
});
