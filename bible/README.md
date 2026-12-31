# Biblioteca bíblica do aplicativo

## Objetivo
Adicionar leitura bíblica ao aplicativo sem assinatura ou taxa de acesso para traduções cuja licença permita redistribuição. A biblioteca será multilíngue e manterá cada tradução como uma edição independente.

## Primeira tradução definida: Bíblia Livre (BLIVRE)
- Idioma: português do Brasil (pt-BR).
- Projeto original: https://github.com/blivre/BibliaLivre
- Fonte de distribuição e arquivos: https://ebible.org/porbr2018/
- Autores/créditos: Diego Santos, Mario Sérgio e Marco Teles.
- Licença indicada pelo projeto: Creative Commons Atribuição (CC BY); o repositório oficial contém a licença aplicável à cópia distribuída.
- Crédito sugerido pelo projeto: “Bíblia Livre (BLIVRE), Copyright © Diego Santos, Mario Sérgio e Marco Teles, http://sites.google.com/site/biblialivre/ — fevereiro de 2018. Licença Creative Commons Atribuição. Reprodução permitida desde que devidamente mencionados fonte e autores.”
- Se o texto for alterado, a alteração deverá ser identificada claramente e não poderá sugerir endosso dos autores originais.

## Estado real
A tradução foi escolhida e a seção informativa foi adicionada ao site. O texto integral ainda NÃO foi importado para o repositório nem validado. Portanto, esta etapa não oferece ainda leitura dos versículos.

## Arquitetura planejada
Cada tradução deverá possuir metadados próprios: identificador estável; nome da tradução e edição; idioma e variante regional; autores/tradutores e detentor de direitos, quando aplicável; licença, URL da licença e atribuição obrigatória; fonte oficial e data/versão do arquivo importado; formato e hash do arquivo original; informação sobre modificações de formatação ou conteúdo.

O leitor deverá permitir selecionar idioma e tradução, navegar por Antigo e Novo Testamento, livro, capítulo e versículo, pesquisar texto e guardar favoritos/anotações localmente. Traduções nunca serão mescladas ou alteradas silenciosamente.

## Idiomas futuros
Português será a primeira língua. Outras línguas (por exemplo inglês e espanhol) e outras traduções serão adicionadas somente após análise individual da licença e da proveniência do texto. Gratuito para o usuário não significa automaticamente livre de direitos autorais.

## Critérios de aceitação antes de declarar concluído
1. Importar a distribuição oficial da BLIVRE e registrar versão/data/hash.
2. Confirmar a licença da distribuição exata importada e incluir a atribuição exigida.
3. Validar estrutura dos 66 livros, capítulos e versículos e conferir contagens com a fonte.
4. Testar navegação, pesquisa, caracteres, acentuação e funcionamento offline.
5. Não alterar o texto bíblico; qualquer normalização técnica deve ser documentada.
6. Executar testes automatizados e revisão manual.
7. Manter produção e a branch principal preservadas até aprovação específica.
