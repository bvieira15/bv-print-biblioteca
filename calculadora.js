/* BV Print Biblioteca — Calculadora de custo e preço de venda
   Taxas pesquisadas em 29/12/2026:
   Shopee (desde 01/10/2026): até R$79,99 = 20% + R$4,50; R$80–99,99 = 14% + R$16;
   R$100–199,99 = 14% + R$20; a partir de R$200 = 14% + R$26.
   TikTok Shop (desde 15/07/2026): abaixo de R$50 = 10% + R$4; a partir de R$50 = 6% + R$6;
   Programa de Taxas de Envio (opcional) = +6% (teto R$50/item).
*/
(function () {
  'use strict';
  var KEY = 'bv-calculadora-v1';
  var fields = [
    ['peso', 'Peso da peça (g)', '50'],
    ['filamentoKg', 'Preço do filamento (R$/kg)', '90'],
    ['tempoH', 'Tempo de impressão (horas)', '3'],
    ['consumoW', 'Consumo da impressora (W)', '120'],
    ['tarifaKwh', 'Tarifa de energia (R$/kWh)', '0,95'],
    ['embalagem', 'Embalagem por unidade (R$)', '3'],
    ['outros', 'Outros custos por unidade (R$)', '0'],
    ['imposto', 'Imposto sobre a venda (%) — pode deixar em branco', ''],
    ['margem', 'Margem de lucro desejada (% do preço final)', '30']
  ];
  function num(v) {
    if (v === null || v === undefined) return 0;
    var n = parseFloat(String(v).replace(/\./g, '').replace(',', '.'));
    return isNaN(n) ? 0 : n;
  }
  function brl(v) {
    return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }
  // Resolve preço para cada faixa: preco = (custo + fixo) / (1 - pct - imposto - margem)
  function solve(custo, imposto, margem, brackets) {
    var best = null;
    brackets.forEach(function (b) {
      var denom = 1 - b.pct - imposto - margem;
      if (denom <= 0.01) return;
      var preco = (custo + b.fixo) / denom;
      var fee = preco * b.pct + b.fixo + (b.extraPct ? Math.min(preco * b.extraPct, b.extraCap || Infinity) : 0);
      // recalcula com extra (programa de envio) de forma iterativa simples
      if (b.extraPct) {
        var d2 = 1 - b.pct - b.extraPct - imposto - margem;
        if (d2 > 0.01) {
          preco = (custo + b.fixo) / d2;
          fee = preco * (b.pct + b.extraPct) + b.fixo;
          if (b.extraCap && preco * b.extraPct > b.extraCap) {
            preco = (custo + b.fixo + b.extraCap) / denom;
            fee = preco * b.pct + b.fixo + b.extraCap;
          }
        }
      }
      var inBracket = preco >= b.min && preco < b.max;
      var cand = { preco: preco, taxa: fee, faixa: b.label, valida: inBracket };
      if (inBracket && (!best || !best.valida)) best = cand;
      else if (!best) best = cand;
    });
    return best;
  }
  function calc(vals) {
    var material = num(vals.peso) / 1000 * num(vals.filamentoKg);
    var energia = num(vals.tempoH) * num(vals.consumoW) / 1000 * num(vals.tarifaKwh);
    var custo = material + energia + num(vals.embalagem) + num(vals.outros);
    var imposto = num(vals.imposto) / 100;
    var margem = num(vals.margem) / 100;
    var shopee = solve(custo, imposto, margem, [
      { min: 0, max: 80, pct: 0.20, fixo: 4.50, label: '20% + R$ 4,50' },
      { min: 80, max: 100, pct: 0.14, fixo: 16, label: '14% + R$ 16' },
      { min: 100, max: 200, pct: 0.14, fixo: 20, label: '14% + R$ 20' },
      { min: 200, max: Infinity, pct: 0.14, fixo: 26, label: '14% + R$ 26' }
    ]);
    var tiktokBase = [
      { min: 0, max: 50, pct: 0.10, fixo: 4, label: '10% + R$ 4' },
      { min: 50, max: Infinity, pct: 0.06, fixo: 6, label: '6% + R$ 6' }
    ];
    var tiktok = solve(custo, imposto, margem, tiktokBase);
    var tiktokEnvio = solve(custo, imposto, margem, tiktokBase.map(function (b) {
      return { min: b.min, max: b.max, pct: b.pct, fixo: b.fixo, extraPct: 0.06, extraCap: 50, label: b.label + ' + 6% envio' };
    }));
    var direta = solve(custo, imposto, margem, [
      { min: 0, max: Infinity, pct: 0, fixo: 0, label: 'sem taxa de plataforma' }
    ]);
    return { material: material, energia: energia, custo: custo, imposto: imposto, margem: margem,
             canais: [
               { nome: 'Shopee', r: shopee },
               { nome: 'TikTok Shop', r: tiktok },
               { nome: 'TikTok Shop + Programa de Envio', r: tiktokEnvio },
               { nome: 'Venda direta (WhatsApp/Pix)', r: direta }
             ] };
  }
  function build() {
    if (document.getElementById('bv-calc-btn')) return;
    var btn = document.createElement('button');
    btn.id = 'bv-calc-btn';
    btn.textContent = '💰 CALCULADORA DE PREÇO';
    btn.style.cssText = 'position:fixed;left:auto;right:18px;width:248px;text-align:center;box-sizing:border-box;bottom:18px;z-index:99990;background:#2a2a3c;color:#e0e0e0;border:1px solid #00d4ff;border:0;border-radius:999px;padding:12px 18px;font:600 13px system-ui;white-space:nowrap;box-shadow:0 6px 20px rgba(0,0,0,.35);cursor:pointer';
    document.body.appendChild(btn);

    var overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;inset:0;z-index:99991;background:rgba(0,0,0,.55);display:none;align-items:center;justify-content:center;padding:16px';
    var saved = {};
    try { saved = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) {}
    var inputsHtml = fields.map(function (f) {
      var v = saved[f[0]] !== undefined ? saved[f[0]] : f[2];
      return '<label style="display:block;margin:0 0 10px;font-size:13px;color:#cbd5e1">' + f[1] +
        '<input data-k="' + f[0] + '" value="' + v + '" inputmode="decimal" style="display:block;width:100%;margin-top:4px;padding:9px 10px;border:1px solid #3a3a4c;background:#2a2a3c;color:#e0e0e0;border-radius:8px;font-size:15px;box-sizing:border-box"></label>';
    }).join('');
    overlay.innerHTML =
      '<div style="background:#1e1e2e;color:#e0e0e0;border:1px solid #3a3a4c;border-radius:16px;max-width:860px;width:100%;max-height:92vh;overflow:auto;padding:22px;font-family:system-ui">' +
      '<div style="display:flex;justify-content:space-between;align-items:center"><h2 style="margin:0;font-size:20px">💰 CALCULADORA DE CUSTO E PREÇO DE VENDA</h2>' +
      '<button id="bv-calc-close" style="border:0;background:#2a2a3c;color:#e0e0e0;border-radius:8px;padding:6px 12px;cursor:pointer">Fechar</button></div>' +
      '<p style="color:#94a3b8;font-size:13px">Preencha os custos e a margem que quer ganhar. O preço sugerido já considera as taxas atuais da Shopee e do TikTok Shop (pesquisadas em 12/2026) e o imposto informado.</p>' +
      '<div style="display:grid;grid-template-columns:1fr 1.2fr;gap:22px"><div>' + inputsHtml + '</div>' +
      '<div id="bv-calc-out"></div></div></div>';
    document.body.appendChild(overlay);

    function render() {
      var vals = {};
      overlay.querySelectorAll('input[data-k]').forEach(function (i) { vals[i.dataset.k] = i.value; });
      try { localStorage.setItem(KEY, JSON.stringify(vals)); } catch (e) {}
      var r = calc(vals);
      var html = '<div style="background:#23233a;border:1px solid #00d4ff;border-radius:12px;padding:14px;margin-bottom:14px">' +
        '<div>Material: <b>' + brl(r.material) + '</b> · Energia: <b>' + brl(r.energia) + '</b></div>' +
        '<div style="font-size:17px;margin-top:6px">Custo total de produção: <b>' + brl(r.custo) + '</b></div></div>';
      r.canais.forEach(function (c) {
        if (!c.r) return;
        var lucro = c.r.preco * r.margem;
        var imp = c.r.preco * r.imposto;
        html += '<div style="border:1px solid #3a3a4c;background:#23233a;border-radius:12px;padding:14px;margin-bottom:10px">' +
          '<div style="display:flex;justify-content:space-between;align-items:baseline"><b>' + c.nome + '</b>' +
          '<span style="font-size:22px;font-weight:700;color:#00d4ff">' + brl(c.r.preco) + '</span></div>' +
          '<div style="font-size:13px;color:#94a3b8;margin-top:4px">Taxa da plataforma (' + c.r.faixa + '): ' + brl(c.r.taxa) +
          (imp > 0 ? ' · Imposto: ' + brl(imp) : '') +
          ' · <b>Lucro: ' + brl(lucro) + '</b></div></div>';
      });
      html += '<p style="font-size:12px;color:#94a3b8">Shopee: até R$ 79,99 = 20% + R$ 4,50; acima, 14% + R$ 16/20/26 por faixa. TikTok Shop: abaixo de R$ 50 = 10% + R$ 4; a partir de R$ 50 = 6% + R$ 6; Programa de Envio soma 6% (teto R$ 50). Confira as taxas vigentes na central do vendedor.</p>';
      overlay.querySelector('#bv-calc-out').innerHTML = html;
    }
    overlay.querySelectorAll('input[data-k]').forEach(function (i) { i.addEventListener('input', render); });
    btn.addEventListener('click', function () { overlay.style.display = 'flex'; render(); });
    overlay.querySelector('#bv-calc-close').addEventListener('click', function () { overlay.style.display = 'none'; });
    overlay.addEventListener('click', function (e) { if (e.target === overlay) overlay.style.display = 'none'; });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
  // exposto para testes
  window.__bvCalc = calc;
})();
