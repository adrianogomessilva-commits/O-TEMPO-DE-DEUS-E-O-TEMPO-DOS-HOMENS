# Plano integrado de desenvolvimento — O Tempo de Deus e o Tempo dos Homens

## Identidade e organização

- **Nome da plataforma:** O Tempo de Deus e o Tempo dos Homens.
- **Site e aplicativo:** interfaces integradas da mesma plataforma.
- **Obra de demonstração em ARTES:** O Tempo de Deus e o Tempo dos Homens.
- **Autor da obra literária:** Adriano Gomes da Silva.
- **Ano de desenvolvimento:** 2026.
- **Subtítulo da obra:** Um momento finito e um momento infinito.
- **Frase conceitual:** Deus revelando o oculto e o escondido.
- **O Tempo de Deus e o Tempo dos Homens → ARTES:** área que cataloga o livro homônimo como uma amostra editorial/demonstração.
- **Distinção obrigatória:** O Tempo de Deus e o Tempo dos Homens é a site e aplicativo da obra; o livro não é o nome da plataforma, do site ou do aplicativo.

## Visão da plataforma

O Tempo de Deus e o Tempo dos Homens é uma plataforma digital integrada, acessível por site e aplicativo. Bíblia e biblioteca são o núcleo prioritário, sem isolar livros, estudos, conhecimento e Artes em projetos independentes. O livro homônimo é apenas um obra literária principal do projeto; não dá nome nem limita o escopo da plataforma.

Áreas previstas:
1. **Bíblia e biblioteca de traduções:** leitura gratuita, com idioma, edição, fonte, versão, licença, atribuição e integridade próprios para cada tradução.
2. **Livros e publicações:** catálogo, organização editorial e leitura das obras autorizadas.
3. **Estudos e conteúdos:** estudos bíblicos contextualizados, materiais de aprendizagem, pesquisas e cadernos.
4. **Artes:** catálogo de obras e conteúdos artísticos, incluindo a amostra editorial homônima.
5. **Conhecimento e pesquisa:** conceitos teológicos, filosóficos, matemáticos e físicos, mantendo as categorias claramente separadas.

## Bíblia e multilíngue

- Primeira tradução cadastrada: Bíblia Livre (BLIVRE), português brasileiro, edição Textus Receptus.
- A variante Nestle 1904 permanece identificada separadamente; sua origem está fixada no repositório BLIVRE, diretório `textos/f4/n4`, commit `a315a15e9f4d01883b62206fe441d57762f126b3` (versão 2025.1.0). A distribuição `porbr2018` do eBible.org é a origem registrada para Textus Receptus. Nunca misturar textos ou metadados de edições distintas.
- O catálogo atual registra proveniência e licença, mas **não significa que o corpus integral esteja importado**.
- Antes de ativar a leitura: obter o pacote oficial, preservar o original, confirmar a licença da cópia exata, registrar SHA-256 e versão, validar os 66 livros e conferir capítulos, versículos, codificação e navegação.
- Inglês, espanhol e outros idiomas serão adicionados como traduções independentes, após verificação de fonte e direitos.
- Não exibir versículos de demonstração como se fossem texto bíblico real, nem marcar uma tradução como disponível antes da validação.

## Aplicativo, site e acessibilidade

- Base atual: site responsivo e PWA, com manifesto e Service Worker.
- Evoluir para navegação consistente entre Bíblia, livros, estudos, Artes e demais áreas.
- Prever pesquisa por livro, capítulo, versículo e conteúdo, respeitando a edição selecionada.
- Implementar favoritos, notas e progresso de leitura sem misturar dados de traduções.
- Projetar instalação simples em Android, iOS e computadores, sem exigir APK de origem desconhecida.
- Testar teclado, leitores de tela, telas pequenas, contraste, funcionamento offline e persistência.
- Dados locais devem ser identificados como locais; sincronização entre dispositivos só será anunciada depois de existir e ser testada.

## Integridade editorial e intelectual

- Preservar a autoria e a formulação original dos textos.
- Identificar citações bíblicas e fontes externas com atribuição.
- Não transformar reflexão teológica em afirmação científica.
- Não apresentar P=0, A=0, F=0 como equação física validada.
- Separar claramente hipótese, interpretação, evidência, resultado e questão em aberto.
- Exigir revisão humana antes de publicar capítulos, estudos ou conclusões.

## Estado verificado em 31/12/2026

- Fundação visual responsiva, manifesto PWA, Service Worker, caderno local, catálogo de traduções e ambiente pessoal bíblico permanecem na branch `feat/site-app-foundation`.
- PR #1 continua aberta como rascunho. `main` permanece no SHA `a88877ae8ac4f8628b5182820dab0b0db66df45e`; a branch de desenvolvimento está 198 commits à frente e nenhum atrás.
- O leitor BLIVRE Textus Receptus está conectado aos arquivos-fonte F4 oficiais fixados por commit. A navegação de referências, leitura de capítulos e pesquisa textual carregam o conteúdo sob demanda. A interface informa que essa conexão não equivale a uma importação local integral validada.
- O botão de preparação offline exige Service Worker ativo e verifica se os 66 arquivos aparecem no cache antes de declarar sucesso. O teste automatizado cobre essa condição; a validação offline em aparelho real continua pendente.
- A execução GitHub Actions #309 passou: sintaxe, 45 testes, proveniência do catálogo e pré-validação de hospedagem aprovados. Isso não substitui a conferência editorial integral dos textos bíblicos.
- A variante Nestle 1904 permanece separada; não foi convertida nem misturada com Textus Receptus.
- O corpus integral não foi importado como pacote local; contagens canônicas por capítulo e revisão editorial independente ainda precisam ser concluídas.
- A capa original enviada e aprovada pelo usuário continua protegida contra substituição. Os arquivos de capa encontrados na biblioteca não foram presumidos como a versão aprovada; nenhum deles foi copiado para o repositório.
- A auditoria Cloudflare identificou seis projetos Pages existentes, sem projeto dedicado a esta plataforma. Nenhum projeto novo, token, Worker ou publicação foi criado.

## Próximas entregas

1. Incorporar e conferir a capa original aprovada, sem substituí-la por uma imagem provisória.
2. Obter e validar o pacote oficial BLIVRE, registrando arquivo original, licença, versão, SHA-256 e integridade canônica.
3. Implementar o leitor bíblico real e a navegação livro → capítulo → versículo, ativando somente corpus validado.
4. Implementar pesquisa, favoritos, notas e progresso com isolamento por tradução.
5. Ampliar os módulos integrados de livros, estudos, conteúdos e Artes.
6. Executar testes de acessibilidade, responsividade, instalação PWA, persistência e offline em dispositivos.
7. Preparar Cloudflare Pages apenas para pré-visualização, após revisão do conteúdo e conferência da configuração.
8. Manter produção bloqueada até revisão e autorização explícita.

Nenhuma etapa concluída será declarada sem evidência verificável. Nenhuma publicação em produção será feita por esta sequência de desenvolvimento.
