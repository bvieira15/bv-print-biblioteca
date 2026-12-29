/**
 * Testes leves da camada pt-BR e da marca BV Print Biblioteca.
 * Rodar: npm run test:pt-br   (não precisa de npm install)
 */
'use strict';

const assert = require('assert');
const { DICT, translateText } = require('./pt-BR');
const brand = require('./brand');

let passed = 0;
function check(name, fn) {
  fn();
  passed += 1;
  console.log(`ok - ${name}`);
}

check('dicionário tem cobertura ampla', () => {
  assert.ok(Object.keys(DICT).length > 2000, 'esperava mais de 2000 entradas');
});

check('textos principais da interface', () => {
  assert.strictEqual(translateText('Scan folder'), 'Escanear pasta');
  assert.strictEqual(translateText('Show all'), 'Mostrar tudo');
  assert.strictEqual(translateText('Print Queue'), 'Fila de impressão');
  assert.strictEqual(translateText('Settings'), 'Configurações');
  assert.strictEqual(translateText('Tools'), 'Ferramentas');
  assert.strictEqual(translateText('Cancel'), 'Cancelar');
  assert.strictEqual(translateText('Search models'), 'Buscar modelos');
});

check('status de impressão', () => {
  assert.strictEqual(translateText('Unprinted'), 'Não impresso');
  assert.strictEqual(translateText('Want'), 'Quero imprimir');
  assert.strictEqual(translateText('Queued'), 'Na fila');
  assert.strictEqual(translateText('Printing'), 'Imprimindo');
  assert.strictEqual(translateText('Printed'), 'Impresso');
  assert.strictEqual(translateText('Failed'), 'Falhou');
});

check('contagens dinâmicas', () => {
  assert.strictEqual(translateText('0 models in view'), '0 modelos em exibição');
  assert.strictEqual(translateText('Deleting 3 of 10'), 'Excluindo 3 de 10');
  assert.strictEqual(translateText('3 days ago'), 'há 3 dias');
  assert.strictEqual(translateText('Page 2 of 5'), 'Página 2 de 5');
});

check('espaços ao redor são preservados', () => {
  assert.strictEqual(translateText('  Cancel  '), '  Cancelar  ');
});

check('conteúdo do usuário não é alterado', () => {
  assert.strictEqual(translateText('Meu modelo legal.stl'), 'Meu modelo legal.stl');
  assert.strictEqual(translateText('Bambu Studio'), 'Bambu Studio');
});

check('renomeação para BV Print Biblioteca', () => {
  assert.strictEqual(brand.name, 'BV Print Biblioteca');
  assert.strictEqual(brand.renameText('Welcome to Printventory'), 'Welcome to BV Print Biblioteca');
  assert.strictEqual(brand.renameText('PrintSilo'), 'BV Print Biblioteca');
  assert.strictEqual(translateText('Welcome to Printventory!'), 'Bem-vindo à BV Print Biblioteca!');
});

check('créditos mantêm os nomes originais', () => {
  assert.strictEqual(
    brand.renameText('Based on Printventory by TechJeeper'),
    'Based on Printventory by TechJeeper'
  );
  assert.strictEqual(
    brand.renameText('PrintSilo is an independent fork of Printventory'),
    'PrintSilo is an independent fork of Printventory'
  );
  assert.ok(brand.BRAND.copyrightHtml.includes('Printventory'));
  assert.ok(brand.BRAND.copyrightHtml.includes('PrintSilo'));
});

check('menu Ferramentas reorganizado e traduzido', () => {
  const menu = brand.brandMenuTemplate([
    { label: 'Tools', submenu: [
      { label: 'Purge Models' },
      { label: 'Print Queue' },
      { label: 'Collections' },
      { label: 'Backup/Restore' },
      { label: 'De-Dup' }
    ] },
    { label: 'Help', submenu: [
      { label: 'About' },
      { label: 'Discord' },
      { label: 'GitHub' }
    ] }
  ]);
  assert.strictEqual(menu[0].label, 'Ferramentas');
  const labels = menu[0].submenu.map((i) => i.label).filter(Boolean);
  assert.ok(labels.indexOf('Fila de impressão') < labels.indexOf('Backup/Restaurar'));
  const advanced = menu[0].submenu.find((i) => i.label === 'Avançado');
  assert.ok(advanced, 'submenu Avançado existe');
  assert.deepStrictEqual(advanced.submenu.map((i) => i.label), ['Apagar modelos']);
  assert.strictEqual(menu[1].label, 'Ajuda');
  assert.ok(!menu[1].submenu.some((i) => i.label === 'Discord'));
});

check('diálogos nativos traduzidos', () => {
  const opts = brand.brandDialogOptions({
    title: 'Select Directory',
    buttons: ['Cancel', 'Open']
  });
  assert.strictEqual(opts.title, 'Selecione a pasta');
  assert.deepStrictEqual(opts.buttons, ['Cancelar', 'Abrir']);
});

console.log(`\n${passed} testes passaram.`);
