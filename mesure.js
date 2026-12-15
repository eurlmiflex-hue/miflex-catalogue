/* Mesure d'audience MIFLEX (Google Analytics G-3QZB18M1H9) + bandeau cookies */
(function () {
  var ID = 'G-3QZB18M1H9', KEY = 'miflex_cookies';
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;
  var choix = null;
  try { choix = localStorage.getItem(KEY); } catch (e) {}
  gtag('consent', 'default', {
    analytics_storage: choix === 'oui' ? 'granted' : 'denied',
    ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'
  });
  var s = document.createElement('script');
  s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);
  gtag('js', new Date());
  gtag('config', ID);

  // Clics : téléphone, e-mail, devis, tarifs, catalogues
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a,button');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var texte = (a.innerText || a.getAttribute('aria-label') || '').trim().slice(0, 80);
    var type = href.indexOf('tel:') === 0 ? 'appel' :
      href.indexOf('mailto:') === 0 ? 'email' :
      /devis/i.test(href + texte) ? 'devis' :
      /prix|tarif/i.test(href + texte) ? 'tarifs' : 'clic';
    gtag('event', 'clic_' + type, { lien: href, texte: texte, page: location.pathname });
  }, true);

  // Metricool (statistiques web), chargé seulement après accord
  function metricool() {
    var m = document.createElement('script');
    m.src = 'https://tracker.metricool.com/resources/be.js';
    m.onload = function () { try { beTracker.t({ hash: '41688bdc98b20a1461c8761db0f738f8' }); } catch (e) {} };
    document.head.appendChild(m);
  }
  if (choix === 'oui') metricool();

  function enregistrer(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
    gtag('consent', 'update', { analytics_storage: v === 'oui' ? 'granted' : 'denied' });
    if (v === 'oui') metricool();
    var b = document.getElementById('miflex-cookies'); if (b) b.remove();
  }
  function bandeau() {
    if (choix) return;
    var d = document.createElement('div');
    d.id = 'miflex-cookies';
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-label', 'Cookies');
    d.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:99999;max-width:560px;margin:0 auto;background:#0b2a4a;color:#fff;border-radius:14px;padding:14px 16px;box-shadow:0 8px 30px rgba(0,0,0,.3);font:15px/1.45 "Source Sans 3",system-ui,sans-serif';
    d.innerHTML = 'Nous utilisons des cookies de mesure d’audience pour savoir quelles pages vous intéressent et améliorer le catalogue. Aucune publicité.' +
      '<div style="display:flex;gap:10px;margin-top:10px;flex-wrap:wrap">' +
      '<button type="button" data-v="oui" style="flex:1;min-height:42px;border:0;border-radius:999px;background:#19c4c9;color:#0b2a4a;font-weight:700;cursor:pointer">Accepter</button>' +
      '<button type="button" data-v="non" style="flex:1;min-height:42px;border:1px solid #fff;border-radius:999px;background:transparent;color:#fff;font-weight:600;cursor:pointer">Refuser</button></div>';
    d.addEventListener('click', function (e) { var v = e.target.getAttribute('data-v'); if (v) enregistrer(v); });
    document.body.appendChild(d);
  }
  if (document.body) bandeau(); else document.addEventListener('DOMContentLoaded', bandeau);
})();
