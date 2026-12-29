/* BV Print Biblioteca — checagem de atualização no GitHub do fork */
(function () {
  'use strict';
  var VERSAO_ATUAL = '3.0.17';
  var REPO = 'bvieira15/bv-print-biblioteca';
  var KEY = 'bv-update-check';
  function newer(a, b) {
    var pa = a.replace(/^v/, '').split('.').map(Number);
    var pb = b.replace(/^v/, '').split('.').map(Number);
    for (var i = 0; i < 3; i++) {
      if ((pa[i] || 0) > (pb[i] || 0)) return true;
      if ((pa[i] || 0) < (pb[i] || 0)) return false;
    }
    return false;
  }
  function show(release) {
    if (document.getElementById('bv-update-banner')) return;
    var isMac = /Mac/i.test(navigator.platform || '');
    var asset = (release.assets || []).find(function (a) {
      return isMac ? /\.dmg$/i.test(a.name) : /\.exe$/i.test(a.name);
    });
    var url = asset ? asset.browser_download_url : release.html_url;
    var bar = document.createElement('div');
    bar.id = 'bv-update-banner';
    bar.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);top:14px;z-index:99992;background:#1a202c;color:#fff;border-radius:12px;padding:12px 16px;font:14px system-ui;box-shadow:0 8px 24px rgba(0,0,0,.4);display:flex;gap:12px;align-items:center;max-width:92vw';
    bar.innerHTML = '<span>🆕 Nova versão <b>' + release.tag_name + '</b> do BV Print Biblioteca disponível!</span>' +
      '<a href="' + url + '" target="_blank" style="background:#e86a17;color:#fff;text-decoration:none;border-radius:8px;padding:7px 13px;font-weight:700">Baixar</a>' +
      '<button id="bv-update-close" style="background:transparent;border:0;color:#ccc;cursor:pointer;font-size:16px">✕</button>';
    document.body.appendChild(bar);
    bar.querySelector('#bv-update-close').addEventListener('click', function () { bar.remove(); });
  }
  function check() {
    var last = 0;
    try { last = +localStorage.getItem(KEY) || 0; } catch (e) {}
    if (Date.now() - last < 24 * 60 * 60 * 1000) return;
    fetch('https://api.github.com/repos/' + REPO + '/releases/latest', { headers: { Accept: 'application/vnd.github+json' } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (release) {
        try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {}
        if (release && release.tag_name && newer(release.tag_name, VERSAO_ATUAL)) show(release);
      })
      .catch(function () { /* sem internet: tenta no próximo dia */ });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(check, 4000); });
  else setTimeout(check, 4000);
  window.__bvUpdate = { newer: newer, versao: VERSAO_ATUAL };
})();
