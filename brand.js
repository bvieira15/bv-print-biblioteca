/**
 * BV Print Biblioteca — camada de marca e idioma.
 *
 * Fork em pt-BR do PrintSilo (fork do Printventory, MIT). Os arquivos do
 * upstream mantêm os textos originais; este arquivo renomeia o programa para
 * "BV Print Biblioteca", traduz menus nativos e diálogos (usando o dicionário
 * de pt-BR.js) e redireciona links do projeto, para merges do upstream não
 * tocarem nas linhas de marca/tradução.
 *
 * Carregado em dois lugares:
 *   processo principal: require('./brand').installMain(require('electron'))
 *   página:             <script src="pt-BR.js"></script>
 *                       <script src="brand.js"></script> (instala sozinho)
 */
(function (root, factory) {
  const brand = factory(root);
  if (typeof module === 'object' && module.exports) module.exports = brand;
  if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    root.BVPrintBrand = brand;
    // Compatibilidade com código do upstream que lê o global antigo.
    root.PrintSiloBrand = brand;
    brand.installRenderer();
  }
})(typeof self !== 'undefined' ? self : this, function (root) {
  'use strict';

  const NAME = 'BV Print Biblioteca';
  const PRINTSILO = 'PrintSilo';
  const UPSTREAM = 'Printventory';
  const REPO = 'https://github.com/TargiX/PrintSilo';
  const UPSTREAM_REPO = 'https://github.com/TechJeeper/Printventory';

  // Dicionário pt-BR: no processo principal via require, na página via global
  // (pt-BR.js é carregado antes deste arquivo no index.html).
  let translateText = (text) => text;
  try {
    if (typeof module === 'object' && module.exports && typeof require === 'function') {
      translateText = require('./pt-BR').translateText;
    } else if (root && root.BVPrintPtBR) {
      translateText = root.BVPrintPtBR.translateText;
    }
  } catch (e) { /* sem dicionário, só renomeia */ }

  const BRAND = {
    name: NAME,
    upstreamName: UPSTREAM,
    repo: REPO,
    repoLabel: 'github.com/TargiX/PrintSilo',
    upstreamRepo: UPSTREAM_REPO,
    // Sem checagem de atualização neste fork (ver FORK-BV.md); os campos ficam
    // para compatibilidade com o código do upstream.
    releasesPage: `${REPO}/releases/latest`,
    releasesApi: { hostname: 'api.github.com', path: '/repos/TargiX/PrintSilo/releases/latest' },
    copyrightHtml:
      'Copyright (c) 2026 Printventory (TechJeeper Designs)<br>' +
      'Copyright (c) 2026 Ilya Moskovkin (PrintSilo)<br>' +
      'Fork e tradução pt-BR: BV Print 3D (BV Print Biblioteca)'
  };

  // Frases de crédito mantêm os nomes originais.
  const KEEP = new RegExp(
    'PrintSilo is an independent fork of Printventory|O PrintSilo é um fork independente do Printventory' +
    '|(?:Based on|fork of|Built on|Baseado no|fork do|fork independente do) (?:Printventory|PrintSilo)' +
    '|(?:Printventory|PrintSilo) (?:by|\\(TechJeeper|project|é um fork|is an independent fork)' +
    '|Copyright \\(c\\) 2026 (?:Printventory|Ilya Moskovkin \\(PrintSilo\\))' +
    '|Printventory Watcher' +
    // URL do repositório original (link de crédito): renomear aqui fazia o
    // observer restaurar o rótulo e renomear de novo, em loop infinito
    // que travava a janela na primeira abertura.
    '|github\\.com/(?:TargiX/PrintSilo|TechJeeper/Printventory)',
    'g'
  );

  function renameText(text) {
    if (typeof text !== 'string') return text;
    if (text.indexOf(UPSTREAM) === -1 && text.indexOf(PRINTSILO) === -1) return text;
    const kept = [];
    const masked = text.replace(KEEP, (m) => { kept.push(m); return `\u0000${kept.length - 1}\u0000`; });
    return masked
      .replace(/Printventory/g, NAME)
      .replace(/PrintSilo/g, NAME)
      .replace(/\u0000(\d+)\u0000/g, (_, i) => kept[Number(i)]);
  }

  // Traduz e renomeia um texto visível (menus, diálogos, alertas).
  function localizeText(text) {
    if (typeof text !== 'string') return text;
    return renameText(translateText(text));
  }

  // Links do projeto original apontam para o PrintSilo (crédito); o link puro
  // do repositório upstream continua sendo o link de crédito.
  function mapUrl(url) {
    const s = String(url || '');
    if (/^https?:\/\/(www\.)?printventory\.com\/(public|beta)\.html/i.test(s)) return REPO;
    if (/^https?:\/\/(www\.)?printventory\.com/i.test(s)) return REPO;
    if (/^https?:\/\/(www\.)?patreon\.com\/Printventory/i.test(s)) return REPO;
    if (/^https?:\/\/discord\.gg\//i.test(s)) return `${REPO}/issues`;
    if (s.startsWith(`${UPSTREAM_REPO}?`) || s.startsWith(`${UPSTREAM_REPO}#`)) return REPO + s.slice(UPSTREAM_REPO.length);
    if (s.startsWith(`${UPSTREAM_REPO}/blob/main/`)) return `${REPO}/blob/printsilo/` + s.slice(`${UPSTREAM_REPO}/blob/main/`.length);
    return s;
  }

  // Menu Ajuda: um link para o PrintSilo, um de crédito ao Printventory, sem
  // entradas de doação/comunidade do upstream.
  const MENU_LABELS = {
    'Support Printventory': 'PrintSilo no GitHub',
    GitHub: 'Baseado no Printventory, da TechJeeper'
  };
  const MENU_DROP = new Set(['Discord', 'Patreon']);

  // Ferramentas: gerenciadores do dia a dia primeiro, tarefas da biblioteca em
  // seguida, configuração/manutenção em Avançado, com Apagar modelos por último
  // e separado. Itens novos do upstream caem em Avançado, nada some.
  // (Rótulos em inglês: a reorganização acontece antes da tradução.)
  const TOOLS_LAYOUT = [
    ['Print Queue', 'Collections', 'Tag Manager', 'Filament Manager', 'Printer Manager', 'Parts Manager'],
    ['De-Dup', 'Organize Library', 'Recently Removed', 'Print Roulette'],
    ['Backup/Restore']
  ];
  const ADVANCED_LAYOUT = [
    ['Clear New Flag', 'Generate Missing Thumbnails', 'Regenerate Thumbnails', 'Metadata Manager', 'Jobs Manager'],
    ['Browser Extension', 'MCP Server'],
    ['Purge Models']
  ];

  function arrangeTools(items) {
    const byLabel = new Map();
    const extra = [];
    items.forEach((item) => {
      if (!item || item.type === 'separator') return;
      if (typeof item.label === 'string' && !byLabel.has(item.label)) byLabel.set(item.label, item);
      else extra.push(item);
    });
    const take = (label) => { const item = byLabel.get(label); byLabel.delete(label); return item; };
    const groups = (layout) => layout.map((g) => g.map(take).filter(Boolean));
    const main = groups(TOOLS_LAYOUT);
    const advanced = groups(ADVANCED_LAYOUT);
    advanced.splice(advanced.length - 1, 0, [...byLabel.values(), ...extra]);
    const flat = (gs) => gs.filter((g) => g.length).reduce((out, g) => (out.length ? [...out, { type: 'separator' }, ...g] : g), []);
    const advancedItems = flat(advanced);
    const out = flat(main);
    if (advancedItems.length) out.push({ type: 'separator' }, { label: 'Advanced', submenu: advancedItems });
    return out;
  }

  function brandMenuTemplate(items) {
    if (!Array.isArray(items)) return items;
    const out = [];
    items.forEach((item) => {
      if (!item || typeof item !== 'object') { out.push(item); return; }
      if (MENU_DROP.has(item.label)) return;
      const next = { ...item };
      // Reorganiza Ferramentas com os rótulos originais, depois traduz tudo.
      if (next.label === 'Tools' && Array.isArray(next.submenu)) {
        next.submenu = arrangeTools(next.submenu);
      }
      if (typeof next.label === 'string') {
        next.label = MENU_LABELS[next.label] || localizeText(next.label);
      }
      if (Array.isArray(next.submenu)) next.submenu = brandMenuTemplate(next.submenu);
      out.push(next);
    });
    // Remover entradas pode deixar dois separadores seguidos.
    return out.filter((item, i, arr) => !(item && item.type === 'separator' && arr[i - 1] && arr[i - 1].type === 'separator'));
  }

  function brandDialogOptions(options) {
    if (!options || typeof options !== 'object') return options;
    const next = { ...options };
    ['title', 'message', 'detail', 'checkboxLabel'].forEach((k) => {
      if (typeof next[k] === 'string') next[k] = localizeText(next[k]);
    });
    if (Array.isArray(next.buttons)) next.buttons = next.buttons.map(localizeText);
    if (Array.isArray(next.filters)) {
      next.filters = next.filters.map((f) => (f && typeof f.name === 'string'
        ? { ...f, name: localizeText(f.name) }
        : f));
    }
    return next;
  }

  function installMain(electron) {
    const { Menu, shell, dialog } = electron || {};
    try {
      const build = Menu.buildFromTemplate.bind(Menu);
      Menu.buildFromTemplate = (template) => build(brandMenuTemplate(template));
    } catch (e) { console.error('[brand] menu hook failed:', e); }
    try {
      const open = shell.openExternal.bind(shell);
      shell.openExternal = (url, options) => open(mapUrl(url), options);
    } catch (e) { console.error('[brand] openExternal hook failed:', e); }
    try {
      ['showMessageBox', 'showMessageBoxSync'].forEach((fn) => {
        const orig = dialog[fn].bind(dialog);
        dialog[fn] = (win, opts) => (opts === undefined
          ? orig(brandDialogOptions(win))
          : orig(win, brandDialogOptions(opts)));
      });
      ['showOpenDialog', 'showOpenDialogSync', 'showSaveDialog', 'showSaveDialogSync'].forEach((fn) => {
        if (typeof dialog[fn] !== 'function') return;
        const orig = dialog[fn].bind(dialog);
        dialog[fn] = (win, opts) => (opts === undefined
          ? orig(brandDialogOptions(win))
          : orig(win, brandDialogOptions(opts)));
      });
      const showError = dialog.showErrorBox.bind(dialog);
      dialog.showErrorBox = (title, content) => showError(localizeText(title), localizeText(content));
    } catch (e) { console.error('[brand] dialog hook failed:', e); }
  }

  function installRenderer() {
    // Conteúdo do usuário (nomes de modelos, notas, listas de arquivos) nunca
    // é renomeado. A tradução em si é feita pela camada pt-BR.js.
    const SKIP = '.file-grid, #model-name, #mobile-details-name, #model-notes-preview, .notes-preview, .bundle-contents-list, #path-tree-container, #website-link, #upstream-link, textarea, input, script, style, code, [data-brand-keep]';
    const ATTRS = ['title', 'alt', 'aria-label', 'placeholder'];
    const hasOldName = (s) => s && (s.indexOf(UPSTREAM) !== -1 || s.indexOf(PRINTSILO) !== -1);

    const brandElement = (el) => {
      if (el.classList && el.classList.contains('tos-copyright')) {
        if (el.dataset.branded !== '1') { el.innerHTML = BRAND.copyrightHtml; el.dataset.branded = '1'; }
        return;
      }
      if (el.id === 'website-link' && el.textContent !== BRAND.repoLabel) el.textContent = BRAND.repoLabel;
      ATTRS.forEach((a) => {
        const v = el.getAttribute && el.getAttribute(a);
        if (hasOldName(v)) el.setAttribute(a, renameText(v));
      });
    };

    const brandTree = (rootNode) => {
      if (!rootNode) return;
      if (rootNode.nodeType === 3) {
        const p = rootNode.parentElement;
        if (p && !p.closest(SKIP) && hasOldName(rootNode.nodeValue)) {
          rootNode.nodeValue = renameText(rootNode.nodeValue);
        }
        return;
      }
      if (rootNode.nodeType !== 1 || rootNode.closest(SKIP)) return;
      brandElement(rootNode);
      rootNode.querySelectorAll('.tos-copyright, #website-link, [title], [alt], [aria-label], [placeholder]').forEach((el) => {
        if (!el.closest(SKIP)) brandElement(el);
      });
      if (!hasOldName(rootNode.textContent)) return;
      const walker = document.createTreeWalker(rootNode, NodeFilter.SHOW_TEXT);
      for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        if (!hasOldName(n.nodeValue)) continue;
        const p = n.parentElement;
        if (p && p.closest(SKIP)) continue;
        n.nodeValue = renameText(n.nodeValue);
      }
    };

    const brandHead = () => {
      if (hasOldName(document.title)) document.title = renameText(document.title);
      document.querySelectorAll('meta[name="apple-mobile-web-app-title"], meta[name="application-name"]').forEach((m) => {
        m.setAttribute('content', renameText(m.getAttribute('content') || ''));
      });
    };

    const start = () => {
      brandHead();
      brandTree(document.body);
      new MutationObserver((records) => {
        for (const r of records) {
          if (r.type === 'characterData') { brandTree(r.target); continue; }
          if (r.type === 'attributes') { if (r.target.closest && !r.target.closest(SKIP)) brandElement(r.target); continue; }
          r.addedNodes.forEach(brandTree);
        }
      }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
      const titleEl = document.querySelector('title');
      if (titleEl) new MutationObserver(brandHead).observe(titleEl, { childList: true, characterData: true, subtree: true });

      // Sobre: o link de crédito abre o projeto original; o link do site abre
      // o PrintSilo (também no modo servidor, sem o mapa do processo principal).
      document.addEventListener('click', (e) => {
        const link = e.target.closest && e.target.closest('#upstream-link, #website-link');
        if (!link) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        const url = link.id === 'upstream-link' ? UPSTREAM_REPO : REPO;
        if (window.electron && typeof window.electron.openExternal === 'function') window.electron.openExternal(url);
        else window.open(url, '_blank', 'noopener');
      }, true);
    };

    // Primeira abertura: o upstream abre um modal de licença invisível
    // (display:none no CSS) e espera o clique em Aceitar; se esse clique
    // não acontece, a tela fica presa no overlay de carregamento com o
    // documento inerte. Aceita assim que o modal abrir, com polling
    // porque o observer do printsilo-ui.js nem sempre dispara a tempo
    // quando a página carrega devagar / é recarregada pelo fallback.
    let gateTries = 0;
    const gateTimer = setInterval(() => {
      gateTries += 1;
      const dialog = document.getElementById('terms-of-service-dialog');
      if (dialog && dialog.open) {
        const accept = document.getElementById('accept-terms');
        if (accept) accept.click();
      }
      if ((dialog && !dialog.open && gateTries > 5) || gateTries > 300) {
        clearInterval(gateTimer);
      }
    }, 200);

    let started = false;
    const startOnce = () => {
      if (started || !document.body) return;
      started = true;
      start();
    };
    brandHead();
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', startOnce);
      // Se o DOMContentLoaded atrasar (recurso lento), começa mesmo assim:
      // o MutationObserver cobre o que ainda for entrar na página.
      setTimeout(startOnce, 3000);
    } else {
      startOnce();
    }
  }

  return {
    ...BRAND, BRAND, renameText, localizeText, mapUrl,
    brandMenuTemplate, brandDialogOptions, installMain, installRenderer
  };
});
