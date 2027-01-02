# Biblioteca bíblica do aplicativo

## Objetivo
Oferecer leitura bíblica gratuita, com traduções independentes e metadados verificáveis. A biblioteca não depende de assinatura nem de API paga. Cada edição terá idioma, variante, fonte, versão, licença, atribuição e hash próprios.

## Primeira família de tradução: Bíblia Livre (BLIVRE)
- Idioma: português brasileiro (pt-BR).
- Repositório oficial consultado: https://github.com/blivre/BibliaLivre
- Fonte de distribuição indicada pelo projeto: https://ebible.org/porbr2018/
- Autores/créditos indicados pelo projeto: Diego Santos, Mario Sérgio e Marco Teles.
- Licença informada no README oficial: Creative Commons Atribuição 3.0 Brasil (CC BY 3.0 BR).
- Texto de atribuição recomendado pelo projeto:

> Todas as Escrituras em português citadas são da Bíblia Livre (BLIVRE), Copyright © Diego Santos, Mario Sérgio, e Marco Teles, http://sites.google.com/site/biblialivre/ — fevereiro de 2018. Licença Creative Commons Atribuição 3.0 Brasil (http://creativecommons.org/licenses/by/3.0/br/). Reprodução permitida desde que devidamente mencionados fonte e autores.

O README do repositório oficial informa que a tradução é um trabalho em andamento e pede que a data correta da versão seja indicada. Antes de distribuir qualquer pacote, devemos fixar a versão exata e preservar a atribuição.

## Edições identificadas no repositório oficial
O repositório diferencia duas edições do Novo Testamento:
- `tr`: Novo Testamento com base no *Textus Receptus*.
- `n4`: Novo Testamento com base no *Nestle 1904* (texto crítico).

O Antigo Testamento é indicado como idêntico entre essas duas saídas. A biblioteca manterá essas edições separadas e identificadas; não as combinará. A decisão sobre qual edição aparecerá como padrão será tomada depois da importação e conferência dos pacotes oficiais.

## Estado real
A tradução BLIVRE foi escolhida e sua licença foi conferida no README do repositório oficial. A estrutura de catálogo foi preparada. **O texto integral ainda NÃO foi importado** e o leitor ainda não oferece leitura de versículos. Não declarar a Bíblia disponível até concluir importação, conferência de integridade e testes.

## Arquitetura do catálogo
Os arquivos `catalog.json` e `translations.json` devem compartilhar os mesmos identificadores estáveis; um teste automatizado compara os dois registros para impedir que o catálogo de interface e o registro técnico se desviem. Cada edição deve registrar: identificador estável; título e sigla; idioma e variante; autores/tradutores; base textual quando informada; licença e URL; atribuição obrigatória; URL de origem; identificador/versão exata do pacote; data de obtenção; formato; SHA-256 do arquivo original; quantidade de livros, capítulos e versículos conferida; modificações técnicas documentadas; estado de disponibilidade.

## Leitor planejado
O leitor deverá permitir selecionar idioma e tradução, navegar por Antigo e Novo Testamento, livro, capítulo e versículo, pesquisar texto e guardar favoritos/anotações localmente. A leitura offline será habilitada somente após o corpus estar importado e validado. A busca não deve misturar edições.

## Idiomas futuros
Português será a primeira língua. Inglês, espanhol e outros idiomas serão acrescentados somente após análise individual da licença e da proveniência de cada tradução. Gratuito para o usuário não significa automaticamente livre de direitos autorais.

## Critérios de aceitação
1. Importar pacote oficial e fixar versão/data/hash.
2. Confirmar a licença da distribuição exata importada e incluir a atribuição.
3. Validar 66 livros, capítulos e versículos contra a fonte oficial.
4. Conferir UTF-8, acentuação, caracteres especiais e referências.
5. Testar navegação, pesquisa e funcionamento offline.
6. Garantir que nenhuma edição seja misturada ou alterada silenciosamente.
7. Executar testes automatizados e revisão manual.
8. Preservar `main` e não publicar em produção sem aprovação específica.
