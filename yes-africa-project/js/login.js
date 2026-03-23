/* ══════════════════════════════════════════════════════
   YES AFRICA FAST FOOD — Login JS
══════════════════════════════════════════════════════ */

let currentRole = 'client';

function selectRole(role, el) {
  currentRole = role;
  document.querySelectorAll('.role-tab').forEach(t => t.classList.remove('sel'));
  el.classList.add('sel');

  const hints = {
    client:  'Email : <strong>client@yes.cm</strong><br>Mot de passe : <strong>1234</strong>',
    livreur: 'Email : <strong>livreur@yes.cm</strong><br>Mot de passe : <strong>1234</strong>',
    admin:   'Email : <strong>admin@yes.cm</strong><br>Mot de passe : <strong>1234</strong>'
  };
  const roleLabel = { client: 'Client', livreur: 'Livreur', admin: 'Administrateur' };
  document.getElementById('demoCreds').innerHTML =
    `Identifiants démo — ${roleLabel[role]} :<br>${hints[role]}`;

  const defaults = { client: 'client@yes.cm', livreur: 'livreur@yes.cm', admin: 'admin@yes.cm' };
  document.getElementById('loginEmail').value = defaults[role];
  document.getElementById('loginPwd').value = '1234';
}

function doLogin() {
  const email = document.getElementById('loginEmail').value.trim().toLowerCase();
  const pwd   = document.getElementById('loginPwd').value;
  const err   = document.getElementById('loginErr');
  const ok    = document.getElementById('loginOk');

  err.classList.remove('show');
  ok.classList.remove('show');

  const acc = ACCOUNTS[email];
  if (!acc || acc.pwd !== pwd) {
    err.classList.add('show');
    return;
  }

  ok.classList.add('show');
  showToast('Connexion réussie !', 'gold');

  setTimeout(() => {
    window.location.href = acc.role + '.html';
  }, 900);
}

/* Allow pressing Enter key in password field */
document.addEventListener('DOMContentLoaded', () => {
  const pwdField = document.getElementById('loginPwd');
  if (pwdField) {
    pwdField.addEventListener('keydown', e => {
      if (e.key === 'Enter') doLogin();
    });
  }
});
