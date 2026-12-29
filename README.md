# BV Print Biblioteca

<img src="logo.png" alt="BV Print Biblioteca" width="128">

**Sua biblioteca de modelos 3D em português brasileiro.** 🇧🇷

O BV Print Biblioteca organiza todos os seus arquivos **STL e 3MF** num só
lugar: escaneia suas pastas, mostra miniaturas de cada modelo, e você busca,
filtra, etiqueta e monta sua fila de impressão sem ficar caçando arquivo em
pasta perdida.

![Tela principal da biblioteca](docs/screenshots/01-biblioteca.jpg)

---

## 📥 Baixar e instalar

### 🍎 macOS (Intel e Apple Silicon)

1. Baixe o **[BV-Print-Biblioteca-3.0.17-universal.dmg](https://github.com/bvieira15/bv-print-biblioteca/releases/download/v3.0.17/BV-Print-Biblioteca-3.0.17-universal.dmg)**
2. Abra o DMG e arraste o **BV Print Biblioteca** para a pasta **Aplicativos**
3. Na primeira abertura, clique com o **botão direito** no app e escolha
   **Abrir** (o app não tem assinatura da Apple, então o macOS pede essa
   confirmação uma única vez). Se mesmo assim bloquear, libere em
   **Ajustes do Sistema → Privacidade e Segurança → Abrir mesmo assim**

### 🪟 Windows

1. Baixe o **[BV-Print-Biblioteca-Setup-3.0.17.exe](https://github.com/bvieira15/bv-print-biblioteca/releases/download/v3.0.17/BV-Print-Biblioteca-Setup-3.0.17.exe)**
2. Execute o instalador e siga o assistente em português
3. Se o Windows SmartScreen mostrar "O Windows protegeu o computador", clique
   em **Mais informações → Executar assim mesmo** (o instalador não tem
   assinatura digital)

> Todas as versões ficam na página de
> **[Releases](https://github.com/bvieira15/bv-print-biblioteca/releases)**.

---

## 🚀 Primeiros passos

1. **Abra o programa.** Na primeira vez, ele mostra um guia rápido de
   boas-vindas.
2. **Clique em "Escanear pasta"** (canto esquerdo) e escolha a pasta onde
   ficam seus modelos — pode ser a pasta Downloads, uma pasta "Modelos 3D",
   um HD externo, o que você usar. O programa varre as subpastas também.
3. **Aguarde as miniaturas.** Ele gera uma imagem de cada modelo
   automaticamente. Bibliotecas grandes levam alguns minutos na primeira vez;
   depois fica tudo salvo.
4. **Pronto!** Seus modelos aparecem em grade, com nome, tamanho e foto.
   Use a busca no canto esquerdo para encontrar qualquer modelo pelo nome.

![Detalhes de um modelo](docs/screenshots/02-detalhes.jpg)

Clicando num modelo, você abre os **detalhes**: arquivos que fazem parte dele,
tamanho, tags, designer, status de impressão e notas.

---

## ✨ O que dá pra fazer

### Organizar a biblioteca
- **Busca e filtros** por nome, tag, coleção, designer, status de impressão
  e muito mais, com buscas salvas para reutilizar
- **Tags e coleções** para agrupar modelos do seu jeito (ex.: "chaveiros",
  "placas Pix", "encomendas")
- **Avaliação com estrelas e favoritos** para destacar os melhores
- **Duplicados**: encontra arquivos repetidos na biblioteca e ajuda a limpar,
  mandando as cópias extras para a Lixeira
- **Pastas**: navegue pela estrutura de pastas original dos seus arquivos

### Controlar as impressões
- **Fila de impressão** em colunas — *Quero imprimir → Na fila → Imprimindo →
  Impresso / Falhou* — é só arrastar os modelos entre as colunas

![Fila de impressão](docs/screenshots/03-fila.jpg)

- **Histórico de impressão** com datas, reimpressões e observações
- **Filamentos e custos**: cadastre seus rolos, preços e calcule quanto custa
  imprimir cada modelo
- **Impressoras**: descubra impressoras Bambu Lab na rede, acompanhe
  manutenção e estoque de peças de reposição

### Trabalhar mais rápido
- **Abrir no fatiador** (Bambu Studio, OrcaSlicer etc.) direto da biblioteca
- **Modo de edição múltipla** para etiquetar vários modelos de uma vez
- **Backup e restauração** da biblioteca em um clique
- **Extensão do Chrome** para salvar modelos da web direto na biblioteca
- **Modo servidor/Docker** para acessar a biblioteca de outros aparelhos
  na rede local

---

## ❓ Perguntas frequentes

**O programa apaga ou move meus arquivos?**
Não. Ele só lê suas pastas e guarda as informações num banco de dados próprio.
Seus STL/3MF ficam exatamente onde estão. A única exceção é a limpeza de
duplicados, que só move arquivos para a Lixeira quando você confirma.

**Preciso pagar alguma coisa?**
Não. É gratuito e de código aberto (licença MIT).

**Funciona sem internet?**
Sim, tudo roda local no seu computador. Sem telemetria e sem conta.

**Onde ficam meus dados?**
- macOS: `~/Library/Application Support/BV Print Biblioteca/`
- Windows: `%LOCALAPPDATA%\BV Print Biblioteca\`

Faça backup dessa pasta (ou use o backup dentro do app) antes de trocar de
versão ou de computador.

**Já uso o PrintSilo ou o Printventory. Perco minha biblioteca?**
Não. Na primeira abertura, se existir uma biblioteca deles na máquina, ela é
**copiada** para a pasta nova — a original não é tocada.

**O antivírus/SmartScreen reclamou. É vírus?**
Não: é só porque o app não tem assinatura digital paga. O código-fonte está
todo neste repositório para quem quiser conferir ou compilar por conta própria.

---

## 🛠️ Compilar do código-fonte

Pré-requisitos: [Node.js](https://nodejs.org) LTS. No Mac, também as
ferramentas de linha de comando do Xcode (`xcode-select --install`).
Não use `sudo` no `npm install`.

```bash
git clone https://github.com/bvieira15/bv-print-biblioteca.git
cd bv-print-biblioteca
git checkout printsilo
npm install
npm start          # rodar em modo de desenvolvimento
npm run build:mac  # gerar o app/DMG do macOS (num Mac)
npm run build:win  # gerar o instalador do Windows (num Windows)
```

Detalhes do fork, da tradução e de como atualizar a partir do projeto
original: [FORK-BV.md](FORK-BV.md). Guia de uso completo: [GUIDE.md](GUIDE.md).

---

## 🙏 Origem e créditos

Este é um fork em pt-BR, mantido pela **BV Print 3D**, do
**[PrintSilo](https://github.com/TargiX/PrintSilo)** (de Ilya Moskovkin), que
por sua vez é um fork do
**[Printventory](https://github.com/TechJeeper/Printventory)**, criado pela
TechJeeper Designs. Todos os recursos vêm desses projetos — obrigado aos
autores e às comunidades. 🙌

O que mudou neste fork:
- Nome do programa: **BV Print Biblioteca** (app, janela, instaladores e
  pasta de dados)
- Interface, menus, diálogos e instalador traduzidos para **pt-BR**
- **Sem telemetria** e **sem checagem de atualização** do upstream
- Créditos originais e licença MIT preservados em [LICENSE.txt](LICENSE.txt)

## 📄 Licença

[MIT](LICENSE.txt) — use, copie e modifique livremente, mantendo os créditos.
