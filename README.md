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
- Base PWA e instruções de instalação. O preview está disponível por HTTPS e pode ser avaliado para instalação conforme os critérios do navegador; a publicação oficial de produção permanece desativada.
- Leitor bíblico conectado à fonte BLIVRE Textus Receptus, com navegação por livros e capítulos, pesquisa de referências e palavras, favoritos, destaques, anotações e histórico local.
- Caderno de investigação para perguntas, fontes e definições.
- Catálogo de traduções com licença e proveniência identificadas.
- Documento de trabalho com as sete referências visuais e bíblicas, incluindo a especificação aprovada da **Bússola Cósmica da Redenção — a Cruz Vazia e a Vitória de Cristo**.

## Bíblia: proveniência e limites

A primeira edição conectada é a Bíblia Livre (BLIVRE), Textus Receptus, sob CC BY 3.0 Brasil, com atribuição aos autores Diego Santos, Mario Sérgio e Marco Teles. A variante Nestle 1904 permanece separada.

O leitor carrega arquivos F4 originais sob demanda, fixados por commit. A edição integral ainda não foi importada para o aplicativo: o estado continua `not-imported`. A auditoria estrutural verificou 66 arquivos, 1.189 capítulos e 31.101 marcadores brutos. Uma comparação independente confirmou coincidência dos limites finais em 1.189/1.189 capítulos. Isso não detecta lacunas internas nem certifica a redação integral. Marcos 5:19 permanece como ocorrência especial documentada na fonte original; a separação exibida pelo leitor é uma regra local testada e não altera a fonte.

## Capa

A apresentação principal usa somente a parte frontal da capa original aprovada. O arquivo destinado ao site é `assets/capa-frente-tempo-de-deus.webp`. O painel frontal foi extraído da imagem integral de 1536 × 1024 px, sem redesenho, em proporção 722 × 1024 px e convertido para WebP. A arte está preparada e conferida; a inclusão binária na branch ainda está pendente, portanto o fallback identificado permanece ativo até a confirmação do arquivo no repositório e no preview.

## Desenvolvimento e segurança

- Branch de trabalho: `feat/site-app-foundation`.
- PR #1 permanece aberta em rascunho; não foi mesclada.
- A branch `main` permanece preservada; nenhuma publicação de produção foi autorizada.
- O projeto Cloudflare Pages **tempo-de-deus-preview** está configurado para previews da branch `feat/site-app-foundation`; os deploys de produção estão desativados.
- Cada preview recebe uma URL versionada. Para evitar registrar um endereço desatualizado, consulte o deploy mais recente na área Deployments do projeto Cloudflare Pages.
- O Service Worker usa o cache `tempo-de-deus-shell-v13`; teste offline em dispositivo real ainda pendente.
- A interface de instalação foi corrigida para não afirmar que o HTTPS depende de uma publicação oficial: o preview já usa HTTPS, mas a oferta de instalação depende dos critérios do navegador.
- A URL de preview serve para avaliação técnica, não constitui publicação oficial de produção.

## Validação

- O workflow `.github/workflows/validate.yml` executa em pushes e na PR #1 a verificação de sintaxe, testes, proveniência do catálogo, auditoria F4, comparação independente e pré-validação estática. Consulte o run associado ao commit em análise para o resultado mais recente.
- `npm test` — testes automatizados.
- `npm run validate:bible` — proveniência e estado do catálogo.
- `npm run audit:bible-f4-source` — auditoria da fonte F4 fixada.
- `npm run compare:bible-f4-independent` — comparação independente dos limites finais.
- `npm run validate:deployment` — pré-validação dos arquivos estáticos e PWA.

A aprovação automatizada não substitui revisão editorial, teste em aparelho real, validação integral do corpus ou aprovação explícita de publicação.

## Documentação de continuidade

- `docs/CONTINUIDADE-E-PLANO-DE-APERFEICOAMENTO-2027-01-01.md` — histórico e plano cumulativo.
- `docs/AS-SETE-IMAGENS-REFERENCIAS-BIBLICAS-E-VISUAIS.md` — sete referências e diretrizes da Bússola Cósmica da Redenção.
