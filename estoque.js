/* BV Print Biblioteca — Estoque de peças impressas prontas para venda */
(function () {
  'use strict';
  var KEY = 'bv-estoque-v1';
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } }
  function save(items) { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function build() {
    if (document.getElementById('bv-estoque-btn')) return;
    var btn = document.createElement('button');
    btn.id = 'bv-estoque-btn';
    btn.textContent = '📦 ESTOQUE';
    btn.style.cssText = 'position:fixed;left:auto;right:18px;width:248px;text-align:center;box-sizing:border-box;bottom:70px;z-index:99990;background:#2a2a3c;color:#e0e0e0;border:1px solid #00d4ff;border:0;border-radius:999px;padding:12px 18px;font:600 13px system-ui;white-space:nowrap;box-shadow:0 6px 20px rgba(0,0,0,.35);cursor:pointer';
    document.body.appendChild(btn);

    var overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;inset:0;z-index:99991;background:rgba(0,0,0,.55);display:none;align-items:center;justify-content:center;padding:16px';
    overlay.innerHTML =
      '<div style="background:#1e1e2e;color:#e0e0e0;border:1px solid #3a3a4c;border-radius:16px;max-width:760px;width:100%;max-height:92vh;overflow:auto;padding:22px;font-family:system-ui">' +
      '<div style="display:flex;justify-content:space-between;align-items:center"><h2 style="margin:0;font-size:20px">📦 ESTOQUE DE PEÇAS PRONTAS</h2>' +
      '<button id="bv-estoque-close" style="border:0;background:#2a2a3c;color:#e0e0e0;border-radius:8px;padding:6px 12px;cursor:pointer">Fechar</button></div>' +
      '<p style="color:#94a3b8;font-size:13px">Controle quantas unidades prontas você tem de cada produto. Itens no mínimo ou abaixo ficam destacados para repor.</p>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">' +
      '<input id="bv-est-nome" placeholder="Nome do produto" style="flex:2;min-width:180px;padding:9px 10px;border:1px solid #3a3a4c;background:#2a2a3c;color:#e0e0e0;border-radius:8px">' +
      '<input id="bv-est-qtd" placeholder="Qtd" type="number" min="0" value="1" style="width:80px;padding:9px 10px;border:1px solid #3a3a4c;background:#2a2a3c;color:#e0e0e0;border-radius:8px">' +
      '<input id="bv-est-min" placeholder="Mínimo" type="number" min="0" value="2" style="width:90px;padding:9px 10px;border:1px solid #3a3a4c;background:#2a2a3c;color:#e0e0e0;border-radius:8px">' +
      '<button id="bv-est-add" style="background:#2a2a3c;color:#e0e0e0;border:1px solid #00d4ff;border:0;border-radius:8px;padding:9px 16px;cursor:pointer;font-weight:600">Adicionar</button>' +
      '<button id="bv-est-csv" style="background:#2a2a3c;color:#e0e0e0;border:0;border-radius:8px;padding:9px 14px;cursor:pointer">Exportar CSV</button></div>' +
      '<input id="bv-est-busca" placeholder="Buscar no estoque..." style="width:100%;padding:9px 10px;border:1px solid #3a3a4c;background:#2a2a3c;color:#e0e0e0;border-radius:8px;margin-bottom:12px;box-sizing:border-box">' +
      '<div id="bv-est-lista"></div></div>';
    document.body.appendChild(overlay);

    function render() {
      var items = load();
      var q = (overlay.querySelector('#bv-est-busca').value || '').toLowerCase();
      var lista = overlay.querySelector('#bv-est-lista');
      var total = items.reduce(function (s, i) { return s + i.qtd; }, 0);
      var baixos = items.filter(function (i) { return i.qtd <= i.min; }).length;
      var html = '<p style="font-size:13px;color:#94a3b8">' + items.length + ' produtos · ' + total + ' unidades' +
        (baixos ? ' · <b style="color:#f87171">' + baixos + ' para repor</b>' : '') + '</p>';
      items.forEach(function (item, idx) {
        if (q && item.nome.toLowerCase().indexOf(q) === -1) return;
        var baixo = item.qtd <= item.min;
        html += '<div style="display:flex;align-items:center;gap:10px;border:1px solid ' + (baixo ? '#feb2b2' : '#e5e5e5') +
          ';background:' + (baixo ? '#2d2438' : '#23233a') + ';border-radius:12px;padding:10px 14px;margin-bottom:8px">' +
          '<div style="flex:1"><b>' + esc(item.nome) + '</b>' +
          '<div style="font-size:12px;color:#94a3b8">mínimo ' + item.min + (baixo ? ' · <span style="color:#f87171;font-weight:700">repor</span>' : '') + '</div></div>' +
          '<button data-act="menos" data-i="' + idx + '" style="width:34px;height:34px;border-radius:8px;border:1px solid #3a3a4c;background:#2a2a3c;color:#e0e0e0;background:#2a2a3c;color:#e0e0e0;cursor:pointer;font-size:16px">−</button>' +
          '<span style="min-width:44px;text-align:center;font-size:18px;font-weight:700">' + item.qtd + '</span>' +
          '<button data-act="mais" data-i="' + idx + '" style="width:34px;height:34px;border-radius:8px;border:1px solid #3a3a4c;background:#2a2a3c;color:#e0e0e0;background:#2a2a3c;color:#e0e0e0;cursor:pointer;font-size:16px">+</button>' +
          '<button data-act="del" data-i="' + idx + '" title="Remover" style="border:0;background:transparent;cursor:pointer;font-size:16px">🗑️</button></div>';
      });
      if (!items.length) html += '<p style="color:#94a3b8">Nenhum produto ainda. Adicione o primeiro acima.</p>';
      lista.innerHTML = html;
      lista.querySelectorAll('button[data-act]').forEach(function (b) {
        b.addEventListener('click', function () {
          var items2 = load(); var i = +b.dataset.i;
          if (!items2[i]) return;
          if (b.dataset.act === 'mais') items2[i].qtd++;
          if (b.dataset.act === 'menos') items2[i].qtd = Math.max(0, items2[i].qtd - 1);
          if (b.dataset.act === 'del') items2.splice(i, 1);
          save(items2); render();
        });
      });
    }
    overlay.querySelector('#bv-est-add').addEventListener('click', function () {
      var nome = overlay.querySelector('#bv-est-nome').value.trim();
      if (!nome) return;
      var items = load();
      var existing = items.find(function (i) { return i.nome.toLowerCase() === nome.toLowerCase(); });
      var qtd = Math.max(0, parseInt(overlay.querySelector('#bv-est-qtd').value, 10) || 0);
      var min = Math.max(0, parseInt(overlay.querySelector('#bv-est-min').value, 10) || 0);
      if (existing) { existing.qtd += qtd; existing.min = min; }
      else items.push({ nome: nome, qtd: qtd, min: min });
      items.sort(function (a, b) { return a.nome.localeCompare(b.nome, 'pt-BR'); });
      save(items);
      overlay.querySelector('#bv-est-nome').value = '';
      render();
    });
    overlay.querySelector('#bv-est-busca').addEventListener('input', render);
    overlay.querySelector('#bv-est-csv').addEventListener('click', function () {
      var csv = 'produto;quantidade;estoque_minimo\n' + load().map(function (i) {
        return '"' + i.nome.replace(/"/g, '""') + '";' + i.qtd + ';' + i.min;
      }).join('\n');
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' }));
      a.download = 'estoque-bv-print.csv';
      a.click();
    });
    btn.addEventListener('click', function () { overlay.style.display = 'flex'; render(); });
    overlay.querySelector('#bv-estoque-close').addEventListener('click', function () { overlay.style.display = 'none'; });
    overlay.addEventListener('click', function (e) { if (e.target === overlay) overlay.style.display = 'none'; });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
