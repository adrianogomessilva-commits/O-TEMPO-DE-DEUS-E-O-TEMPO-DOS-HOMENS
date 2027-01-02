# Importação e validação da BLIVRE

## Edição selecionada

A primeira edição cadastrada é **Bíblia Livre (BLIVRE), português do Brasil, edição Textus Receptus**. O catálogo mantém a edição Nestle 1904 como variante distinta; ela não deve ser misturada com esta edição.

## Fonte autorizada

- Projeto: https://github.com/blivre/BibliaLivre
- Página de distribuição e formatos: https://ebible.org/details.php?id=porbr2018
- Página de direitos autorais da distribuição: https://ebible.org/porbr2018/copyright.htm
- Formato de integração preferido: USFM, com preferência pelo pacote simplificado USFM-S se ele preservar a estrutura de capítulos e versículos necessária ao leitor.
- Edição Textus Receptus (`tr`): distribuição `porbr2018` no eBible.org.
- Edição Nestle 1904 (`n4`): arquivos-fonte oficiais em `textos/f4/n4` no commit `a315a15e9f4d01883b62206fe441d57762f126b3` (versão do repositório 2025.1.0). Esta origem é distinta da distribuição `porbr2018`; não atribuir a ela o pacote TR.

A página de distribuição identifica os autores, a edição Textus Receptus e a atualização de fonte em 28/11/2026. O repositório oficial identifica separadamente os diretórios `tr` e `n4` e publica a licença CC BY 3.0 Brasil em `LICENCA.md`. Antes de importar cada edição, confirmar novamente a licença e os metadados no arquivo efetivamente obtido.

## Validador estrutural antes da importação

O script `scripts/validate-bible-corpus.cjs` cria uma barreira automatizada antes de qualquer integração com o leitor. Ele recebe uma pasta de corpus e um ID explícito de edição:

```bash
npm run validate:bible-corpus -- ./caminho/para/blivre-tr blivre-ptbr-tr
```

A pasta deve conter o arquivo original da distribuição, os arquivos USFM/SFM e um `source-manifest.json` com `editionId`, `sourceUrl`, `sourceVersion`, `licenseId`, `attribution`, `archiveFile` e `archiveSha256`. O validador confirma que o catálogo e o registro de traduções concordam sobre a URL, licença, atribuição e estado ainda não importado; também rejeita uma edição que já tenha sido marcada como importada; verifica o hash do arquivo original; exige 66 arquivos de livros, códigos USFM conhecidos, 1.189 capítulos, marcadores de versículos em todos os capítulos e sequência numérica sem lacunas ou retrocessos (admitindo sufixos e intervalos USFM); e calcula um hash determinístico do corpus. Essa verificação estrutural não substitui a comparação das contagens oficiais de versículos da distribuição nem a conferência editorial do texto.

O validador não altera o catálogo, não publica o texto e não marca uma edição como importada. Os testes usam apenas um corpus artificial de fixture para verificar o próprio validador; isso não é conteúdo bíblico real e não deve ser distribuído como tal.

## Regras de integridade

1. Baixar o pacote diretamente da página oficial de distribuição; não copiar de repositórios espelho.
2. Guardar o arquivo original sem alterações e calcular SHA-256.
3. Registrar data/hora da obtenção, URL, nome do pacote, tamanho, SHA-256 e versão/data declarada pela fonte.
4. Preservar os identificadores USFM de livro, capítulo e versículo.
5. Não normalizar pontuação, ortografia, notas ou texto sem documentar a transformação.
6. Validar os 66 livros e a quantidade de capítulos e versículos contra a distribuição oficial.
7. Executar o validador estrutural e conferir amostras de início, meio e fim de cada livro; testar acentos, caracteres especiais e versículos com sufixos.
8. Gerar o índice de pesquisa a partir do texto validado, sem substituir o arquivo-fonte.
9. Incluir a atribuição e o URI da licença na interface e junto a qualquer pacote distribuído.
10. Manter outras edições e idiomas em identificadores separados.

## Leitor F4 conectado — Textus Receptus

O leitor atual usa os arquivos-fonte F4 reais de `textos/f4/tr/*.txt` no repositório oficial BLIVRE, fixados no commit `a315a15e9f4d01883b62206fe441d57762f126b3`. O manifesto `bible/source-manifest.json` mapeia os 66 livros. Os arquivos são carregados sob demanda da origem fixada; o parser `bible/f4-reader.js` mantém o formato F4, separa notas de rodapé e fornece texto para navegação e pesquisa.

**Importante:** esses arquivos F4 não são o pacote USFM do eBible.org. O leitor não os converte nem os submete ao validador USFM. A edição Nestle 1904 continua em `textos/f4/n4` e não é conectada ao leitor TR.

A interface permite pesquisar palavras nos 66 livros e baixar os arquivos para o cache do Service Worker. O cache aceita apenas os arquivos `.txt` do caminho TR no commit fixado. A leitura offline só pode ser considerada confirmada depois de baixar todos os livros e testar o dispositivo sem conexão.

## Situação atual

O texto original F4 está conectado ao leitor, com fonte e licença identificadas. **A edição ainda não está marcada como integralmente importada e validada.** Permanecem pendentes a validação estrutural dos 66 arquivos F4 reais, a comparação de contagens canônicas de capítulos e versículos, a revisão editorial, o arquivamento de um pacote original com SHA-256 e os testes reais de acessibilidade/offline. Os testes do parser usam fixtures e não comprovam a integridade do corpus integral.

## Critérios de conclusão

- [ ] Pacote oficial baixado e arquivado sem alteração.
- [ ] Licença da cópia exata confirmada.
- [ ] SHA-256 e metadados registrados.
- [ ] Arquivo original e manifesto de proveniência preservados e verificados.
- [ ] Validador estrutural aprovado para a edição correta.
- [ ] 66 livros conferidos.
- [ ] Capítulos e versículos conferidos.
- [ ] Leitor testado com teclado, leitor de tela e telas pequenas.
- [ ] Busca, favoritos e notas testados.
- [ ] Leitura offline testada.
- [ ] GitHub Actions aprovado para o commit da importação.


## Formatos distintos das duas edições

- **Textus Receptus (TR):** a distribuição eBible.org oferece pacote USFM. O validador `scripts/validate-bible-corpus.cjs` está limitado a essa edição e confere o pacote USFM original, seus 66 livros e 1.189 capítulos.
- **Nestle 1904 (N4):** a fonte oficial fixada em `a315a15e9f4d01883b62206fe441d57762f126b3` está em `textos/f4/n4/*.txt`, no formato F4. Não é USFM. Ela não deve ser submetida ao validador USFM nem convertida silenciosamente. Um validador/importador F4 separado deverá preservar marcadores como `\\v`, `\\fn`, `\\added` e seus fechamentos.
- As duas saídas compartilham o Antigo Testamento conforme a documentação do projeto BLIVRE, mas os respectivos Novos Testamentos permanecem distintos.
