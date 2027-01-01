# O Tempo de Deus e o Tempo dos Homens

**Um momento finito e um momento infinito**

Obra de **GENIALIDADE PRODUÇÕES**, na área de **ARTES**, de autoria de **Adriano Gomes da Silva**. Este repositório contém o site responsivo, a base do aplicativo instalável (PWA), o leitor bíblico e ferramentas de estudo relacionadas à obra.

## Identidade e separação

- **Nome do projeto:** O Tempo de Deus e o Tempo dos Homens.
- **Autor:** Adriano Gomes da Silva.
- **Vínculo editorial:** GENIALIDADE PRODUÇÕES → ARTES.
- **Natureza:** obra literária integrada à área de Artes, com site e aplicativo dedicados.
- **Prioridade de conteúdo:** Bíblia, leitura, estudos e investigação dos conceitos da obra.
- O site e o aplicativo são produtos digitais da obra dentro da estrutura de GENIALIDADE PRODUÇÕES; não representam uma editora ou organização independente.

## O que está implementado

- Site responsivo com apresentação da obra e do autor.
- Base PWA e instruções de instalação; o ambiente de preview está disponível por HTTPS. A publicação oficial de produção permanece desativada.
- Leitor bíblico conectado à fonte BLIVRE Textus Receptus, com navegação por livros e capítulos, pesquisa de referências e palavras, favoritos, destaques, anotações e histórico local.
- Caderno de investigação para perguntas, fontes e definições.
- Catálogo de traduções com licença e proveniência identificadas.
- Documento de trabalho com as sete referências visuais e bíblicas, incluindo a especificação aprovada da **Bússola Cósmica da Redenção — a Cruz Vazia e a Vitória de Cristo**.

## Bíblia: proveniência e limites

A primeira edição conectada é a Bíblia Livre (BLIVRE), Textus Receptus, sob CC BY 3.0 Brasil, com atribuição aos autores Diego Santos, Mario Sérgio e Marco Teles. A variante Nestle 1904 permanece separada.

O leitor carrega arquivos F4 originais sob demanda, fixados por commit. A edição integral ainda não foi importada e validada localmente: o estado continua not-imported. A inspeção estrutural preliminar identificou 66 arquivos, 1.189 capítulos e 31.101 marcadores de versículos; isso não substitui hashes do pacote arquivado, validação independente de sequência/conteúdo nem revisão editorial.

## Capa

A apresentação principal usa somente a parte frontal da capa original aprovada. O caminho esperado é assets/capa-frente-tempo-de-deus.jpg. O arquivo de imagem ainda precisa ser incluído no repositório; até lá, o site mostra um fallback identificado e não simula que a imagem está publicada.

## Desenvolvimento e segurança

- Branch de trabalho: feat/site-app-foundation.
- PR #1 permanece aberta em rascunho; não foi mesclada.
- A branch main permanece preservada; nenhuma publicação de produção foi autorizada.
- O projeto Cloudflare Pages **tempo-de-deus-preview** está configurado para previews da branch feat/site-app-foundation; os deploys de produção estão desativados.
- Preview mais recente verificado nesta atualização: https://9a5073f2.tempo-de-deus-preview.pages.dev — commit 618f67133f2d375084e50980e30ba791cc3a0af6; build e deploy concluídos com sucesso.
- Service Worker usa cache tempo-de-deus-shell-v13; teste offline em dispositivo real ainda pendente.
- A URL de preview serve para avaliação técnica, não constitui publicação oficial de produção.

## Validação

npm test — testes automatizados.

npm run validate:bible — proveniência e estado do catálogo.

npm run validate:deployment — pré-validação dos arquivos estáticos e PWA.

A aprovação automatizada não substitui revisão editorial, teste em aparelho real, validação integral do corpus ou aprovação explícita de publicação.

## Documentação de continuidade

- docs/CONTINUIDADE-E-PLANO-DE-APERFEICOAMENTO-2027-01-01.md — histórico e plano cumulativo.
- docs/AS-SETE-IMAGENS-REFERENCIAS-BIBLICAS-E-VISUAIS.md — sete referências e diretrizes da Bússola Cósmica da Redenção.
