# Pull Request

PWA pessoal de treinos, local-first: os dados ficam no IndexedDB do próprio aparelho, sem conta, sem backend, sem login, sem anúncios e sem telemetria.

> **Status: Onda 0 — Fundação concluída.** As features da Onda 1 (catálogo de exercícios, treinos e rotação, registro de séries, timer, histórico, gráficos, medidas e backup) ainda não estão implementadas. A base já está pronta para recebê-las.

## Stack

- **React 19 + Vite 8 + TypeScript 5.9 (strict)** com React Router 7
- **Dexie 4 + dexie-react-hooks** para IndexedDB reativo
- **vite-plugin-pwa 2 (Workbox)** para manifest, service worker e precache do app shell
- **Vitest 5 + Testing Library + jsdom + fake-indexeddb** para testes unitários e de componente
- **Playwright** para e2e no viewport do iPhone 13
- **ESLint 10 + Prettier 3** para lint e formatação

## Requisitos

- Node.js 24 LTS (desenvolvido e validado com **v24.13.0** e npm **11.12.1**; mínimo aceito pelo projeto: 22.12)
- npm
- Python 3 + Pillow apenas para regerar os ícones PNG (`npm run icons`); os ícones já estão commitados em `public/`

## Começando

```bash
npm install
npm run dev
```

Abra `http://localhost:5173`. O service worker fica desativado em desenvolvimento (`devOptions.enabled: false`); para testar PWA e offline use `npm run build && npm run preview`.

## Comandos

| Comando                | O que faz                                                    |
| ---------------------- | ------------------------------------------------------------ |
| `npm run dev`          | Servidor de desenvolvimento do Vite                          |
| `npm run build`        | Typecheck + build de produção em `dist/`                     |
| `npm run preview`      | Serve o build de produção localmente                         |
| `npm run lint`         | ESLint em todo o projeto                                     |
| `npm run format`       | Formata com Prettier                                         |
| `npm run format:check` | Verifica a formatação sem alterar arquivos                   |
| `npm run typecheck`    | `tsc --noEmit` com TypeScript strict                         |
| `npm run test`         | Testes unitários e de componente (Vitest, execução única)    |
| `npm run test:watch`   | Vitest em modo watch                                         |
| `npm run e2e`          | Playwright (rode `npm run build` antes)                      |
| `npm run e2e:install`  | Instala o navegador WebKit usado no projeto iPhone 13        |
| `npm run icons`        | Regera os ícones PNG a partir de `scripts/generate-icons.py` |

## Estrutura de pastas

```text
.
├── .github/
│   ├── dependabot.yml          # atualizações semanais de npm e actions
│   └── workflows/ci.yml        # lint, format, typecheck, testes, audit, build
├── e2e/
│   └── smoke.spec.ts           # smoke PWA (iPhone 13)
├── public/
│   ├── _headers                # CSP e cabeçalhos do Cloudflare Pages
│   ├── _redirects              # fallback de SPA para /index.html
│   ├── favicon.svg
│   ├── pwa-192x192.png
│   ├── pwa-512x512.png
│   ├── maskable-192x192.png
│   ├── maskable-512x512.png
│   └── apple-touch-icon.png
├── scripts/
│   └── generate-icons.py
├── src/
│   ├── components/             # componentes compartilhados (BrandMark, UpdatePrompt)
│   ├── db/                     # schema Dexie, migrações e repositórios
│   │   ├── db.ts               # PullRequestDB + versões 1 e 2 (migração de exemplo)
│   │   ├── defaults.ts         # ajustes padrão (barra 20 kg, incremento 2,5 kg, tema escuro)
│   │   ├── schema.ts           # nome do banco, versão atual e índices da v1
│   │   ├── types.ts            # tipos das entidades persistidas
│   │   └── repositories/
│   │       └── settings.ts     # getSettings com fallback para os padrões
│   ├── domain/
│   │   └── types.ts            # tipos puros (carga, séries, medidas); regras da Onda 1 entram aqui
│   ├── features/home/          # tela inicial em pt-BR
│   ├── test/
│   │   ├── setup.ts            # jest-dom, fake-indexeddb e cleanup
│   │   └── mocks/pwaRegister.ts
│   ├── App.tsx
│   ├── App.test.tsx
│   ├── index.css
│   ├── main.tsx
│   └── vite-env.d.ts
├── eslint.config.js
├── playwright.config.ts
├── tsconfig.json
├── vite.config.ts
└── vitest.config.ts
```

## Banco de dados (Dexie)

- Banco IndexedDB: `pull-request`; schema atual na **versão 2**.
- Tabelas: `exercises`, `workouts`, `rotations`, `plans`, `sessions`, `measures`, `settings`, com os campos e índices descritos no plano do app.
- **Versão 1:** cria as sete tabelas e seus índices.
- **Versão 2 (migração de exemplo):** garante o registro `settings/app` com os padrões — barra de 20 kg, incremento de 2,5 kg, inventário de anilhas vazio e tema escuro — sem sobrescrever ajustes existentes. Bancos novos recebem os padrões pelo evento `populate`; bancos na v1 são migrados pelo callback `upgrade`.
- O teste `src/db/db.test.ts` cria um banco real na v1 com `fake-indexeddb`, abre na v2 e verifica que os dados foram preservados e que os ajustes padrão existem. `src/db/repositories/settings.test.ts` cobre o repositório de ajustes.
- **Regra do projeto:** toda mudança de esquema sobe a versão do Dexie e ganha um teste de migração.

Tipos de carga (`Load`) e demais tipos de domínio ficam em `src/domain/types.ts`:

- `{ kind: 'total', kg }` para máquina, halter, peso corporal e cabo;
- `{ kind: 'barbell', barKg, platesKg[] }` para barra, com carga total = barra + soma das anilhas.

## PWA

- Manifest em pt-BR (`name`/`short_name`: **Pull Request**, `lang: pt-BR`, `display: standalone`, `theme_color`/`background_color` `#0a0e12`, orientação retrato).
- Ícones `any` (192 e 512) e `maskable` (192 e 512, com o desenho dentro da zona segura) gerados por `scripts/generate-icons.py`, além de `apple-touch-icon.png` e `favicon.svg`.
- Service worker gerado pelo `vite-plugin-pwa` (Workbox): precache apenas do app shell (HTML, JS, CSS, ícones e manifest), fallback de navegação para `/index.html` e limpeza de caches antigos. Nenhum dado do IndexedDB passa pelo service worker e não há runtime caching.
- Atualização com aviso: `UpdatePrompt` usa `useRegisterSW` e mostra "Nova versão disponível." com as ações **Atualizar agora** e **Depois** (`registerType: 'prompt'`).
- Tema escuro por padrão, fontes do sistema (nenhuma fonte externa).
- Tela inicial mínima em pt-BR com status da fundação, instruções de instalação no iPhone e aviso sobre dados locais.

### Instalar no iPhone

1. Abra o app publicado no **Safari** (é preciso HTTPS; o Cloudflare Pages fornece).
2. Toque em **Compartilhar**.
3. Escolha **Adicionar à Tela de Início**.

Depois de instalado, o app abre em tela cheia e o app shell funciona offline. O teste manual no iPhone real (instalação, modo avião, recarregar após fechar) faz parte do aceite da Onda 0.

> Trocar o endereço do app troca a origem e o iPhone deixa de enxergar os dados antigos. Por isso o endereço definitivo é `https://pullrequest.pages.dev`.

## Testes

- `npm run test` roda Vitest em jsdom com `fake-indexeddb` (necessário para testar o Dexie no Node) e Testing Library.
- Cobertura atual da fundação: schema e migração v1 → v2, repositório de ajustes, tela inicial e aviso de nova versão.
- Os testes de regras de domínio (carga/barra, e1RM, rotação, semanas/ranking, importação) e os fluxos P0 entram nas próximas ondas, com meta de ~80% no domínio.
- Playwright: `npm run e2e:install` instala o WebKit; `npm run build && npm run e2e` roda o smoke `e2e/smoke.spec.ts` no viewport do iPhone 13, verificando tela inicial, manifest pt-BR e registro do service worker. A configuração sobe `npm run preview` em `127.0.0.1:4173`.

## CI (GitHub Actions)

`.github/workflows/ci.yml`, em push para `main` e em pull requests:

1. `npm ci`
2. `npm run lint`
3. `npm run format:check`
4. `npm run typecheck`
5. `npm run test`
6. `npm audit --omit=dev --audit-level=high`
7. `npm run build`

Extras no arquivo, prontos para ativar:

- **Job `e2e` opcional e comentado** para Playwright (instala WebKit com dependências, faz build e roda `npm run e2e`).
- **Job `deploy` opcional e comentado** para Cloudflare Pages via wrangler, usando apenas segredos do GitHub.

`.github/dependabot.yml` ativa atualizações semanais para npm e GitHub Actions.

## Deploy no Cloudflare Pages

O projeto do Cloudflare Pages deve se chamar `pull-request`, com produção na branch `main` e URL `https://pullrequest.pages.dev`. `public/_headers` e `public/_redirects` são copiados para `dist/` no build.

### Opção A — integração Git do Cloudflare Pages

1. Crie o repositório privado `pull-request` no GitHub e envie a branch `main`.
2. No Cloudflare Pages, conecte o repositório.
3. Configurações de build: framework **Vite**, comando `npm run build`, diretório de saída `dist`, variável `NODE_VERSION=24` (ou deixe o Cloudflare usar a versão definida em `.nvmrc`/padrão compatível).
4. Produção: branch `main`. Cada branch/PR ganha uma URL de prévia automaticamente.

### Opção B — deploy por wrangler no GitHub Actions

1. Crie um API Token no Cloudflare com permissão de editar **Cloudflare Pages** e anote o **Account ID**.
2. No GitHub, em _Settings → Secrets and variables → Actions_, cadastre `CLOUDFLARE_API_TOKEN` e `CLOUDFLARE_ACCOUNT_ID`. Nenhum segredo vai para o repositório.
3. Descomente o job `deploy` em `.github/workflows/ci.yml`. Ele roda em push para `main`, executa `npm ci`, `npm run build` e publica com:

```bash
npx wrangler@4 pages deploy dist --project-name=pull-request --branch=main
```

Para publicar prévias por branch, rode o mesmo comando com `--branch=<nome-da-branch>`; o Cloudflare gera uma URL de prévia. A pasta `.wrangler/` está no `.gitignore`.

### Cabeçalhos e SPA

- `public/_redirects`: `/* /index.html 200` para o React Router funcionar em qualquer rota.
- `public/_headers`: CSP restritiva com `default-src 'self'`, `script-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `frame-ancestors 'none'`, `frame-src 'none'`, `connect-src 'self'`, `img-src`/`media-src`/`font-src` limitados a `self`, `data:` e `blob:`, `worker-src 'self'` e `manifest-src 'self'`. `style-src` inclui `'unsafe-inline'` porque React e Recharts usam atributos `style` inline; não há scripts inline. Também envia `X-Content-Type-Options`, `Referrer-Policy: no-referrer`, `Permissions-Policy`, COOP e `X-Frame-Options`.
- Assets com hash em `/assets/*` recebem cache imutável; `sw.js` e `manifest.webmanifest` ficam sem cache.

## Segurança e privacidade

- Sem segredos no bundle: nenhuma chave de API, token ou credential no código; o assistente de IA (Onda 3) guardará a chave apenas no aparelho.
- Sem terceiros: nenhum analytics, anúncio, script ou fonte externa.
- Conteúdo não confiável: nada de `dangerouslySetInnerHTML`; a partir da Onda 1, importação de backup JSON validada com Zod e URLs de vídeo restritas a `http(s)`.
- Dependências mínimas, lockfile commitado, `npm audit` no CI e Dependabot semanal.
- `.gitignore` bloqueia `dist/`, `node_modules/`, backups e exportações (`backup*.json`, `*.export.json`, `export*.csv`, `*.csv`), pastas de dados pessoais, fotos e arquivos locais. Nunca commite exportações, fotos, vídeos ou dados de saúde.
- LGPD: dados de saúde ficam só no dispositivo, sem transferência. Excluir = limpar os dados do site no Safari, o que apaga o histórico; por isso o backup em JSON é parte do produto (Onda 1).

## Roadmap

| Onda | Escopo                                                                                              | Status    |
| ---- | --------------------------------------------------------------------------------------------------- | --------- |
| 0    | Fundação: projeto, Dexie versionado, PWA instalável, CI, deploy                                     | Concluída |
| 1    | MVP: catálogo, treinos/rotação, registro em 1 toque, timer, histórico, progresso, medidas, backup   | Próxima   |
| 2    | Diferenciais: presets com prazo, ciclos, carga-alvo sugerida, calculadora de anilhas, fotos, resumo | Planejada |
| 3    | Assistente de IA opcional com chave no aparelho                                                     | Planejada |

Repositório privado de uso pessoal.
