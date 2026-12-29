/* BV Print Biblioteca — CONTROLE FINANCEIRO: vendas, filamento, embalagem,
   devoluções e materiais de uso diário */
(function () {
  'use strict';
  var KEY = 'bv-financeiro-v1';
  var CATS = [
    { id: 'venda', nome: '💰 Venda', sinal: 1 },
    { id: 'filamento', nome: '🧵 Filamento', sinal: -1 },
    { id: 'embalagem', nome: '📦 Embalagem', sinal: -1 },
    { id: 'devolucao', nome: '↩️ Devolução', sinal: -1 },
    { id: 'material', nome: '🛠️ Material de uso diário', sinal: -1 },
    { id: 'outro', nome: '📌 Outro gasto', sinal: -1 }
  ];
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } }
  function save(x) { try { localStorage.setItem(KEY, JSON.stringify(x)); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function num(v) { var n = parseFloat(String(v || '').replace(/\./g, '').replace(',', '.')); return isNaN(n) ? 0 : Math.abs(n); }
  function brl(v) { return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }); }
  function cat(id) { return CATS.find(function (c) { return c.id === id; }) || CATS[5]; }
  function build() {
    if (document.getElementById('bv-fin-btn')) return;
    var btn = document.createElement('button');
    btn.id = 'bv-fin-btn';
    btn.textContent = '💵 FINANCEIRO';
    btn.style.cssText = 'position:fixed;left:auto;right:18px;width:248px;text-align:center;box-sizing:border-box;bottom:122px;z-index:99990;background:#2a2a3c;color:#e0e0e0;border:1px solid #00d4ff;border:0;border-radius:999px;padding:12px 18px;font:600 13px system-ui;white-space:nowrap;box-shadow:0 6px 20px rgba(0,0,0,.35);cursor:pointer';
    document.body.appendChild(btn);

    var hoje = new Date().toISOString().slice(0, 10);
    var overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;inset:0;z-index:99991;background:rgba(0,0,0,.55);display:none;align-items:center;justify-content:center;padding:16px';
    overlay.innerHTML =
      '<div style="background:#1e1e2e;color:#e0e0e0;border:1px solid #3a3a4c;border-radius:16px;max-width:820px;width:100%;max-height:92vh;overflow:auto;padding:22px;font-family:system-ui">' +
      '<div style="display:flex;justify-content:space-between;align-items:center"><h2 style="margin:0;font-size:20px">💵 CONTROLE FINANCEIRO</h2>' +
      '<button id="bv-fin-close" style="border:0;background:#2a2a3c;color:#e0e0e0;border-radius:8px;padding:6px 12px;cursor:pointer">Fechar</button></div>' +
      '<p style="color:#94a3b8;font-size:13px">Registre vendas e gastos da loja: filamento, embalagem, devoluções e materiais de uso diário.</p>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">' +
      '<select id="bv-fin-cat" style="padding:9px;border:1px solid #3a3a4c;background:#2a2a3c;color:#e0e0e0;border-radius:8px">' +
      CATS.map(function (c) { return '<option value="' + c.id + '">' + c.nome + '</option>'; }).join('') + '</select>' +
      '<input id="bv-fin-desc" placeholder="Descrição (ex.: Placa Pix - Shopee)" style="flex:2;min-width:170px;padding:9px 10px;border:1px solid #3a3a4c;background:#2a2a3c;color:#e0e0e0;border-radius:8px">' +
      '<input id="bv-fin-valor" placeholder="Valor R$" inputmode="decimal" style="width:110px;padding:9px 10px;border:1px solid #3a3a4c;background:#2a2a3c;color:#e0e0e0;border-radius:8px">' +
      '<input id="bv-fin-data" type="date" value="' + hoje + '" style="padding:9px;border:1px solid #3a3a4c;background:#2a2a3c;color:#e0e0e0;border-radius:8px">' +
      '<button id="bv-fin-add" style="background:#2a2a3c;color:#e0e0e0;border:1px solid #00d4ff;border:0;border-radius:8px;padding:9px 16px;cursor:pointer;font-weight:600">Lançar</button>' +
      '<button id="bv-fin-csv" style="background:#2a2a3c;color:#e0e0e0;border:0;border-radius:8px;padding:9px 14px;cursor:pointer">Exportar CSV</button></div>' +
      '<div id="bv-fin-resumo"></div><div id="bv-fin-lista"></div></div>';
    document.body.appendChild(overlay);

    function render() {
      var items = load().slice().sort(function (a, b) { return b.data.localeCompare(a.data); });
      var mes = new Date().toISOString().slice(0, 7);
      var doMes = items.filter(function (i) { return i.data.slice(0, 7) === mes; });
      function soma(lista, filtro) {
        return lista.filter(filtro).reduce(function (s, i) { return s + i.valor * cat(i.cat).sinal; }, 0);
      }
      var vendas = soma(doMes, function (i) { return i.cat === 'venda'; });
      var gastos = -soma(doMes, function (i) { return i.cat !== 'venda'; });
      var saldo = vendas - gastos;
      var porCat = CATS.slice(1).map(function (c) {
        var v = -soma(doMes, function (i) { return i.cat === c.id; });
        return v > 0 ? c.nome + ': <b>' + brl(v) + '</b>' : null;
      }).filter(Boolean).join(' · ');
      overlay.querySelector('#bv-fin-resumo').innerHTML =
        '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:10px">' +
        '<div style="background:#23233a;border:1px solid #3a3a4c;border-radius:12px;padding:12px">Vendas do mês<div style="font-size:20px;font-weight:700;color:#4ade80">' + brl(vendas) + '</div></div>' +
        '<div style="background:#23233a;border:1px solid #3a3a4c;border-radius:12px;padding:12px">Gastos do mês<div style="font-size:20px;font-weight:700;color:#f87171">' + brl(gastos) + '</div></div>' +
        '<div style="background:#23233a;border:1px solid #3a3a4c;border-radius:12px;padding:12px">Saldo do mês<div style="font-size:20px;font-weight:700;color:' + (saldo >= 0 ? '#2b6cb0' : '#c53030') + '">' + brl(saldo) + '</div></div></div>' +
        (porCat ? '<p style="font-size:13px;color:#94a3b8;margin:0 0 14px">' + porCat + '</p>' : '');
      var lista = overlay.querySelector('#bv-fin-lista');
      lista.innerHTML = items.length ? items.map(function (i) {
        var c = cat(i.cat);
        var d = i.data.split('-').reverse().join('/');
        return '<div style="display:flex;align-items:center;gap:10px;border:1px solid #3a3a4c;background:#23233a;border-radius:12px;padding:9px 14px;margin-bottom:7px">' +
          '<div style="flex:1"><b>' + esc(i.desc || c.nome) + '</b><div style="font-size:12px;color:#94a3b8">' + c.nome + ' · ' + d + '</div></div>' +
          '<b style="color:' + (c.sinal > 0 ? '#276749' : '#c53030') + '">' + (c.sinal > 0 ? '+' : '−') + ' ' + brl(i.valor) + '</b>' +
          '<button data-del="' + i.id + '" title="Excluir" style="border:0;background:transparent;cursor:pointer">🗑️</button></div>';
      }).join('') : '<p style="color:#94a3b8">Nenhum lançamento ainda. Registre a primeira venda ou gasto acima.</p>';
      lista.querySelectorAll('button[data-del]').forEach(function (b) {
        b.addEventListener('click', function () {
          save(load().filter(function (i) { return String(i.id) !== b.dataset.del; }));
          render();
        });
      });
    }
    overlay.querySelector('#bv-fin-add').addEventListener('click', function () {
      var valor = num(overlay.querySelector('#bv-fin-valor').value);
      if (!valor) return;
      var items = load();
      items.push({
        id: Date.now(),
        cat: overlay.querySelector('#bv-fin-cat').value,
        desc: overlay.querySelector('#bv-fin-desc').value.trim(),
        valor: valor,
        data: overlay.querySelector('#bv-fin-data').value || hoje
      });
      save(items);
      overlay.querySelector('#bv-fin-desc').value = '';
      overlay.querySelector('#bv-fin-valor').value = '';
      render();
    });
    overlay.querySelector('#bv-fin-csv').addEventListener('click', function () {
      var csv = 'data;categoria;descricao;valor\n' + load().map(function (i) {
        return i.data + ';' + cat(i.cat).nome.replace(/^\S+\s/, '') + ';"' + (i.desc || '').replace(/"/g, '""') + '";' +
          (i.valor * cat(i.cat).sinal).toFixed(2).replace('.', ',');
      }).join('\n');
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' }));
      a.download = 'financeiro-bv-print.csv';
      a.click();
    });
    btn.addEventListener('click', function () { overlay.style.display = 'flex'; render(); });
    overlay.querySelector('#bv-fin-close').addEventListener('click', function () { overlay.style.display = 'none'; });
    overlay.addEventListener('click', function (e) { if (e.target === overlay) overlay.style.display = 'none'; });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
