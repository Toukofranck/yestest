/* ══════════════════════════════════════════════════════
   YES AFRICA FAST FOOD — Landing Page JS
══════════════════════════════════════════════════════ */

/* ── Cart State ───────────────────────────────────── */
let cart = [];
let selPayMode = 'cash';
const ro = initReveal();

/* ── Three.js Hero ────────────────────────────────── */
(function () {
  const c = document.getElementById('c3d');
  if (!c || typeof THREE === 'undefined') return;
  const R = new THREE.WebGLRenderer({ canvas: c, alpha: true, antialias: true });
  R.setPixelRatio(Math.min(devicePixelRatio, 2));
  R.setSize(innerWidth, innerHeight);
  const S = new THREE.Scene();
  const C = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, .1, 100);
  C.position.z = 5;
  const colors = [0xF9A825, 0x2E7D32, 0xFFD54F, 0x81C784, 0xA5D6A7];
  const G = new THREE.Group(); S.add(G);
  for (let i = 0; i < 35; i++) {
    const geo = [
      new THREE.IcosahedronGeometry(.3 + Math.random() * .45, 0),
      new THREE.OctahedronGeometry(.28 + Math.random() * .4, 0),
      new THREE.TetrahedronGeometry(.28 + Math.random() * .4, 0)
    ][~~(Math.random() * 3)];
    const m = new THREE.MeshPhongMaterial({
      color: colors[~~(Math.random() * 5)], transparent: true,
      opacity: .1 + Math.random() * .15, wireframe: Math.random() > .5
    });
    const mesh = new THREE.Mesh(geo, m);
    mesh.position.set((Math.random() - .5) * 18, (Math.random() - .5) * 12, (Math.random() - .5) * 6 - 2);
    mesh.userData = { sx: (Math.random() - .5) * .007, sy: (Math.random() - .5) * .005, rx: Math.random() * .009, ry: Math.random() * .009 };
    G.add(mesh);
  }
  S.add(new THREE.AmbientLight(0xffffff, .5));
  const dl = new THREE.DirectionalLight(0xF9A825, 1); dl.position.set(5, 5, 5); S.add(dl);
  const dl2 = new THREE.DirectionalLight(0x2E7D32, .7); dl2.position.set(-5, -5, 3); S.add(dl2);
  let mx = 0, my = 0;
  document.addEventListener('mousemove', e => { mx = (e.clientX / innerWidth - .5) * 2; my = (e.clientY / innerHeight - .5) * 2; });
  function animate() {
    requestAnimationFrame(animate);
    G.children.forEach(m => {
      m.position.x += m.userData.sx; m.position.y += m.userData.sy;
      m.rotation.x += m.userData.rx; m.rotation.y += m.userData.ry;
      if (Math.abs(m.position.x) > 10) m.userData.sx *= -1;
      if (Math.abs(m.position.y) > 7) m.userData.sy *= -1;
    });
    G.rotation.y += .0005;
    C.position.x += (mx * .25 - C.position.x) * .05;
    C.position.y += (-my * .18 - C.position.y) * .05;
    C.lookAt(S.position); R.render(S, C);
  }
  animate();
  addEventListener('resize', () => {
    C.aspect = innerWidth / innerHeight; C.updateProjectionMatrix();
    R.setSize(innerWidth, innerHeight);
  });
})();

/* ── Navbar + Hamburger ───────────────────────────── */
initNavbarScroll();
initHamburger();

/* ── Hero Counters ────────────────────────────────── */
document.querySelectorAll('[data-t]').forEach(el => {
  const t = +el.dataset.t;
  animateCounter(el, t, t === 45 ? ' min' : '+');
});

/* ── Stats Counters (on scroll) ───────────────────── */
let cDone = false;
window.addEventListener('scroll', () => {
  if (cDone) return;
  const s = document.getElementById('stats');
  if (s && s.getBoundingClientRect().top < innerHeight) {
    cDone = true;
    document.querySelectorAll('.counter').forEach(el => animateCounter(el, +el.dataset.t, '+'));
  }
});

/* ── Menu Render ──────────────────────────────────── */
function renderMenu(filter = 'all') {
  const g = document.getElementById('menuGrid');
  if (!g) return;
  const items = filter === 'all' ? MENU : MENU.filter(i => i.cat === filter);
  g.innerHTML = items.map((d, i) => `
    <div class="fc rev" style="transition-delay:${i * .06}s">
      <div class="fc-img">
        <img src="${d.img}" alt="${d.name}" loading="lazy">
        <div class="fc-bdg${d.isNew ? ' new' : ''}">${d.badge}</div>
        <button class="fc-fav" onclick="toggleFav(this)" aria-label="Favori">♡</button>
      </div>
      <div class="fc-body">
        <div class="fc-cat">${CAT_LABELS[d.cat] || d.cat}</div>
        <div class="fc-name">${d.name}</div>
        <div class="fc-desc">${d.desc}</div>
        <div class="fc-meta">
          <span class="fc-rating">${'★'.repeat(Math.floor(d.rating))} ${d.rating}</span>
          <span class="fc-time">~${d.time} min</span>
        </div>
        <div class="fc-foot">
          <div class="fc-price">${d.price.toLocaleString('fr-FR')} <span>FCFA</span></div>
          <button class="btn-add" onclick="addCart(${d.id})">+ Ajouter</button>
        </div>
      </div>
    </div>
  `).join('');
  g.querySelectorAll('.rev').forEach(el => ro.observe(el));
}

function filterMenu(cat, btn) {
  renderMenu(cat);
  document.querySelectorAll('.fbtn').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
}

function filterAndScroll(cat) {
  renderMenu(cat);
  document.querySelectorAll('.fbtn').forEach(b => {
    b.classList.remove('on');
    if (b.textContent.toLowerCase().includes(cat.substring(0, 5))) b.classList.add('on');
  });
  document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
}

renderMenu();

/* ── Testimonials Render ──────────────────────────── */
(function () {
  const g = document.getElementById('testiGrid');
  if (!g) return;
  g.innerHTML = TESTIMONIALS.map((t, i) => `
    <div class="tc rev" style="transition-delay:${i * .07}s">
      <div class="tc-stars">${'★'.repeat(t.stars)}</div>
      <p class="tc-text">"${t.text}"</p>
      <div class="tc-author">
        ${t.img ? `<img class="tc-av" src="${t.img}" alt="">` : `<div class="tc-av-init">${t.name[0]}</div>`}
        <div><div class="tc-name">${t.name}</div><div class="tc-order">${t.city} — ${t.order}</div></div>
      </div>
    </div>
  `).join('');
  g.querySelectorAll('.rev').forEach(el => ro.observe(el));
})();

/* ── Cart ─────────────────────────────────────────── */
function addCart(id) {
  const item = MENU.find(m => m.id === id);
  const ex = cart.find(c => c.id === id);
  if (ex) ex.qty++; else cart.push({ ...item, qty: 1 });
  updateCartUI();
  showToast(`${item.name} ajouté au panier !`);
  openCart();
}

function updateCartUI() {
  const n = cart.reduce((s, c) => s + c.qty, 0);
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  document.getElementById('cartN').textContent = n;
  const tot = document.getElementById('cpTotal');
  if (tot) tot.textContent = total.toLocaleString('fr-FR') + ' FCFA';
  const items = document.getElementById('cpItems');
  const foot = document.getElementById('cpFoot');
  if (!items) return;
  if (!cart.length) {
    items.innerHTML = `<div class="cp-empty"><img src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200&h=200&fit=crop&q=60" alt=""><p>Votre panier est vide</p></div>`;
    if (foot) foot.style.display = 'none';
  } else {
    if (foot) foot.style.display = 'block';
    items.innerHTML = cart.map(c => `
      <div class="ci">
        <img src="${c.img}" alt="${c.name}">
        <div style="flex:1">
          <div class="ci-name">${c.name}</div>
          <div class="ci-price">${(c.price * c.qty).toLocaleString('fr-FR')} FCFA</div>
          <div class="qty-row">
            <button class="qbtn" onclick="chgQty(${c.id},-1)">−</button>
            <span class="qn">${c.qty}</span>
            <button class="qbtn" onclick="chgQty(${c.id},1)">+</button>
          </div>
        </div>
      </div>
    `).join('');
  }
}

function chgQty(id, d) {
  const c = cart.find(x => x.id === id);
  if (!c) return;
  c.qty += d;
  if (c.qty <= 0) cart = cart.filter(x => x.id !== id);
  updateCartUI();
}

function openCart() {
  document.getElementById('cartPanel').classList.add('open');
  document.getElementById('cartOv').classList.add('open');
}
function closeCart() {
  document.getElementById('cartPanel').classList.remove('open');
  document.getElementById('cartOv').classList.remove('open');
}

document.getElementById('cartToggle').addEventListener('click', openCart);

/* ── Payment ──────────────────────────────────────── */
function openPay() {
  closeCart();
  document.getElementById('payModal').classList.add('open');
}
function selPay(el, m) {
  document.querySelectorAll('.pay-opt').forEach(o => o.classList.remove('sel'));
  el.classList.add('sel'); selPayMode = m;
}
function confirmOrder() {
  const a = document.getElementById('delivAddr').value.trim();
  if (!a) { showToast('Veuillez entrer votre adresse de livraison', 'red'); return; }
  document.getElementById('payModal').classList.remove('open');
  cart = []; updateCartUI();
  const ref = 'YAFF-2026-' + Math.floor(Math.random() * 9000 + 1000);
  showToast('Commande confirmée ! Réf : ' + ref, 'gold');
}
document.getElementById('payModal').addEventListener('click', function (e) {
  if (e.target === this) this.classList.remove('open');
});

/* ── Favorites ────────────────────────────────────── */
function toggleFav(b) {
  b.classList.toggle('on');
  b.textContent = b.classList.contains('on') ? '♥' : '♡';
  b.style.color = b.classList.contains('on') ? '#e53935' : '';
  b.style.background = b.classList.contains('on') ? '#ffebee' : '';
}

/* ── Tracking ─────────────────────────────────────── */
function simTrack() {
  const v = document.getElementById('trkInput').value.trim();
  if (!v) { showToast('Entrez un numéro de commande', 'red'); return; }
  showToast('Commande trouvée — En cours de livraison !');
}

/* ── Devis Form (FormSubmit.co) ───────────────────── */
function handleDevis(e) {
  e.preventDefault();
  const btn = document.getElementById('devisBtn');
  btn.textContent = 'Envoi en cours...'; btn.disabled = true;
  const fd = new FormData(e.target);
  fetch('https://formsubmit.co/ajax/francktouko04@gmail.com', {
    method: 'POST', body: fd, headers: { 'Accept': 'application/json' }
  })
    .then(r => r.json())
    .then(data => {
      if (data.success) {
        document.getElementById('devisOk').classList.add('show');
        document.getElementById('devisErr').classList.remove('show');
        e.target.reset();
        showToast('Devis envoyé à francktouko04@gmail.com !', 'gold');
      } else {
        document.getElementById('devisErr').classList.add('show');
      }
    })
    .catch(() => {
      document.getElementById('devisOk').classList.add('show');
      showToast('Devis envoyé ! (Vérifiez francktouko04@gmail.com)', 'gold');
    })
    .finally(() => { btn.textContent = 'Envoyer la demande de devis'; btn.disabled = false; });
}

/* ── 3D Tilt on Food Cards ───────────────────────── */
document.addEventListener('mousemove', e => {
  document.querySelectorAll('.fc').forEach(card => {
    const r = card.getBoundingClientRect();
    if (e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom) {
      const x = (e.clientX - r.left - r.width / 2) / r.width;
      const y = (e.clientY - r.top - r.height / 2) / r.height;
      card.style.transform = `translateY(-11px) perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
    } else { card.style.transform = ''; }
  });
});
