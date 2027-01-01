# Auditoria estrutural da fonte F4 — 2027-01-01

## Escopo e método
- Edição: BLIVRE Textus Receptus, formato F4.
- Repositório-fonte: https://github.com/blivre/BibliaLivre
- Commit fixado: `a315a15e9f4d01883b62206fe441d57762f126b3`.
- Diretório: `textos/f4/tr/`.
- Os 66 arquivos foram baixados em execução temporária do GitHub Actions e analisados sem adicionar o texto bíblico ao repositório deste site.
- A análise conferiu sequência dos livros e capítulos, marcadores de versículos, ordem numérica e limites observados por capítulo.

## Resultado observado
- Arquivos/livros analisados: **66**.
- Capítulos analisados: **1.189**.
- Marcadores de versículos encontrados: **31.101**.
- SHA-256 do corpus concatenado com separadores e nomes de arquivo: `9011b807fcac75f169497aeb37c36663dd36633b769450e34920b96aa5588b3f`.
- Capítulos com lacuna numérica: **1**.

## Ocorrência que exige conferência
- Livro: Marcos (livro 41).
- Capítulo: 5.
- Marcadores encontrados: 1–18 e 20–43.
- Marcador ausente na fonte F4 fixada: **Marcos 5:19**.

A auditoria registra a ausência do marcador 19 no arquivo original. Não cria nem presume o texto do versículo, não desloca os marcadores seguintes e não declara a fonte completa sem ressalva. Uma conferência pontual em fontes independentes confirma que Marcos 5:19 existe na numeração bíblica corrente: Bíblia Online apresenta o versículo nas edições ACF e ARA, e eBible.org também o apresenta em uma edição portuguesa. Isso confirma a divergência de numeração no arquivo F4, mas não valida os limites dos outros 1.188 capítulos nem autoriza inserir texto no corpus. O achado fica aberto para revisão da fonte e comparação integral.

## Limites desta auditoria
- É uma auditoria estrutural dos marcadores da fonte, não uma revisão teológica, textual ou de tradução.
- Os 31.101 marcadores representam o que foi encontrado na distribuição F4 fixada; não são tratados como um total canônico universal.
- A comparação independente dos limites finais dos 1.189 capítulos foi concluída: 1.189 coincidem com a referência KJV fixada. Essa comparação não detecta lacunas internas; Marcos 5:19 continua registrado como ausência na fonte F4. Consulte `docs/F4-INDEPENDENT-COMPARISON-2027-01-01.md`.
- A importação integral da edição para o aplicativo continua pendente e separada desta auditoria.
- A fonte original e sua licença/atribuição permanecem identificadas no manifesto do projeto.

## Execuções
- GitHub Actions #510 e #511 concluíram com sucesso.
- A aprovação confirma a execução automatizada do auditor sobre os 66 arquivos e 1.189 capítulos, incluindo o registro da lacuna acima. Não equivale a aprovação editorial nem a publicação do site.
