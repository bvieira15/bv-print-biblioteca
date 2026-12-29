# BV Print Biblioteca — notas do fork

Fork público em pt-BR da BV Print 3D, publicado em https://github.com/bvieira15/bv-print-biblioteca com créditos e licença MIT preservados.

## Origem

- Upstream direto: https://github.com/TargiX/PrintSilo — branch `printsilo`
- Commit copiado: `4c1ae7263863f92eef668ab6d675121545030f86` (versão 3.0.17, 2026-12-29 no fuso do autor)
- Upstream original: Printventory, da TechJeeper Designs
- Licença: MIT — `LICENSE.txt` preservado, com os copyrights do Printventory e do PrintSilo
- Copiado sem `.git` (sem hooks) e sem `node_modules`

## Como a tradução funciona

A tradução é uma **camada**, no mesmo espírito do `brand.js` do PrintSilo, para
sobreviver a merges do upstream sem reescrever milhares de linhas:

- `pt-BR.js` — dicionário EN → pt-BR + padrões para textos com números/nomes
  interpolados + observador de DOM que traduz textos, `title`, `placeholder`,
  `aria-label` e `alt` conforme a tela muda. Também exporta `translateText()`
  para o processo principal (menus nativos e diálogos, via `brand.js`).
- `brand.js` — renomeia Printventory/PrintSilo para **BV Print Biblioteca**
  (exceto frases de crédito), reorganiza o menu Ferramentas e traduz menus e
  diálogos nativos usando o `pt-BR.js`.
- Conteúdo do usuário **não** é traduzido: nomes de modelos, notas, caminhos,
  árvore de pastas, grade de arquivos e campos de texto ficam fora da camada.
- Identificadores de código, nomes de ferramentas MCP/API, variáveis de ambiente
  (`PRINTVENTORY_*`, `PRINTSILO_*`), nome do arquivo do banco (`printventory.db`)
  e nomes de produtos (Bambu Studio, OrcaSlicer, Spoolman…) foram mantidos para
  não quebrar compatibilidade, backup nem integrações.

Para corrigir ou acrescentar uma tradução: edite o dicionário em `pt-BR.js`
(chave = texto exato em inglês) e rode `npm run test:pt-br`.

## Renomeação

- `package.json`: `name` = `bv-print-biblioteca`, `productName` =
  `BV Print Biblioteca`, `appId` = `app.bvprint.biblioteca`, artefatos
  `BV-Print-Biblioteca-...`, atalhos do instalador Windows com o novo nome.
- Configuração da Microsoft Store (`appx`) removida: a identidade era do upstream.
- Scripts e workflows de publicação removidos (`publish:beta`, Discord, push
  de Docker/GitHub, upload de dist, build da Store, `.github/workflows`):
  fork privado não publica nada no upstream.
- Pasta de dados nova: `BV Print Biblioteca`. Na primeira abertura do app
  empacotado, uma biblioteca existente do PrintSilo ou do Printventory é
  **copiada** para ela; a original nunca é modificada.
- Docker: serviço/imagem/container `bv-print-biblioteca`, volume em
  `/root/.config/BV Print Biblioteca`.

## Privacidade e rede

- Telemetria do PrintSilo (Umami) **desligada de forma permanente**
  (`printsilo-analytics.js` → `isEnabled()` sempre `false`).
- Contagem de uso do Printventory (GoatCounter) já era bloqueada pelo fork.
- Checagem de atualização no GitHub do PrintSilo **desativada** em
  `checkForUpdates()`: atualizar é manual, com novo build deste fork.
- Continuam funcionando só as integrações que o usuário configurar (impressoras
  na rede local, Spoolman, fatiadores, IA com chave própria, MCP local).

## Compilar no Mac do Bruno

```bash
cd bv-print-biblioteca
npm install        # sem sudo; roda o postinstall do electron-builder
npm run build:mac  # gera dist/BV-Print-Biblioteca-<versão>-universal.dmg
```

- Build local, sem assinatura/notarização da Apple: na primeira abertura,
  botão direito no app → **Abrir**, ou liberar em Ajustes do Sistema →
  Privacidade e Segurança.
- Desenvolvimento sem compilar: `npm start` (o banco de dev fica em
  `printventory.db` na raiz do projeto, comportamento herdado do upstream).

## Atualizar a partir do upstream

1. Baixar o PrintSilo novo (branch `printsilo`) numa pasta separada.
2. Copiar por cima deste fork **preservando**: `pt-BR.js`, `pt-BR.test.js`,
   `brand.js`, `FORK-BV.md`, `LICENSE.txt` e as edições em `package.json`,
   `manifest.webmanifest`, `index.html` (título/lang/scripts), `main.js`
   (nome do app, migração da pasta, sem checagem de atualização, caminho do
   Windows), `printsilo-analytics.js` (telemetria desligada), `installer.nsh`,
   `scheduled-backup.js`, `Dockerfile` e `docker-compose.yml`.
3. Rodar `npm run test:pt-br` e os testes leves; procurar textos novos em
   inglês na interface e acrescentar ao dicionário de `pt-BR.js`.
4. Fazer backup da pasta de dados antes de instalar a versão nova.
