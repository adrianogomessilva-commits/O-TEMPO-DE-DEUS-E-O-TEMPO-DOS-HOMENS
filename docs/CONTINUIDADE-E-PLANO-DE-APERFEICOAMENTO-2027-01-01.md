# Continuidade e plano de aperfeiçoamento — 2027-01-01

Este documento organiza a continuidade do projeto sem reiniciar, substituir ou descartar o trabalho já realizado. O plano é cumulativo: cada etapa preserva os registros, fontes, decisões e resultados anteriores.

## 1. Identidade e organização

- Obra: **O Tempo de Deus e o Tempo dos Homens**.
- Autoria: **Adriano Gomes da Silva**.
- Vínculo da obra: **GENIALIDADE PRODUÇÕES → ARTES**.
- O livro é uma obra da área de Artes. O site e o aplicativo são seus meios digitais dedicados; não devem ser confundidos com um projeto editorial independente.
- A Bíblia é a referência central da experiência. A área de Estudos permanece separada da interface de leitura bíblica.
- A capa a utilizar é exclusivamente a imagem frontal original aprovada. Não redesenhar, reinterpretar ou substituir por arte gerada.

## 2. Estado técnico registrado

- Branch de desenvolvimento: `feat/site-app-foundation`.
- PR #1 permanece aberta e em rascunho, sem merge.
- A branch `main` deve permanecer preservada; nenhuma publicação de produção está autorizada por este plano.
- O leitor bíblico usa a fonte BLIVRE Textus Receptus F4 fixada por commit e carrega capítulos sob demanda.
- A navegação por livro, capítulo e versículo recebeu correções recentes; a lista de versículos é derivada dos dados do capítulo carregado.
- GitHub Actions #546 passou no commit `95e1a4db9365e1ac45081d8576b0e47e74684d7f`.
- A auditoria estrutural registrou 66 arquivos, 1.189 capítulos e 31.101 marcadores brutos. A comparação independente dos limites finais encontrou 1.189/1.189 coincidências. Isso não prova que todos os marcadores internos e todo o texto estejam completos.
- Marcos 5:19 tem uma correção local de segmentação documentada; a fonte F4 original não foi alterada nem completada por suposição.
- Existe um preview Cloudflare isolado associado ao desenvolvimento. Produção continua desativada. A existência do preview não equivale a aprovação de publicação definitiva.
- A capa frontal original aprovada foi extraída e conferida em 722 × 1024 px; o arquivo WebP está preparado, mas a inclusão binária em `assets/capa-frente-tempo-de-deus.webp` na branch ainda está pendente. A interface deve manter o fallback até confirmar o arquivo e o preview.

## 3. Etapas de aperfeiçoamento

### Etapa A — Imagem original e identidade visual
1. Fonte original recuperada na Biblioteca: `O Tempo de Deus e dos Homens.png` (imagem de capa completa, com contracapa, lombada e frente).
2. A frente original foi isolada sem redesenho usando o recorte `(814, 0, 1536, 1024)` da imagem integral de 1536 × 1024 px; o resultado preserva a arte, o título, a autoria e a marca do painel frontal em 722 × 1024 px.
3. Arquivo WebP preparado e conferido para inclusão: `assets/capa-frente-tempo-de-deus.webp` (155.694 bytes, SHA-256 `a3a1fe6a8f9e0d91741dc46d3a761c2b9dc41a7c06e845196dd176927c34deb5`). A inclusão binária na branch ainda está pendente.
4. Depois da inclusão, executar os testes da existência/formato do arquivo, conferir o novo preview, nitidez, texto alternativo e visualização em celular e desktop.
5. Manter o placeholder explícito até confirmar que a imagem está presente no repositório e carrega no preview.

### Etapa B — Bíblia e integridade textual
1. Preservar a BLIVRE Textus Receptus como edição conectada atual, com atribuição e licença visíveis.
2. Manter Nestle 1904 como variante independente; não misturar bases textuais.
3. Concluir investigação de lacunas internas, segmentação, diferenças de versificação e referências extensas.
4. Gerar e conferir hashes do pacote de origem e registrar commit, arquivos, resultados e divergências.
5. Comparar amostras e limites com fontes independentes, identificando precisamente o que cada comparação consegue validar.
6. Não preencher lacunas por memória, inferência ou cópia silenciosa de outra tradução.
7. Importar uma edição integral local somente após validar proveniência, licença, integridade e estrutura.

### Etapa C — Leitura e pesquisa
1. Testar a seleção de livro, capítulo e versículo em todos os casos relevantes, inclusive capítulos com segmentação especial.
2. Aperfeiçoar pesquisa por palavra, referência, intervalos e passagens que atravessam capítulos.
3. Melhorar navegação contínua entre capítulos e retorno ao ponto de leitura.
4. Validar favoritos, destaques, anotações e histórico sem perda silenciosa de dados.
5. Testar leitura offline, armazenamento, recuperação após falha e atualização do cache em aparelho real.
6. Melhorar acessibilidade, teclado, leitores de tela, contraste e adaptação a diferentes telas.

### Etapa D — Estudos e caderno de investigação
A área de Estudos deve ser desenvolvida separadamente do leitor bíblico e organizada em módulos relacionados:
- **Estudo bíblico:** contexto histórico, literário, linguístico e canônico das passagens; referências cruzadas; distinção entre texto, contexto e aplicação.
- **Estudo teológico:** formulação das conclusões a partir das Escrituras, com referências verificáveis e sem atribuir ao texto afirmações que ele não faz.
- **Estudo filosófico:** definições de tempo, eternidade, instante, passado, presente, futuro e experiência humana; argumentos e objeções identificados.
- **Estudo matemático/conceitual:** símbolos, definições, hipóteses, demonstrações e limites de validade claramente separados.
- **Caderno de investigação:** perguntas, fontes, citações, versões, decisões, pendências e histórico de revisão.

### Etapa E — Preservação das formulações originais
As expressões **P=0, A=0, F=0** e **“Tudo é zero, mas tudo zero não é igual a zero”** pertencem ao material conceitual já registrado e devem ser preservadas para investigação. Não atribuir novos significados às letras, não alterar fórmulas e não apresentar uma hipótese como demonstração antes de recuperar as definições, premissas e derivações originais.

### Registro da tese apresentada na arte original

A imagem de capa completa recuperada contém, na contracapa, a formulação central da investigação: o tempo humano pode ser compreendido como o percurso pelo qual a realidade vai sendo revelada ao homem, enquanto sua totalidade permanece conhecida pelo Criador. O texto distingue **criar** de **revelar** e formula a pergunta: “Estamos vendo a criação acontecer, ou estamos apenas vendo a criação ser revelada?”

Essa formulação deve ser preservada como tese/pergunta orientadora da obra. Não deve ser apresentada automaticamente como doutrina bíblica explícita, resultado científico ou demonstração matemática. O trabalho de Estudos deverá confrontá-la com o contexto integral das Escrituras e, separadamente, examinar seus argumentos filosóficos e matemáticos, registrando convergências, limites e objeções.

### Etapa F — Livro e experiência digital
1. Retomar a estrutura integral do livro, capítulos, subtítulos, marcadores e progresso de leitura.
2. Relacionar cada capítulo aos estudos e às referências bíblicas pertinentes, sem misturar comentário com texto bíblico.
3. Incluir fontes e notas metodológicas para afirmações históricas, científicas ou matemáticas.
4. Aperfeiçoar navegação, busca, acessibilidade, desempenho e experiência em dispositivos móveis.
5. Manter site e PWA sincronizados sem sacrificar leitura offline ou integridade dos dados.

### Etapa G — Publicação e validação final
1. Executar testes automatizados e auditorias de integridade a cada alteração.
2. Fazer revisão visual real em celular e desktop e testes offline em aparelho real.
3. Documentar falhas, limitações e resultados negativos, além dos sucessos.
4. Manter preview separado para avaliação.
5. Não fazer merge da PR #1, alterar a branch `main` ou ativar produção sem autorização explícita.

## 4. Método para apresentar conclusões

Cada conclusão dos estudos deve trazer:
1. **Pergunta investigada.**
2. **Texto bíblico e referência**, quando a conclusão for bíblica.
3. **Contexto e observações**, distinguindo citação, paráfrase e interpretação.
4. **Fontes complementares**, quando houver pesquisa histórica, linguística, científica ou filosófica.
5. **Raciocínio e evidências**, com premissas explícitas.
6. **Conclusão proporcional às evidências.**
7. **Limitações, divergências e questões ainda abertas.**

Usar estados claros: confirmado pela fonte consultada; interpretação fundamentada; hipótese em investigação; não verificado; pendente. Ausência de evidência não deve ser apresentada como prova de inexistência. Uma conclusão matemática exige demonstração; uma conclusão científica exige método e evidência próprios; uma conclusão teológica deve respeitar o contexto das Escrituras.

## 5. Critério de continuidade

Nenhuma etapa concluída deve ser reaberta sem motivo documentado. Nenhuma informação ausente deve ser inventada. Toda alteração deve apontar o arquivo, a fonte, o teste e o resultado. O objetivo é aperfeiçoar progressivamente a obra, a Bíblia, os estudos, o livro, o site e o aplicativo, mantendo a Palavra de Deus como referência central e preservando a distinção entre fé, interpretação, investigação e demonstração.
