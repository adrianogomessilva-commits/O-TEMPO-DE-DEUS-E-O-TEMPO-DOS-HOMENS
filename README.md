# O Tempo de Deus e o Tempo dos Homens

**Uma site e aplicativo da obra de Bíblia, conhecimento, livros, estudos e artes**

**O Tempo de Deus e o Tempo dos Homens** é a plataforma digital, com site e aplicativo integrados. A obra literária **O Tempo de Deus e o Tempo dos Homens** é uma amostra de conteúdo catalogada em **O Tempo de Deus e o Tempo dos Homens → ARTES**.

- **Autor:** Adriano Gomes da Silva
- **Ano da edição de desenvolvimento:** 2026
- **Créditos bíblicos:** Bíblia Livre (BLIVRE), Diego Santos, Mario Sérgio e Marco Teles, fevereiro de 2018, CC BY 3.0 Brasil. A atribuição integral consta em `bible/README.md` e na seção Bíblia do site.
- **Frase conceitual:** Deus revelando o oculto e o escondido

## Identidade e escopo da plataforma

- **Nome do projeto:** O Tempo de Deus e o Tempo dos Homens.
- **Site e aplicativo:** interfaces integradas da mesma plataforma, não produtos editoriais independentes.
- **Bíblia e biblioteca:** núcleo prioritário de leitura, traduções, pesquisa e organização pessoal.
- **Livros e estudos:** áreas integradas de publicações, aprendizagem, pesquisa e conteúdos.
- **ARTES:** área que reúne criações e obras artísticas, incluindo a amostra editorial **O Tempo de Deus e o Tempo dos Homens**.

O livro homônimo não é o nome da plataforma nem do site ou aplicativo. É uma obra de demonstração dentro de **O Tempo de Deus e o Tempo dos Homens → ARTES**. O desenvolvimento deve considerar a plataforma inteira, com as áreas integradas desde a arquitetura inicial.

## Identidade visual

A capa de referência aprovada pelo autor é a imagem fornecida em 31 de dezembro de 2026. A direção visual deve preservar o universo cósmico, a luz dourada, o azul profundo, a sequência visual de criação até a paisagem terrestre e a marca editorial O Tempo de Deus e o Tempo dos Homens.

A imagem original deve ser incorporada como arquivo de mídia do projeto antes de qualquer publicação visual. Não redesenhar nem substituir a capa aprovada.

## Princípios editoriais e de pesquisa

O projeto distingue explicitamente:
- **Dimensão teológica:** interpretação fundamentada nas Escrituras.
- **Dimensão filosófica:** reflexão sobre a experiência humana do passado, presente e futuro.
- **Dimensão matemática/física:** notações e hipóteses conceituais devem ser identificadas como propostas em desenvolvimento, não como resultados científicos demonstrados.

A notação simbólica histórica **P = 0, A = 0, F = 0** e a frase **“Tudo é zero, mas tudo zero não é igual a zero”** devem ser preservadas como elementos da construção autoral, acompanhadas de definições claras e sem atribuir-lhes validade científica não demonstrada.

## Preservação

- Não apagar nem reescrever ideias autorais já estabelecidas sem revisão.
- Distinguir conteúdo original, interpretação, hipótese e informação externa.
- Não declarar validação científica sem método, evidências e revisão adequados.
- Não publicar em produção antes de revisão editorial, testes e autorização específica.

## Estado do desenvolvimento — 31/12/2026

- Site responsivo e base PWA da plataforma em desenvolvimento na branch `feat/site-app-foundation`.
- PR #1 permanece aberto como rascunho; a branch `main` não foi alterada.
- Validações anteriores do catálogo e do cache offline concluídas com sucesso, incluindo os commits `95d553bdf3c6793ff8d01e4bdca1f3c10cc6e64b` e `0b1233196d4f2a439d194c34a042255f7f5b0792`.
- O módulo de referências bíblicas foi separado em `bible/reference-parser.js`, com nomes canônicos, abreviações portuguesas e referências compactas (por exemplo, `Jo 3:16`, `1Jo 3:16`, `Sl 23`); testes específicos foram adicionados. A execução GitHub Actions #222 aprovou uma revisão anterior.
- **Validação anterior registrada:** GitHub Actions #258, para o HEAD `65fc03d48a7b61045b3a22245b97bbe0d41e81cc`, concluiu com `success` em 31/12/2026. As sete etapas do job `validate` foram concluídas: sintaxe JavaScript, testes do projeto, proveniência do catálogo bíblico e pré-validação de hospedagem. Essa aprovação não comprova a importação do corpus bíblico, testes em dispositivos físicos ou publicação Cloudflare.
- Biblioteca BLIVRE registrada com créditos, licença e variantes separadas: Textus Receptus (TR) e Nestle 1904 (N4). O leitor agora usa os 66 arquivos-fonte F4 TR do repositório oficial BLIVRE, fixados no commit `a315a15e9f4d01883b62206fe441d57762f126b3`; a validação estrutural integral e a conferência editorial ainda estão pendentes.
- Leitor de texto real BLIVRE TR em formato F4, com navegação por livro/capítulo/versículo e notas de rodapé. O catálogo de 66 livros e 1.189 capítulos continua sendo a estrutura de navegação; o parser lê os marcadores de versículo dos arquivos originais.
- Área pessoal permite favoritos, destaques, anotações e histórico por edição, armazenados localmente no navegador; alterações feitas em outra aba do mesmo navegador são recarregadas automaticamente. Foi acrescentado backup JSON por edição: exportação dos dados pessoais e importação validada, limitada a 1 MB e 5.000 registros, com confirmação explícita e combinação dos registros (o backup importado substitui apenas a mesma referência). A importação rejeita edição divergente, formato inválido e referências fora da estrutura; falhas de gravação restauram o estado anterior. O arquivo de backup fica sob controle do usuário e pode conter anotações pessoais. A pesquisa textual está ativa para a edição BLIVRE TR e percorre os 66 arquivos-fonte. A sincronização entre dispositivos permanece desativada até existir backend, autenticação e modelo de segurança revisados.
- O shell PWA e os módulos do leitor entram no cache. O botão de leitura offline busca os 66 arquivos F4 e o Service Worker armazena somente a origem BLIVRE TR fixada por commit; o funcionamento offline real ainda precisa de teste em dispositivo. Foi acrescentado o validador estrutural pré-importação `scripts/validate-bible-corpus.cjs`: exige manifesto e arquivo original com SHA-256, verifica a separação de edição/licença, a concordância entre catálogo e registro de traduções, incluindo versão exata da fonte e atribuição integral, os 66 códigos de livros, 1.189 capítulos e marcadores de versículos. Ele não importa nem publica texto e ainda precisa ser executado sobre um pacote oficial real.
- Capa oficial ainda aguarda inclusão do arquivo original aprovado.
- Conexão de origem GitHub registrada no Cloudflare Workers Builds (UUID `54237a03-cf36-4b6c-93d0-b3d6d9c52a01`). A criação do Worker/preview aguarda permissão para administrar tokens de API; nenhum Worker foi criado e nenhum deploy foi iniciado.
- Pré-validação de hospedagem disponível por `npm run validate:deployment`, integrada ao GitHub Actions. O comando verifica arquivos essenciais, dependências locais, manifesto PWA, cache do Service Worker e estado do catálogo bíblico.

O desenvolvimento continua em branch própria, mantendo publicação em produção desativada até revisão, testes e autorização. O plano de hospedagem está documentado em `CLOUDFLARE-PAGES-PLAN.md` (direção atual: Workers Static Assets).


## Biblioteca bíblica: recursos implementados e limites

- `bible/f4-reader.js` interpreta marcadores F4 originais, separa notas de rodapé e preserva o texto marcado como adição.
- `bible/reader-ui.js` liga o leitor à seleção de livro/capítulo/referência, pesquisa textual nos 66 livros e aos controles de leitura offline.
- `bible/source-manifest.json` fixa a origem no commit `a315a15e9f4d01883b62206fe441d57762f126b3` e mapeia os 66 arquivos da variante TR.
- A origem é `textos/f4/tr/*.txt` do repositório oficial BLIVRE. O leitor não converte esses arquivos para USFM; o validador USFM existente continua reservado ao pacote oficial USFM do eBible.org.
- A pesquisa textual percorre a edição BLIVRE TR e devolve referências clicáveis. Favoritos, destaques, anotações e histórico continuam separados por edição e armazenados localmente; backup JSON permanece disponível.
- O botão “Baixar Bíblia para leitura offline” percorre os 66 arquivos. O Service Worker (`tempo-de-deus-shell-v11`) permite cache somente para a URL raw do repositório BLIVRE no commit fixado. A disponibilidade offline depende de concluir o download e ainda precisa ser confirmada em navegador/dispositivo real.
- A edição N4 continua separada e não está ligada ao leitor. Não há conversão silenciosa entre F4 e USFM nem mistura entre Textus Receptus e Nestle 1904.
- **Limites ainda abertos:** validar estruturalmente os 66 arquivos F4 reais, comparar capítulos/versículos com índices oficiais, conferir amostras editoriais, registrar hashes SHA-256 de um pacote original arquivado, testar acessibilidade e funcionamento offline real. Os testes F4 atuais usam fixtures e não substituem a validação do corpus completo.
- A sincronização entre dispositivos continua desativada; notas, favoritos, destaques e histórico ficam no dispositivo e navegador.
- A execução GitHub Actions #296 aprovou sintaxe, testes, proveniência do catálogo e pré-validação de hospedagem para o commit `9efc24877f63234f0809a79531e64866607d047b`. Essa aprovação automatizada não substitui validação integral do corpus nem teste físico/offline.



## Atualização técnica — 01/01/2027

- O parser F4 agora associa corretamente os cabeçalhos `\\psalm-title` ao Salmo seguinte. A interface apresenta esses cabeçalhos antes dos versículos; testes de regressão cobrem a associação e a apresentação.
- A inspeção complementar da fonte fixa BLIVRE TR encontrou os 66 arquivos, códigos internos esperados, 1.189 capítulos e 31.101 marcadores de versículos. Essa inspeção não substitui a importação, arquivamento do pacote original com SHA-256, validação independente de sequência/conteúdo ou revisão editorial; o estado permanece `not-imported`.
- O cache PWA foi atualizado para `tempo-de-deus-shell-v11`, e o leitor offline foi alinhado à mesma versão. Na ativação, o Service Worker remove caches antigos que começam com `tempo-de-deus-`, preservando o armazenamento local separado do aplicativo.
- Um teste de regressão garante que o leitor offline abra exatamente o cache declarado pelo Service Worker.
- GitHub Actions #53177490964 e #53177495596 concluíram com sucesso para o commit `0779a6c4ba16efd91cbcecc70f32bac2f8515951`, incluindo o teste que compara a versão do cache do leitor com a do Service Worker.
- `main` continua preservada; PR #1 permanece aberto como rascunho; nenhuma publicação foi iniciada.

## Auditoria Cloudflare — 01/01/2027

- A lista de tokens de Workers Builds retornou zero tokens de build disponíveis.
- A lista Pages retornou seis projetos existentes, todos vinculados a outros repositórios/aplicativos; nenhum é dedicado a esta plataforma.
- A conexão de repositório GitHub para o projeto continua registrada no plano, mas, sem token de build disponível, nenhum Worker/preview foi criado nem qualquer publicação iniciada.
- Não reutilizar `genialidade-system`, `genialidade-prata` ou outro projeto existente. A plataforma requer ambiente próprio e configuração validada.
- Próximo requisito operacional: disponibilizar um token de build autorizado por Workers CI Write; depois revisar a configuração de preview isolada antes de qualquer publicação.