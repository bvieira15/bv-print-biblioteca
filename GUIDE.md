# BV Print Biblioteca — Gerenciador de modelos 3D

A BV Print Biblioteca é um aplicativo desktop para gerenciar sua coleção de
modelos de impressão 3D. É um fork em pt-BR do PrintSilo, baseado no
Printventory (TechJeeper Designs, licença MIT). Veja os créditos no
[README.md](README.md) e as notas do fork em [FORK-BV.md](FORK-BV.md).

## Recursos

### Arquivos

- Escaneia pastas em busca de arquivos STL e 3MF (limite de tamanho configurável, padrão: 50 MB)
- Escaneia arquivos ZIP em busca de modelos (quando ativado nas configurações)
- Mostra miniaturas dos modelos 3D
- Ordena por nome, tamanho ou data
- Acesso rápido à localização do arquivo
- Exclui arquivos limpando também o banco de dados
- Backup e restauração do banco de dados

### Organização dos modelos

- Tags para categorizar
- Designer de cada modelo
- Status de impressão (Quero imprimir, Na fila, Imprimindo, Impresso, Falhou)
- Filamentos (catálogo manual ou sincronização com o Spoolman)
- Links de origem e notas
- Relações entre modelos (pai/filho)
- **Grupos de pasta e ZIP**: modelos na mesma subpasta ou no mesmo ZIP aparecem
  como uma linha só; clique para expandir, botão direito → **Prévia** para ver
  todas as peças em 3D, clique duplo para os detalhes do grupo
- Licença de cada modelo

### Edição em lote

- Selecione vários modelos e edite de uma vez
- Atualize designer, origem, status e modelo pai em lote
- Selecione todos os visíveis com um clique
- Filtre por vários atributos

### Duplicados

- Encontra arquivos duplicados pelo conteúdo (hash)
- Compara duplicados pelas miniaturas
- Remove duplicados com facilidade

### Interface

- Modos de exibição: Lista, Prévia e Detalhado
- Cor de fundo dos modelos personalizável
- Temas de interface
- Menu de contexto com o botão direito
- Grade responsiva
- Busca e filtros em tempo real
- Gerenciador de tags
- Salvamento automático

### Dados

- Backup e restauração do banco
- Opção de apagar todos os dados dos modelos
- Miniaturas geradas automaticamente
- Gerar só as miniaturas que faltam (separado de regenerar todas)
- Regenerar todas as miniaturas
- Os metadados são preservados ao reescanear

### Formatos aceitos

- Arquivos STL
- Arquivos 3MF (incluindo imagem embutida)
- Arquivos ZIP (quando ativado em Configurações → Tipo de arquivo)
- Limite de tamanho configurável (padrão: 50 MB, ajustável em Tipo de arquivo)

### Busca e filtros

- Busca pelo nome do arquivo
- Filtros por: designer, pastas (árvore das bibliotecas escaneadas; arraste a
  borda do painel para redimensionar), status de impressão, tags, filamento,
  modelo pai e licença

### Metadados

- Tamanho e data de modificação do arquivo
- Miniaturas guardadas no banco
- Status de impressão (Não impresso, Quero imprimir, Na fila, Imprimindo, Impresso, Falhou)
- Registro de cada impressão com data, quantidade, filamentos e notas
- Notas personalizadas, links de origem e relações entre modelos

### IA

- Sugestões de tags com IA (OpenAI ou APIs compatíveis)
- Escolha do modelo de IA, tags em lote, mesclagem de tags, categorias,
  nível de detalhe e controle de concorrência

### Ferramentas avançadas

- **Roleta de impressão**: sorteia um modelo da coleção
- **Gerenciador de tags** e **editor de metadados** em lote
- **Duplicados (De-Dup)**: compara a biblioteca inteira ou só a visão atual
  (filtros de designer, tags, busca etc.), para coleções grandes não precisarem
  ser processadas de uma vez
- **Servidor MCP**: endpoint experimental em `/mcp` para um agente de IA local
  buscar na biblioteca, atualizar metadados e gravar miniaturas
  (Ferramentas → Servidor MCP)

## Onde ficam os dados

- **macOS**: `~/Library/Application Support/BV Print Biblioteca`
- **Windows**: `%LOCALAPPDATA%\BV Print Biblioteca`
- O banco e as miniaturas são preservados nas atualizações, e backups são
  criados automaticamente antes de atualizar
- Backups manuais pelo menu Backup/Restaurar
- **Importante**: faça um backup manual antes de desinstalar o aplicativo

## Primeiros passos

1. Abra a BV Print Biblioteca
2. Clique em **Escanear pasta** e escolha a pasta dos seus modelos
3. Aguarde o escaneamento inicial terminar
4. (Opcional) Ajuste as configurações:
   - **Tipo de arquivo**: limite de tamanho e suporte a ZIP
   - **Tema**: tema da interface e cor de fundo dos modelos
   - **Desempenho**: miniaturas
   - **IA**: chave e modelo para sugestões de tags
   - **Servidor MCP**: deixar um agente de IA local buscar na biblioteca
5. Comece a organizar seus modelos

## Modos de exibição

- **Lista**: tabela compacta, ideal para navegar rápido
- **Prévia**: miniaturas médias, com metadados básicos
- **Detalhado**: miniaturas grandes, com todas as informações

Troque pelos controles de exibição na interface.

## Status e histórico de impressão

Cada modelo tem um **status** (Não impresso, Quero imprimir, Na fila,
Imprimindo, Impresso, Falhou) e um **registro de impressões** opcional.

- Clique no selo do cartão para **registrar uma impressão** (data, resultado,
  quantidade, filamentos e notas). Registrar uma impressão com sucesso marca o
  modelo como Impresso e mostra a contagem de reimpressões.
- Shift + clique no selo troca o status sem criar registro.
- O painel de detalhes tem o seletor de status, o botão **Registrar impressão**
  e o histórico (que dá para excluir).
- Os filtros incluem cada status, além de **Já impresso** / **Nunca impresso**
  (baseados nos registros com sucesso, não só no status).
- Modelos antigos marcados apenas como Impresso mantêm o status com
  "Nenhuma impressão registrada ainda" até você preencher o histórico.

## Tags com IA

A IA sugere tags a partir da aparência e das características do modelo.

### Configurar

1. Vá em **Configurações → IA**
2. Informe a chave de API, se o provedor pedir (OpenAI, Claude, Gemini).
   Servidores locais compatíveis com OpenAI, como Ollama ou LM Studio, podem
   ficar sem chave.
3. Escolha o modelo de IA
4. Ajuste as opções: máximo de tags, estratégia de mesclagem, categorias,
   nível de detalhe e concorrência

### Usar

- Selecione um ou mais modelos
- Use o recurso de tags com IA no menu de contexto ou nas ferramentas
- Revise e aceite as tags sugeridas; elas são aplicadas conforme a estratégia
  de mesclagem escolhida

## Configurações

### IA

Chave de API (opcional para servidores locais), endpoint, modelo
(GPT-4o-mini, GPT-4 etc.), opções de geração de tags, mesclagem e concorrência.

### Tipo de arquivo

Limite de tamanho (padrão: 50 MB), ativar/desativar ZIP e preferências de tipo.

### Desempenho

Tamanho das miniaturas, renders simultâneos, tamanho do lote e otimizações.

### Fatiador

Cadastre um ou mais fatiadores (nome + caminho).

- **Abrir no fatiador** pelo menu de contexto (botão direito)
- **Enviar para o fatiador** na prévia 3D (modelo único ou grupo inteiro)
- No macOS, cada envio abre uma **nova instância** do fatiador, para os modelos
  carregarem mesmo com ele já aberto

### Grupos (pastas e ZIP)

Quando um escaneamento encontra **dois ou mais** STL/3MF na mesma pasta ou no
mesmo ZIP, eles aparecem como uma linha de **grupo** em vez de vários itens.

| Ação | Resultado |
| --- | --- |
| Clicar na linha do grupo | Expande ou recolhe os arquivos na grade |
| Botão direito → **Prévia** | Abre a **prévia 3D** com todas as peças lado a lado |
| Clique duplo na linha do grupo | Abre os **detalhes do grupo** (caminho, tamanhos, status, arquivos) |
| Chevron (▸ / ▾) | Expande ou recolhe os modelos individuais na grade |
| **Enviar para o fatiador** (na prévia) | Envia todos os STL/3MF do grupo para o fatiador escolhido |

**Observações:**

- Pastas com um arquivo só não viram grupo (continuam como modelo normal).
- A prévia do grupo mostra até 32 peças STL/3MF por abertura; grupos maiores
  mostram as 32 primeiras, com um aviso.
- Arquivos dentro de ZIP são extraídos para um temporário antes de ir ao
  fatiador, igual ao menu de contexto.

### Pasta principal (STL Home)

Defina as pastas padrão de escaneamento e de operações de arquivo, com acesso
rápido às pastas mais usadas.

### Tema

Tema da interface e cor de fundo dos modelos.

### Servidor MCP

- Experimental: ao usar, você assume o risco; pode mudar, quebrar ou expor os
  dados da biblioteca para quem alcançar o endpoint
- Desktop: ative um listener MCP local enquanto o app estiver aberto
  (Ferramentas → Servidor MCP)
- Docker/Servidor: o MCP fica sempre disponível em `http://<host>:5000/mcp`
- Agentes podem buscar na biblioteca, ler detalhes (incluindo o caminho no
  disco), atualizar metadados e definir miniaturas com PNG ou JPEG

## Dicas

### Organização

- Use tags para categorizar, o modo de edição em lote para operações em massa
  e o gerenciador de tags para manter tudo limpo
- Ligue modelos relacionados como pai/filho
- Fique de olho nas linhas de grupo de pasta/ZIP quando um projeto de várias
  peças for escaneado junto; botão direito → **Prévia** mostra todas as peças

### Tags com IA

- Comece com um lote pequeno para testar a configuração
- Use a estratégia de mesclagem para combinar com as tags existentes
- Ajuste o nível de detalhe conforme a necessidade e revise as sugestões antes
  de aceitar

### Exibição

- Lista para navegar rápido em coleções grandes (grupos aparecem como uma linha
  com a contagem de peças); Detalhado para revisar antes de imprimir; Prévia
  como meio-termo

### Desempenho

- Ajuste o tamanho das miniaturas se a renderização estiver lenta, reduza os
  renders simultâneos se houver problema de desempenho e use **Gerar miniaturas
  que faltam** em vez de regenerar tudo

### Manutenção

- Backups regulares, pelo menu Backup/Restaurar
- Verifique duplicados de tempos em tempos com a ferramenta de duplicados
  (dá para limitar à visão atual)
- Use a Roleta de impressão para redescobrir modelos esquecidos
- Apague modelos que não existem mais para manter o banco limpo
