# Comparação independente dos limites F4 — 2027-01-01

## Escopo
Comparação automatizada do último marcador numérico observado em cada capítulo da distribuição BLIVRE Textus Receptus (F4) com a quantidade de versículos por capítulo de uma segunda base independente que segue a tradição de numeração inglesa KJV.

Esta comparação verifica os limites finais observados por capítulo. Não compara a redação dos versículos, não certifica a tradução e não substitui a conferência de todos os marcadores internos.

## Fontes fixadas
- Fonte principal: BLIVRE, `a315a15e9f4d01883b62206fe441d57762f126b3`, formato F4, diretório `textos/f4/tr/`.
- Referência independente: `bkuhl/bible-verse-counts-per-chapter`.
- Commit da referência: `996e993487e713431865e6433c42f6d84f6580de`.
- Arquivo: [bible.json](https://github.com/bkuhl/bible-verse-counts-per-chapter/blob/996e993487e713431865e6433c42f6d84f6580de/bible.json).
- SHA-256 do arquivo de referência baixado pelo GitHub Actions: `45a339bc908a5fd57c94f176c32042c3f4b9c44d5eac59637fa7255e8e6b5da2`.

## Resultado automatizado
- Livros comparados: **66**.
- Capítulos comparados: **1.189**.
- Limites finais coincidentes: **1.189**.
- Limites finais divergentes: **0**.

O resultado significa que o último marcador numérico observado em cada capítulo F4 coincide com a contagem de versículos da referência KJV fixada. Não significa que todos os versículos internos estejam presentes nem que as duas edições tenham texto ou versificação idênticos.

## Achado que permanece aberto
A auditoria estrutural F4 continua registrando a ausência do marcador **Marcos 5:19**: o arquivo apresenta marcadores 1–18 e 20–43. O limite final do capítulo continua sendo 43, portanto a comparação de limites finais não detecta essa lacuna interna. O marcador não foi criado, o texto não foi presumido e a fonte original não foi modificada.

## Reprodutibilidade
- Comando: `npm run compare:bible-f4-independent`.
- O script baixa a referência pelo commit imutável indicado, valida 66 livros e 1.189 capítulos, compara os limites finais e imprime as divergências.
- O GitHub Actions executa a comparação depois da auditoria estrutural F4.
- Execução #523: sucesso; etapa “Compare F4 chapter endpoints with independent KJV reference” concluída.
- Execução #524 (PR): sucesso.
- A execução também preservou a validação de sintaxe, testes, catálogo bíblico, auditoria F4 e pré-validação do site.

## Limitações e decisão
A referência KJV é uma fonte independente de contagens, mas usa tradição de numeração inglesa. O resultado é uma verificação cruzada de limites, não uma declaração de equivalência textual, editorial ou teológica. Diferenças internas continuam a ser avaliadas individualmente. Nenhuma lacuna será preenchida por inferência e nenhum texto será substituído automaticamente.

A edição F4 permanece conectada à fonte fixada; a importação integral do corpus para o aplicativo continua separada e pendente. A comparação não altera a licença, a atribuição nem a proveniência da fonte principal.
