# Importação e validação da BLIVRE

## Edição selecionada

A primeira edição cadastrada é **Bíblia Livre (BLIVRE), português do Brasil, edição Textus Receptus**. O catálogo mantém a edição Nestle 1904 como variante distinta; ela não deve ser misturada com esta edição.

## Fonte autorizada

- Projeto: https://github.com/blivre/BibliaLivre
- Página de distribuição e formatos: https://ebible.org/details.php?id=porbr2018
- Página de direitos autorais da distribuição: https://ebible.org/porbr2018/copyright.htm
- Formato de integração preferido: USFM, com preferência pelo pacote simplificado USFM-S se ele preservar a estrutura de capítulos e versículos necessária ao leitor.

A página de distribuição identifica os autores, a edição Textus Receptus e a atualização de fonte em 28/11/2026. Antes de importar, confirmar novamente a licença e os metadados no arquivo efetivamente baixado.

## Regras de integridade

1. Baixar o pacote diretamente da página oficial de distribuição; não copiar de repositórios espelho.
2. Guardar o arquivo original sem alterações e calcular SHA-256.
3. Registrar data/hora da obtenção, URL, nome do pacote, tamanho, SHA-256 e versão/data declarada pela fonte.
4. Preservar os identificadores USFM de livro, capítulo e versículo.
5. Não normalizar pontuação, ortografia, notas ou texto sem documentar a transformação.
6. Validar os 66 livros e a quantidade de capítulos e versículos contra a distribuição oficial.
7. Conferir amostras de início, meio e fim de cada livro e testar acentos, caracteres especiais e versículos com sufixos.
8. Gerar o índice de pesquisa a partir do texto validado, sem substituir o arquivo-fonte.
9. Incluir a atribuição e o URI da licença na interface e junto a qualquer pacote distribuído.
10. Manter outras edições e idiomas em identificadores separados.

## Situação atual

O catálogo registra a tradução e sua proveniência. **O texto integral ainda não foi importado**. Hash, data efetiva de importação, contagens canônicas e testes de leitura permanecem pendentes. Não exibir versículos fictícios nem marcar a tradução como disponível antes da validação.

## Critérios de conclusão

- [ ] Pacote oficial baixado e arquivado sem alteração.
- [ ] Licença da cópia exata confirmada.
- [ ] SHA-256 e metadados registrados.
- [ ] 66 livros conferidos.
- [ ] Capítulos e versículos conferidos.
- [ ] Leitor testado com teclado, leitor de tela e telas pequenas.
- [ ] Busca, favoritos e notas testados.
- [ ] Leitura offline testada.
- [ ] GitHub Actions aprovado para o commit da importação.
