# Verificação da fonte de distribuição — BLIVRE

**Verificado em:** 2026-12-31  
**Estado:** fonte identificada; leitor F4 TR conectado; validação integral do corpus e teste offline real ainda pendentes.

## Registro da edição publicada no eBible.org

A ficha específica da Bíblia Livre no eBible.org identifica:
- ID de distribuição: `porbr2018` / `PORBLJ`.
- Idioma e variante: português, Brasil (`pt-BR`).
- Base textual indicada na ficha: edição Textus Receptus.
- Créditos: Diego Santos, Mario Sérgio e Marco Teles.
- Data de atualização exibida pela ficha: 2026-11-28.
- Licença exibida na ficha específica: Creative Commons Atribuição 3.0 Brasil (CC BY 3.0 BR).
- Formatos listados: HTML móvel compactado, EPUB, PDF, Sword, USFX, USFM, entre outros.

Fonte primária da distribuição: https://www.ebible.org/details.php?id=porbr2018  
Página de leitura: https://www.ebible.org/porbr2018/  
Arquivo HTML compactado listado na ficha: https://www.ebible.org/Scriptures/porbr2018_html.zip

## Reconciliação de licença e variantes

O README do repositório BLIVRE também declara CC BY 3.0 Brasil e distingue os diretórios/saídas `tr` (Textus Receptus) e `n4` (Nestle 1904). A ficha atual do eBible.org, atualizada em 2026-11-28, confirma CC BY 3.0 Brasil para a distribuição `porbr2018`.

Uma página antiga de detalhes do eBible.org, consultada em resultados arquivados, exibe CC BY 4.0 Brasil e data de atualização de 2022-03-08. Como há divergência histórica entre páginas de distribuição, não se deve copiar essa licença antiga para o pacote atual. Na importação, registrar a licença constante dos metadados do próprio arquivo/pacote obtido e guardar uma cópia desses metadados junto do registro de proveniência. Se os metadados do pacote divergirem da ficha atual, suspender a importação até resolver a divergência.

A página de distribuição `porbr2018` descreve a edição Textus Receptus. A edição `n4` existe separadamente no repositório oficial, em `textos/f4/n4`, no commit `a315a15e9f4d01883b62206fe441d57762f126b3` (versão 2025.1.0). O repositório também contém `LICENCA.md` com CC BY 3.0 Brasil. O registro da versão-fonte não substitui o download, hash e validação do corpus; não misturar as duas.

## Fonte F4 usada pelo leitor TR

O leitor usa os arquivos originais do diretório `textos/f4/tr/` do repositório `https://github.com/blivre/BibliaLivre`, fixados no commit `a315a15e9f4d01883b62206fe441d57762f126b3`. A árvore desse commit contém 66 arquivos de livros F4, com tamanho total informado pela árvore Git de 4.497.821 bytes. O manifesto do aplicativo fixa o commit e mapeia os arquivos por ID canônico de livro.

Esse é o formato F4 original, não o pacote USFM `porbr2018_usfm.zip` do eBible.org. O leitor mantém F4 e não faz conversão silenciosa. A licença do repositório BLIVRE (`LICENCA.md`) é CC BY 3.0 Brasil e a atribuição integral é exibida no aplicativo. O texto é obtido sob demanda do endereço raw do commit fixado; o Service Worker só permite cache desse caminho TR específico.

A conexão do leitor e os testes automatizados não equivalem à validação integral dos 66 arquivos. O aplicativo ainda não registra SHA-256 de um pacote original arquivado, não compara contagens canônicas de versículos nem conclui revisão editorial. A variante N4 permanece separada e sem leitor conectado.

## Próximas verificações obrigatórias

1. Obter o pacote oficial sem alterar seu conteúdo textual.
2. Registrar data/hora de obtenção, URL final, nome, tamanho e SHA-256 do arquivo original.
3. Extrair em área de preparação isolada e confirmar que o formato e a licença pertencem à edição pretendida.
4. Conferir os 66 livros, capítulos e versículos contra o índice oficial, sem assumir que a lista de livros prova a integridade do corpus local.
5. Validar UTF-8, acentos, referências, marcadores e consistência de navegação.
6. Guardar atribuição e licença junto da edição no aplicativo.
7. Só então marcar a edição como importada e validada; até lá, manter o estado de validação pendente mesmo com o leitor F4 conectado.

## Créditos

Bíblia Livre (BLIVRE), Copyright © Diego Santos, Mario Sérgio e Marco Teles. Fonte: https://sites.google.com/site/biblialivre/ — fevereiro de 2018. Licença Creative Commons Atribuição 3.0 Brasil: https://creativecommons.org/licenses/by/3.0/br/. Reprodução permitida desde que devidamente mencionados fonte e autores.


## Leitura complementar dos arquivos F4 — 01/01/2027

Foi feita uma inspeção direta dos 66 arquivos da edição Textus Receptus no commit-fonte fixado `a315a15e9f4d01883b62206fe441d57762f126b3`, sem copiar o texto para o repositório do aplicativo:

- Os 66 arquivos responderam e apresentaram um único marcador `\\ubs-code`, correspondente ao código esperado do livro.
- A contagem de capítulos de cada arquivo corresponde à estrutura de referência do catálogo: 66 livros e 1.189 capítulos.
- Foram identificados 31.101 marcadores `\\v` nos arquivos consultados.
- Não foram encontrados rótulos de versículos com sufixos alfabéticos nesta amostra completa.
- O arquivo de Salmos contém 116 marcadores `\\psalm-title`. O parser agora associa cada título ao Salmo seguinte e a interface o apresenta antes dos versículos.

**Limite desta inspeção:** ela confirma disponibilidade dos arquivos, códigos, capítulos e marcadores encontrados, mas não equivale à importação local do corpus, à validação independente de sequência e conteúdo versículo por versículo, ao arquivamento do pacote original com SHA-256 ou à revisão editorial. O estado de importação permanece `not-imported`.