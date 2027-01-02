# Correção de segmentação — Marcos 5:19

## Resultado da investigação

A auditoria estrutural da distribuição BLIVRE F4 identificou que o marcador `\\v Mc.5.19` não aparece no arquivo original fixado. A inspeção direta do arquivo `textos/f4/tr/mar.txt`, no commit `a315a15e9f4d01883b62206fe441d57762f126b3`, mostrou que a redação de Marcos 5:19 está presente imediatamente depois do texto de Marcos 5:18, mas ainda sob o marcador `\\v Mc.5.18`.

Assim, a ocorrência não é ausência da redação: é uma falha de segmentação/marcador no arquivo F4.

## Ajuste aplicado ao leitor

O leitor separa o conteúdo no limite textual já existente:
- Marcos 5:18 termina em “...rogou-lhe que estivesse com ele.”
- Marcos 5:19 começa em “Porém Jesus não lhe permitiu, mas lhe disse: ...”
- Marcos 5:20 permanece inalterado.

A regra só é aplicada ao livro/capítulo/versículo identificados, somente quando o marcador 19 está ausente e quando a frase de fronteira exata está presente. Se o marcador 19 já existir, a regra não atua.

## Integridade e proveniência

- O arquivo original da BLIVRE não foi alterado.
- Nenhuma redação foi copiada de outra tradução, reconstruída por inferência ou inventada.
- O leitor apresenta a divisão recuperada como correção de segmentação local e exibe uma nota de integridade.
- A auditoria estrutural da fonte continua reportando a ausência do marcador original. Isso preserva a distinção entre a fonte bruta e a apresentação corrigida no aplicativo.
- A contagem de marcadores brutos permanece separada da contagem de versículos exibidos após o ajuste.
- Fonte: [repositório oficial BLIVRE](https://github.com/blivre/BibliaLivre), arquivo `textos/f4/tr/mar.txt`, commit `a315a15e9f4d01883b62206fe441d57762f126b3`.
- A edição BLIVRE informa licença Creative Commons Atribuição 4.0 Brasil e exige atribuição e indicação clara de alterações; consultar [eBible.org — detalhes da Bíblia Livre](https://ebible.org/bible/details.php?id=porbr2018).

## Limites

Este ajuste corrige a apresentação do marcador de Marcos 5:19 no leitor. Não constitui revisão editorial integral da Bíblia, nem altera a distribuição original. A auditoria dos demais capítulos e a comparação de eventuais lacunas internas continuam necessárias.
