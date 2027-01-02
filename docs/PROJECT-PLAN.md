# Plano do projeto — O Tempo de Deus e o Tempo dos Homens

## 1. Identidade

- **Projeto:** O Tempo de Deus e o Tempo dos Homens.
- **Autor:** Adriano Gomes da Silva.
- **Subtítulo:** Um momento finito e um momento infinito.
- **Entrega digital:** site responsivo e aplicativo instalável (PWA) do próprio projeto.
- **Vínculo editorial:** a obra integra GENIALIDADE PRODUÇÕES → ARTES, com autoria de Adriano Gomes da Silva.
- **Separação técnica:** o site e o aplicativo têm repositório, hospedagem e ciclo de publicação próprios, sem reutilizar infraestrutura de outros produtos. Essa separação técnica não significa independência editorial ou institucional da GENIALIDADE PRODUÇÕES.

## 2. Objetivo

Apresentar a obra e oferecer um ambiente de leitura, estudo e investigação. A Bíblia é referência central para a dimensão teológica; as reflexões filosóficas e os conceitos matemáticos/físicos devem permanecer claramente identificados, sem apresentar hipóteses autorais como fatos científicos comprovados.

## 3. Prioridades funcionais

1. Preservar a obra e a capa original aprovada; usar somente a parte frontal da capa no site.
2. Concluir o leitor bíblico com proveniência, licença e identificação individual de cada tradução.
3. Implementar e validar navegação por livros/capítulos, pesquisa, favoritos, destaques, anotações e histórico.
4. Concluir armazenamento offline com testes em navegador e aparelho real.
5. Ampliar estudos e caderno de investigação, com fontes e definições rastreáveis.
6. Sincronização segura somente após o armazenamento local estar validado.
7. Desenvolver a sequência de sete imagens com fundamentação bíblica, limites interpretativos e identidade artística consistente.

## 4. Estado bíblico

A edição BLIVRE Textus Receptus está conectada aos arquivos F4 originais fixados por commit e carrega capítulos sob demanda. O corpus integral não foi importado nem validado localmente; importStatus permanece not-imported. A variante Nestle 1904 continua separada. A inspeção preliminar da fonte encontrou 66 arquivos, 1.189 capítulos e 31.101 marcadores de versículos, sem substituir a validação independente completa, hashes do pacote original e revisão editorial.

## 5. Preservação e publicação

- Trabalhar somente em feat/site-app-foundation até revisão.
- Manter main preservada e sem merge automático.
- PR #1 permanece aberta, em rascunho e sem merge.
- Cloudflare Pages **tempo-de-deus-preview** está conectado ao repositório e configurado para previews da branch feat/site-app-foundation.
- Deploys de produção do projeto tempo-de-deus-preview estão desativados. Não ativar produção sem autorização explícita.
- O preview é ambiente de avaliação e não deve ser descrito como site oficial publicado.

## 6. Critérios para preview

- Identidade, título, metadados e capa frontal verificados.
- Testes automatizados, proveniência bíblica e pré-validação de hospedagem aprovados.
- Preview isolado na branch de desenvolvimento, sem ligação automática com produção.
- Revisão visual, navegação e instalação PWA em dispositivo real.
- Teste offline concluído e limitações do corpus claramente exibidas.
- Verificar que o conteúdo e a documentação do preview correspondem ao commit anunciado.

## 7. Estado atual

- O site, a base PWA, o leitor conectado à fonte e as ferramentas pessoais de estudo existem na branch de desenvolvimento.
- A PR #1 continua em rascunho, sem merge.
- O projeto Cloudflare Pages `tempo-de-deus-preview` está conectado ao repositório e publica previews isolados da branch `feat/site-app-foundation`. A URL é específica de cada commit; consultar o deployment mais recente no painel/API do projeto, em vez de manter um endereço antigo neste plano.
- O projeto de preview tem os deploys de produção desativados.
- A capa frontal original aprovada foi isolada e convertida para WebP (722 × 1024 px), sem redesenho. O arquivo foi preparado e conferido; sua inclusão binária em `assets/capa-frente-tempo-de-deus.webp` ainda está pendente.
- O corpus bíblico integral não foi importado nem validado localmente.
- A revisão visual em dispositivos reais e o teste offline em aparelho real permanecem pendentes.
- A estrutura das sete referências visuais está documentada; a sétima, Bússola Cósmica da Redenção, foi aprovada conceitualmente, mas a arte final ainda não foi criada nem incorporada ao site.
