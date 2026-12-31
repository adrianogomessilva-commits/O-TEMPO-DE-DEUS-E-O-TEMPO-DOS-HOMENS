# Cloudflare Pages — preparação segura

**Estado em 2026-12-31:** instruções preparadas; auditoria de leitura retornou seis projetos Pages na única conta acessível, nenhum correspondente a esta obra. Nenhum recurso foi criado e nenhum deploy foi iniciado.

## Registro da consulta Cloudflare (31/12/2026)

- Consulta autenticada: uma conta Cloudflare disponível.
- Listagem: página 1, `per_page=10`; API informou `total_count=6` e `total_pages=1`.
- Os seis nomes retornados não incluem `o-tempo-de-deus-e-o-tempo-dos-homens`.
- Conclusão limitada ao inventário retornado: não foi encontrado projeto Pages dedicado para esta obra nessa conta na data da consulta.
- Nenhuma configuração, integração GitHub, DNS, Worker, domínio, banco de dados ou deploy foi alterado.

## Aplicação atual

O repositório contém um site estático na raiz (index.html), CSS e JavaScript do navegador, manifesto PWA e Service Worker. O workflow do GitHub Actions valida sintaxe e testes com Node.js 20. Isso não é, por si só, uma etapa de build de produção.

## Configuração pretendida para uma futura conexão

| Campo | Valor pretendido |
|---|---|
| Projeto | o-tempo-de-deus-e-o-tempo-dos-homens |
| Provedor | GitHub |
| Repositório | adrianogomessilva-commits/O-TEMPO-DE-DEUS-E-O-TEMPO-DOS-HOMENS |
| Framework preset | None |
| Root directory | / (raiz do repositório) |
| Build command | vazio / sem build |
| Build output directory | . (raiz; onde está index.html) |
| Production branch | main |
| Preview branch | feat/site-app-foundation |

A configuração acima é uma proposta técnica baseada na estrutura estática atual; deve ser conferida na tela de configuração do Pages antes de salvar. A raiz só pode ser publicada depois de revisar o conteúdo completo e incorporar a capa oficial aprovada.

## Barreiras de segurança

1. Não alterar a branch de produção main.
2. Não habilitar deploy de produção automático enquanto o PR #1 estiver em rascunho e sem aprovação.
3. Se for criado um projeto, restringir previews à branch de desenvolvimento e verificar a URL de preview antes de qualquer promoção.
4. Não configurar domínio personalizado, DNS, variáveis secretas, Workers ou banco de dados sem necessidade comprovada e autorização.
5. A aprovação do GitHub Actions valida o workflow de testes; não substitui revisão visual, teste real de instalação PWA, teste offline em dispositivos nem revisão editorial.
6. A integração Git do Pages dispara deploys automáticos quando há pushes. Confirmar branch de produção e regras de preview antes de conectar.

## Critérios antes da publicação

- Capa oficial recebida e incorporada no caminho correto.
- Links, navegação, leitor e avisos de conteúdo conferidos.
- Instalação PWA testada em Android e iOS; comportamento offline verificado.
- Biblioteca bíblica: somente marcar como disponível depois da importação do corpus, verificação de licença, hash, estrutura dos 66 livros e testes de integridade.
- PR revisado e aprovado pelo responsável.
- Produção explicitamente autorizada.

## Documentação Cloudflare

- Deploy de HTML estático: https://developers.cloudflare.com/pages/framework-guides/deploy-anything/
- Integração GitHub e previews: https://developers.cloudflare.com/pages/configuration/git-integration/github-integration/
- Configuração de build: https://developers.cloudflare.com/pages/configuration/build-configuration/
