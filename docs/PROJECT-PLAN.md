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
3. Implementar navegação por livros/capítulos, pesquisa, favoritos, destaques, anotações e histórico.
4. Concluir armazenamento offline com testes em navegador e aparelho real.
5. Ampliar estudos e caderno de investigação, com fontes e definições rastreáveis.
6. Preparar sincronização segura somente após o armazenamento local estar validado.

## 4. Estado bíblico

A edição BLIVRE Textus Receptus está conectada aos arquivos F4 originais fixados por commit e carrega capítulos sob demanda. O corpus integral não foi importado nem validado localmente; importStatus permanece not-imported. A variante Nestle 1904 continua separada. A inspeção preliminar da fonte encontrou 66 arquivos, 1.189 capítulos e 31.101 marcadores de versículos, sem substituir a validação independente completa, hashes do pacote original e revisão editorial.

## 5. Preservação e publicação

- Trabalhar somente em feat/site-app-foundation até revisão.
- Manter main protegida e sem merge automático.
- Manter PR #1 como rascunho.
- Não publicar em produção sem revisão e autorização explícita.
- Cloudflare: nenhum projeto dedicado, token de build, Worker ou preview foi confirmado nesta etapa. Não reutilizar recursos de outros projetos.

## 6. Critérios para preview

- Identidade, título, metadados e capa frontal verificados.
- Testes automatizados, proveniência bíblica e pré-validação de hospedagem aprovados.
- Preview isolado na branch de desenvolvimento, sem ligação automática com produção.
- Revisão visual, navegação e instalação PWA em dispositivo real.
- Teste offline concluído e limitações do corpus claramente exibidas.

## 7. Estado atual

A base do site, PWA, leitor conectado à fonte e ferramentas pessoais de estudo existem em desenvolvimento. A capa frontal está preparada localmente, mas ainda precisa ser enviada ao repositório. O corpus bíblico integral não foi importado. Não há URL pública nem publicação de produção.