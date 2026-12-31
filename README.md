# O Tempo de Deus e o Tempo dos Homens

**Um momento finito e um momento infinito**

Plataforma digital **O Tempo de Deus e o Tempo dos Homens**, com site e aplicativo próprios. A obra literária homônima é apenas uma amostra editorial catalogada em **GENIALIDADE PRODUÇÕES → ARTES**.

- **Autor:** Adriano Gomes da Silva
- **Ano da edição de desenvolvimento:** 2026
- **Créditos bíblicos:** Bíblia Livre (BLIVRE), Diego Santos, Mario Sérgio e Marco Teles, fevereiro de 2018, CC BY 3.0 Brasil. A atribuição integral consta em `bible/README.md` e na seção Bíblia do site.
- **Frase conceitual:** Deus revelando o oculto e o escondido

## Identidade e escopo da plataforma

- **Nome do site:** O Tempo de Deus e o Tempo dos Homens.
- **Nome do aplicativo:** O Tempo de Deus e o Tempo dos Homens.
- **GENIALIDADE PRODUÇÕES:** organização à qual a obra literária de demonstração está vinculada.
- **ARTES:** contém somente a amostra editorial — o livro homônimo — catalogada em GENIALIDADE PRODUÇÕES → ARTES.

O site e o aplicativo são a plataforma digital mais ampla. Seu escopo inclui Bíblia e biblioteca de traduções, livros e publicações, estudos e conteúdos, Artes e outras áreas e funcionalidades. O livro é uma amostra de conteúdo, não o limite nem o nome institucional da plataforma.

## Identidade visual

A capa de referência aprovada pelo autor é a imagem fornecida em 31 de dezembro de 2026. A direção visual deve preservar o universo cósmico, a luz dourada, o azul profundo, a sequência visual de criação até a paisagem terrestre e a marca editorial GENIALIDADE PRODUÇÕES.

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
- **Validação mais recente verificada:** GitHub Actions #258, para o HEAD `65fc03d48a7b61045b3a22245b97bbe0d41e81cc`, concluiu com `success` em 31/12/2026. As sete etapas do job `validate` foram concluídas: sintaxe JavaScript, testes do projeto, proveniência do catálogo bíblico e pré-validação de hospedagem. Essa aprovação não comprova a importação do corpus bíblico, testes em dispositivos físicos ou publicação Cloudflare.
- Módulo inicial da biblioteca bíblica BLIVRE cadastrado com créditos, licença e origens separadas para Textus Receptus (`porbr2018`) e Nestle 1904 (`textos/f4/n4`, versão 2025.1.0); o corpus bíblico integral ainda não foi importado.
- Navegador estrutural de 66 livros e 1.189 capítulos, sem conteúdo de versículos, com localização de referências como `João 3:16` e `Salmos 23`. A existência da referência na estrutura não certifica que o versículo exista naquela edição nem exibe seu texto.
- Área pessoal permite favoritos, destaques, anotações e histórico por edição, armazenados localmente no navegador; alterações feitas em outra aba do mesmo navegador são recarregadas automaticamente. Foi acrescentado backup JSON por edição: exportação dos dados pessoais e importação validada, limitada a 1 MB e 5.000 registros, com confirmação explícita e combinação dos registros (o backup importado substitui apenas a mesma referência). A importação rejeita edição divergente, formato inválido e referências fora da estrutura; falhas de gravação restauram o estado anterior. O arquivo de backup fica sob controle do usuário e pode conter anotações pessoais. Isso não habilita sincronização entre dispositivos. Pesquisa por palavras e sincronização entre dispositivos permanecem desativadas até existir corpus licenciado e infraestrutura de sincronização validada.
- O catálogo, a estrutura de referências e os arquivos básicos da interface entram no cache do PWA; isso não significa que o texto bíblico esteja disponível offline. Foi acrescentado o validador estrutural pré-importação `scripts/validate-bible-corpus.cjs`: exige manifesto e arquivo original com SHA-256, verifica a separação de edição/licença, a concordância entre catálogo e registro de traduções, incluindo versão exata da fonte e atribuição integral, os 66 códigos de livros, 1.189 capítulos e marcadores de versículos. Ele não importa nem publica texto e ainda precisa ser executado sobre um pacote oficial real.
- Capa oficial ainda aguarda inclusão do arquivo original aprovado.
- Conexão de origem GitHub registrada no Cloudflare Workers Builds (UUID `54237a03-cf36-4b6c-93d0-b3d6d9c52a01`). A criação do Worker/preview aguarda permissão para administrar tokens de API; nenhum Worker foi criado e nenhum deploy foi iniciado.
- Pré-validação de hospedagem disponível por `npm run validate:deployment`, integrada ao GitHub Actions. O comando verifica arquivos essenciais, dependências locais, manifesto PWA, cache do Service Worker e estado do catálogo bíblico.

O desenvolvimento continua em branch própria, mantendo publicação em produção desativada até revisão, testes e autorização. O plano de hospedagem está documentado em `CLOUDFLARE-PAGES-PLAN.md` (direção atual: Workers Static Assets).


## Biblioteca bíblica: recursos implementados e limites

O módulo `bible/books-pt-BR.json` contém somente a estrutura de referência protestante de 66 livros e capítulos. `bible/reference-parser.js` resolve nomes e abreviações de livros em português sem produzir texto bíblico. `bible/workspace.js` usa esse parser para selecionar livro/capítulo, localizar referências digitadas, salvar favoritos, destaques, anotações e histórico no armazenamento local do navegador. Os registros são separados por ID de edição para evitar mistura de bases textuais.

A pesquisa por palavras permanece desativada enquanto não houver corpus importado e validado. A navegação por referência não gera versículos nem confirma a existência de uma passagem específica na edição selecionada. Os dados pessoais ainda não são sincronizados entre dispositivos; não há backend de conta ou sincronização habilitado. O Service Worker (cache `tempo-de-deus-shell-v9`) armazena a estrutura de referências, o parser e os recursos da aplicação, nunca um texto bíblico não validado.
