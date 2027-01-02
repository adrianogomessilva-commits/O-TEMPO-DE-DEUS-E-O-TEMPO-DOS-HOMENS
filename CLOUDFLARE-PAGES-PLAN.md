# Hospedagem Cloudflare — preparação segura

**Atualizado em 2026-12-31.** O repositório GitHub foi registrado com sucesso como conexão de origem no Workers Builds. A criação da configuração do Worker e o deploy de preview estão bloqueados pela falta de escopo OAuth para administrar tokens de API. Nenhum Worker foi criado e nenhum deploy foi iniciado.

## Decisão técnica

A aplicação atual é um site estático na raiz do repositório: `index.html`, CSS, JavaScript no navegador, manifesto PWA e Service Worker. Não há etapa de compilação nem dependências de runtime no servidor.

Para um novo projeto, a direção recomendada pela documentação atual da Cloudflare é **Workers + Static Assets**, com conexão GitHub via Workers Builds. Isso permite entregar o site estático agora e acrescentar endpoints de servidor quando forem necessários, sem introduzir um framework ou backend prematuramente.

- Documentação de Static Assets: https://developers.cloudflare.com/workers/static-assets/
- Integração GitHub / Workers Builds: https://developers.cloudflare.com/workers/ci-cd/builds/
- Deploy de site HTML estático: https://developers.cloudflare.com/workers/static-assets/get-started/

Não migrar nem reaproveitar a infraestrutura de outros produtos GENIALIDADE. A obra pertence editorialmente à GENIALIDADE PRODUÇÕES, na área de ARTES; o site terá repositório, hospedagem e ciclo de publicação técnicos próprios.

## Inventário Cloudflare consultado

A conta acessível retornou seis projetos Pages: `genialidade-quantico-atomico`, `genialidade-system`, `genialidade-prata`, `era-do-gelo-cripto`, `genialidade-ai-portal` e `iceh`. Nenhum é dedicado a esta obra. O inventário de Workers retornou apenas `radar-global-collector-dev`, que não pertence a este site.

Conclusão limitada à conta acessível no momento da consulta: não existe hospedagem dedicada identificada para GENIALIDADE PRODUÇÕES. A conexão de origem GitHub foi criada em 31/12/2026 (UUID `54237a03-cf36-4b6c-93d0-b3d6d9c52a01`) para o repositório `1519068304`; isso não cria nem publica um Worker.

## Parâmetros de publicação a confirmar

| Campo | Valor proposto |
|---|---|
| Nome do Worker | `o-tempo-de-deus-e-o-tempo-dos-homens` |
| Repositório | `adrianogomessilva-commits/O-TEMPO-DE-DEUS-E-O-TEMPO-DOS-HOMENS` |
| Diretório de assets | raiz do repositório |
| Build command | nenhum |
| Branch de produção | `main`, somente após aprovação |
| Branch de preview inicial | `feat/site-app-foundation` |
| URL inicial | subdomínio `workers.dev` atribuído pela Cloudflare |
| Domínio personalizado | não configurado |

Os parâmetros são uma proposta, não configuração ativa. A integração GitHub deve ser configurada para que pushes da branch de desenvolvimento gerem apenas previews. A branch `main` não deve ser promovida automaticamente enquanto o PR #1 estiver em rascunho e a publicação de produção não tiver aprovação explícita.

## Pré-publicação automatizada

O comando `npm run validate:deployment` foi preparado para conferir:

- presença do ponto de entrada e dos arquivos essenciais;
- dependências locais de HTML, manifesto e ícones;
- recursos listados no cache do Service Worker;
- idioma e caminho inicial do manifesto PWA;
- coerência básica do estado de importação do catálogo bíblico;
- aviso explícito se a capa oficial ainda não estiver no repositório.

O workflow do GitHub Actions executa esse comando junto com testes do projeto e validação da proveniência bíblica. A aprovação do workflow não substitui revisão visual, teste real em Android/iOS, verificação offline ou revisão editorial.

## Estado da integração GitHub / Cloudflare

- Conexão de repositório registrada: `54237a03-cf36-4b6c-93d0-b3d6d9c52a01`.
- Repositório GitHub: `adrianogomessilva-commits/O-TEMPO-DE-DEUS-E-O-TEMPO-DOS-HOMENS` (ID `1519068304`).
- A leitura autenticada da lista de tokens de build foi concluída: a Cloudflare retornou lista vazia (nenhum token existente). A leitura não autoriza a criação de tokens ou de configuração Workers Builds.
- A configuração Workers Builds ainda exige a permissão **Workers CI Write** para criar a configuração e o token de build. A lista vazia foi confirmada; não foi criado token nem usado segredo.
- Sem um `build_token_uuid`, a API não permite criar a configuração Workers Builds; portanto, o Worker e o preview continuam pendentes.
- Não foi solicitado nem armazenado segredo, não foi criado token e não foi iniciado build.

**Próximo requisito:** habilitar uma conexão Cloudflare autorizada a administrar os tokens necessários, preferencialmente um token dedicado e de privilégio mínimo, ou concluir a etapa de credencial no painel Cloudflare. Não colar segredos no chat.

## Confirmação técnica do fluxo de preview (31/12/2026)

A documentação oficial consultada confirma que Workers Builds separa a configuração de preview da configuração de produção:

- Builds de preview são executados em branches diferentes da branch de produção.
- O comando padrão de preview é `npx wrangler preview`, que cria/atualiza um Preview e fornece uma URL.
- A URL de preview em `workers.dev` precisa estar habilitada explicitamente (`preview_urls: true` na configuração Wrangler ou pelo painel); ela é separada da URL de produção.
- Para criar a configuração Workers Builds, o endpoint exige a permissão **Workers CI Write**. A criação/gestão do build token exige também fluxo de credencial Cloudflare próprio; o endpoint de token requer `cloudflare_token_id`, `build_token_name` e `build_token_secret`.
- O upload direto de Worker é uma alternativa distinta e exige **Workers Scripts Write**; não será usado como atalho sem revisar o isolamento entre versão e tráfego de produção.

Referências oficiais:
- https://developers.cloudflare.com/workers/ci-cd/builds/configuration/
- https://developers.cloudflare.com/workers/previews/custom-domains/
- https://developers.cloudflare.com/workers/ci-cd/builds/

**Decisão mantida:** preferir Workers Builds com branch de produção explicitamente definida e preview habilitado; não criar configuração incompleta nem expor uma versão como produção. A conexão atual permite consultar a lista de tokens (vazia), mas a criação da configuração exige **Workers CI Write** e um token de build válido. O fluxo de criação não foi executado. Nenhuma tentativa de contornar permissões será feita.

## Barreiras de segurança

1. Preservar `main`; desenvolvimento continua na branch `feat/site-app-foundation`.
2. Não conectar produção nem ativar publicação automática na branch `main` antes da aprovação do responsável.
3. Não criar Worker, projeto Pages, DNS, domínio, banco de dados, segredos ou bindings sem autorização explícita.
4. Não publicar a capa ausente como se estivesse presente; o placeholder deve continuar explícito até a inclusão do arquivo oficial aprovado.
5. Não declarar a Bíblia disponível: as edições permanecem com estado `not-imported` até a ingestão real, conferência de licença, hashes e validação integral do corpus.
6. O primeiro endereço deve ser um preview isolado; endereço de produção só depois de revisão e autorização específicas.

## Critérios para liberar o primeiro endereço

- Pré-validação do repositório aprovada no GitHub Actions.
- Preview ligado somente à branch de desenvolvimento.
- Revisão visual da página e dos links.
- Teste de instalação PWA em dispositivo real.
- Teste de navegação e cache offline, sem alegar conteúdo bíblico offline ainda inexistente.
- Capa oficial aprovada incluída ou decisão explícita de publicar a versão com placeholder.
- Aprovação para criar o recurso Cloudflare e iniciar o deploy de preview.

**Estado atual:** preparação de código e documentação; sem hospedagem criada, sem URL pública e sem deploy.


## Auditoria de estado — 01/01/2027

Consulta somente de leitura à conta Cloudflare conectada:

- Workers Builds: a lista de tokens de build retornou `total_count: 0`.
- Pages: a conta lista seis projetos. Nenhum está conectado ao repositório `O-TEMPO-DE-DEUS-E-O-TEMPO-DOS-HOMENS`; os seis resultados correspondem a outros aplicativos/repositórios.
- Nenhum projeto Pages foi criado, nenhum token foi criado e nenhum Worker ou deploy foi iniciado nesta auditoria.
- A conexão de repositório GitHub registrada anteriormente permanece no plano, mas não substitui um token de build válido nem a configuração Workers Builds.

**Bloqueio operacional:** criar a configuração de build exige credencial autorizada com `Workers CI Write` e um token de build válido. Não armazenar credenciais em arquivos do repositório, não usar tokens de outros projetos e não habilitar deploy de produção como atalho.

**Próximo caminho seguro:** obter a autorização/credencial apropriada; verificar a conexão do repositório e a configuração de build; preparar apenas um preview isolado ligado à branch de desenvolvimento; testar a URL e as rotas; manter `main` e produção protegidas até revisão e autorização explícita.

## Estado operacional confirmado — 2027-01-01 (substitui os estados de preparação anteriores)

A consulta autenticada e somente de leitura à conta Cloudflare confirmou que o projeto Pages dedicado **tempo-de-deus-preview** já existe e está conectado ao repositório correto. As declarações anteriores deste documento sobre ausência de projeto Pages e ausência de URL descrevem uma etapa histórica de preparação e não representam mais o estado atual.

- Repositório GitHub: `adrianogomessilva-commits/O-TEMPO-DE-DEUS-E-O-TEMPO-DOS-HOMENS`.
- Projeto Cloudflare Pages: `tempo-de-deus-preview` (subdomínio `tempo-de-deus-preview.pages.dev`).
- Branch de produção configurada: `main`.
- Previews: configuração `custom`, incluindo somente `feat/site-app-foundation`.
- Deploys de produção: **desativados** (`production_deployments_enabled=false`).
- Diretório raiz: `/`; diretório de saída: `.`; comando de build: vazio (site estático).
- O último deployment consultado antes desta atualização foi um preview da branch de desenvolvimento e terminou com estado `deploy=success`. O endereço de cada deploy é versionado; consultar a lista de deployments para obter o link associado ao commit mais recente.

**Decisão atual:** manter o Cloudflare Pages existente. Não criar outro projeto, não migrar para Workers por mera troca de tecnologia, não alterar DNS/domínio e não habilitar produção. A próxima validação é confirmar o estado do preview mais recente e revisar nele a capa frontal quando o binário for incluído.
