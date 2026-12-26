/* Bouton « Télécharger pour Windows ». La version et l'adresse viennent de maj/latest.json : rien à changer ici
   quand une nouvelle version sort. */
(function () {
  if (window.top !== window.self) return;
  var windows = /Windows NT/.test(navigator.userAgent);
  var adresse = 'maj/Gourd-setup-0.3.0.exe', version = '0.3';
  var css = document.createElement('style');
  css.textContent = '#dl{position:fixed;left:14px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:2147483000;'
    + 'font:13px/1.35 -apple-system,"Segoe UI",system-ui,sans-serif;color:#aeaeb2;display:flex;flex-direction:column;align-items:flex-start;gap:6px;max-width:min(300px,calc(100vw - 28px))}'
    + '#dl .l{display:flex;gap:6px}#dl a,#dl button{border:0;cursor:pointer;font:600 14px/1 -apple-system,"Segoe UI",system-ui,sans-serif;text-decoration:none;color:#fff;border-radius:14px;padding:12px 16px;background:#0a84ff;box-shadow:0 8px 24px rgba(0,0,0,.45)}'
    + '#dl button{background:#2c2c32;padding:12px 13px;color:#aeaeb2}'
    + '#dl .n{background:#1c1c22;border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:10px 12px}'
    + '#dl a,#dl button{white-space:nowrap}'
    /* petit écran : en haut de l'écran verrouillé seulement, pour ne rien recouvrir ensuite */
    + '@media(max-width:1100px){#dl{left:50%;transform:translateX(-50%);top:calc(12px + env(safe-area-inset-top,0px));bottom:auto;flex-direction:column-reverse;align-items:center;width:max-content}#dl.ouvert-gourd:not(.montre){display:none}#dl.ouvert-gourd.montre{top:calc(52px + env(safe-area-inset-top,0px))}#dl.ouvert-gourd .l{display:none}#gst .gvb{display:none}}'
    /* grand écran : le bouton en bas à gauche suffit, pas besoin du second dans la barre */
    + '#gst #dlbar{border:0;cursor:pointer;margin-left:10px;border-radius:999px;padding:7px 12px;background:#0a84ff;color:#fff;font:600 12px/1 -apple-system,"Segoe UI",system-ui,sans-serif;white-space:nowrap}@media(min-width:1101px){#gst #dlbar{display:none}}';
  var boite = document.createElement('div');
  boite.id = 'dl';
  var note = document.createElement('div'); note.className = 'n'; note.hidden = true;
  note.textContent = 'Alpha, Windows 10 et 11. L’appli n’est pas encore signée : Windows peut avertir (« Informations complémentaires » puis « Exécuter quand même »). '
    + 'Elle vérifie ses mises à jour sur GitHub, qui voit alors ton adresse IP.';
  var ligne = document.createElement('div'); ligne.className = 'l';
  var lien = document.createElement(windows ? 'a' : 'button');
  var info = document.createElement('button'); info.type = 'button'; info.textContent = 'Infos';
  info.setAttribute('aria-label', 'Infos sur l’appli Windows');
  info.onclick = function () { note.hidden = !note.hidden; };
  if (!windows) { lien.type = 'button'; lien.onclick = info.onclick; note.textContent = 'Ouvre ce lien sur un PC Windows pour télécharger l’appli. ' + note.textContent; }
  function afficher() {
    lien.textContent = windows ? 'Télécharger Gourd ' + version : 'Gourd ' + version + ' : appli Windows';
    if (windows) lien.href = adresse;
  }
  afficher();
  ligne.append(lien, info);
  boite.append(note, ligne);
  // un clic sur le bouton ne doit pas ouvrir l'écran verrouillé derrière
  ['click', 'pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchend', 'keydown'].forEach(function (t) {
    boite.addEventListener(t, function (e) { e.stopPropagation(); });
  });
  function monter() {
    document.head.appendChild(css); document.body.appendChild(boite);
    setInterval(function () {
      var v = document.getElementById('gosl');
      boite.classList.toggle('ouvert-gourd', !!v && !v.getClientRects().length);
      // petit écran, une fois l'écran verrouillé passé : un bouton à côté du numéro de version, en haut, garde l'appli accessible
      var badge = document.querySelector('#gst .gver');
      if (badge && !document.getElementById('dlbar')) {
        var b = document.createElement('button');
        b.type = 'button'; b.id = 'dlbar'; b.textContent = 'Appli Windows';
        b.onclick = function () { note.hidden = !boite.classList.toggle('montre'); };
        badge.after(b);
      }
    }, 400);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', monter); else monter();
  fetch('maj/latest.json', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (m) {
    var p = m.platforms['windows-x86_64'];
    version = m.version.replace(/\.0$/, ''); adresse = 'maj/' + p.url.split('/').pop(); afficher();
  }).catch(function () {});
})();
