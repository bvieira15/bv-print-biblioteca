'use strict';

function $(id) {
  return document.getElementById(id);
}

function setStatus(kind, text) {
  const el = $('status');
  el.className = 'status' + (kind ? ' ' + kind : '');
  el.textContent = text || '';
}

function fillForm(data) {
  $('parentModel').value = (data && data.parentModel) || '';
  $('designer').value = (data && data.designer) || '';
  $('license').value = (data && data.license) || '';
  $('source').value = (data && (data.source || data.url)) || '';
  $('notes').value = (data && data.notes) || '';
}

function readForm() {
  return {
    parentModel: $('parentModel').value.trim() || null,
    designer: $('designer').value.trim() || null,
    license: $('license').value.trim() || null,
    source: $('source').value.trim() || null,
    notes: $('notes').value.trim() || null
  };
}

async function enrichInPopup(data, tabUrl) {
  if (!self.PrintventoryExtract || typeof self.PrintventoryExtract.enrichFromApi !== 'function') {
    return data;
  }
  const href = (data && (data.source || data.url)) || tabUrl;
  const catalog = self.PrintventoryExtract.parseCatalog(href);
  if (!catalog || !catalog.isModelPage) return data;
  try {
    const api = await self.PrintventoryExtract.enrichFromApi(catalog, fetch);
    if (!api || (!api.designer && !api.parentModel && !api.notes)) return data;
    return {
      url: (data && data.url) || catalog.canonicalHref,
      source: (data && data.source) || catalog.canonicalHref,
      catalogId: catalog.id,
      site: catalog.site,
      parentModel: api.parentModel || (data && data.parentModel) || catalog.slugTitle,
      designer: api.designer || (data && data.designer) || null,
      notes: api.notes || (data && data.notes) || null,
      license: api.license || (data && data.license) || 'Unknown'
    };
  } catch (e) {
    return data;
  }
}

function loadActive() {
  setStatus('', 'Lendo a página…');
  chrome.runtime.sendMessage({ action: 'extractActiveTab' }, async (response) => {
    if (chrome.runtime.lastError) {
      setStatus('err', chrome.runtime.lastError.message);
      return;
    }
    if (!response || !response.ok) {
      setStatus('err', (response && response.error) || 'Não foi possível ler esta aba');
      return;
    }
    let data = response.data;
    if (!data) {
      data = self.PrintventoryExtract && self.PrintventoryExtract.metadataFromUrl
        ? self.PrintventoryExtract.metadataFromUrl(response.tab && response.tab.url)
        : null;
    }
    if (!data) {
      setStatus('err', 'Not a supported model page. Open MakerWorld, Printables, Thingiverse, Thangs, Cults3D, or MyMiniFactory.');
      fillForm({ source: response.tab && response.tab.url });
      $('addPage').disabled = true;
      return;
    }
    fillForm(data);
    if (!data.designer || !data.notes || !data.license || data.license === 'Unknown') {
      setStatus('', 'Buscando detalhes do modelo…');
      data = await enrichInPopup(data, response.tab && response.tab.url);
      fillForm(data);
    }
    $('addPage').disabled = false;
    setStatus('ok', 'Confira os campos e clique em Adicionar página — ou baixe o arquivo.');
  });
}

$('refresh').addEventListener('click', loadActive);

$('addPage').addEventListener('click', () => {
  const data = readForm();
  if (!data.source && !data.parentModel) {
    setStatus('err', 'Informe um título ou a URL de origem');
    return;
  }
  $('addPage').disabled = true;
  chrome.runtime.sendMessage({ action: 'queuePage', data: data }, (response) => {
    $('addPage').disabled = false;
    if (chrome.runtime.lastError) {
      setStatus('err', chrome.runtime.lastError.message);
      return;
    }
    if (response && response.ok) {
      setStatus('ok', 'Na fila em Downloads/PrintventoryInbox. A BV Print Biblioteca importa em até um minuto.');
    } else {
      setStatus('err', (response && response.error) || 'Falha ao gravar o arquivo da caixa de entrada');
    }
  });
});

$('openOptions').addEventListener('click', (e) => {
  e.preventDefault();
  chrome.runtime.openOptionsPage();
});

loadActive();
