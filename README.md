# O Tempo de Deus e o Tempo dos Homens

**Um momento finito e um momento infinito**

Projeto editorial e digital independente de **Adriano Gomes da Silva**. Este repositório contém o site responsivo, a base do aplicativo instalável (PWA), o leitor bíblico e ferramentas de estudo relacionadas à obra.

## Identidade e separação

- **Nome do projeto:** O Tempo de Deus e o Tempo dos Homens.
- **Autor:** Adriano Gomes da Silva.
- **Natureza:** obra literária com site e aplicativo próprios.
- **Prioridade de conteúdo:** Bíblia, leitura, estudos e investigação dos conceitos da obra.
- Este projeto é independente da GENIALIDADE PRODUÇÕES. Não compartilhar marca, identidade visual, repositórios ou infraestrutura entre os dois projetos.

## O que está implementado

- Site responsivo com apresentação da obra e do autor.
- Base PWA e instruções de instalação; publicação HTTPS ainda pendente.
- Leitor bíblico conectado à fonte BLIVRE Textus Receptus, com navegação por livros e capítulos, pesquisa de referências e palavras, favoritos, destaques, anotações e histórico local.
- Caderno de investigação para perguntas, fontes e definições.
- Catálogo de traduções com licença e proveniência identificadas.

## Bíblia: proveniência e limites

A primeira edição conectada é a Bíblia Livre (BLIVRE), Textus Receptus, sob CC BY 3.0 Brasil, com atribuição aos autores Diego Santos, Mario Sérgio e Marco Teles. A variante Nestle 1904 permanece separada.

O leitor carrega arquivos F4 originais sob demanda, fixados por commit. A edição integral ainda não foi importada e validada localmente: o estado continua not-imported. A inspeção estrutural preliminar identificou 66 arquivos, 1.189 capítulos e 31.101 marcadores de versículos; isso não substitui hashes do pacote arquivado, validação independente de sequência/conteúdo nem revisão editorial.

## Capa

A apresentação principal usa somente a parte frontal da capa original aprovada. O caminho esperado é assets/capa-frente-tempo-de-deus.jpg. O arquivo de imagem ainda precisa ser incluído no repositório; até lá, o site mostra um fallback identificado e não simula que a imagem está publicada.

## Desenvolvimento e segurança

- Branch de trabalho: feat/site-app-foundation.
- main permanece preservada; PR #1 fica em rascunho, sem merge.
- Service Worker usa cache tempo-de-deus-shell-v12; teste offline em dispositivo real ainda pendente.
- Nenhuma publicação de produção foi iniciada.
- Cloudflare não tem projeto dedicado confirmado nem token Workers Builds disponível; preview e deploy permanecem pendentes.

## Validação

npm test — testes automatizados.

npm run validate:bible — proveniência e estado do catálogo.

npm run validate:deployment — pré-validação dos arquivos estáticos e PWA.

A aprovação automatizada não substitui revisão editorial, teste em aparelho real, validação integral do corpus ou aprovação explícita de publicação.