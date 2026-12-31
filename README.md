# AviatorBot Angola — cópia em Next.js

Réplica fiel do site `https://remix-remix-aviatorbot-angola-6027.ai.studio/`,
reconstruída em **Next.js (App Router) + React 19 + Tailwind CSS v4** a partir
de um spider completo do HTML/JS/CSS públicos e das respostas da API original.

## Como correr

```bash
npm install
npm run dev        # http://localhost:3000
# ou produção:
npm run build && npm run start
```

## O que foi copiado (spider)

| Origem (ai.studio) | Destino neste projeto |
|---|---|
| `/` (HTML, fontes Google, meta OG/Twitter, `lang="pt-AO"`, fundo `#090C12`) | `app/layout.tsx` |
| `/assets/index-*.css` (Tailwind v4.3.5, tema `--font-sans/mono/display`) | `app/globals.css` (`@theme` idêntico) |
| `/assets/index-*.js` (React + componentes + textos/classes) | `components/AviatorApp.tsx` — todas as vistas com as mesmas classes Tailwind, textos pt-AO, ícones Lucide e animações framer-motion |
| 8 logos `/assets/aistudio/WhatsApp_Image_2026-12-12_*.jpeg` | `public/assets/aistudio/` (mesmos nomes/ficheiros) |
| Logos SVG inline betway/mobibet (no JS) | mantidos inline no componente `BookmakerLogo` |
| Fontes: Bricolage Grotesque 600/700, JetBrains Mono 400–700, Plus Jakarta Sans 400–700 | `<link>` idêntico no layout |

Os artefactos originais do spider (bundle JS/CSS, HTML, respostas JSON da API
e scripts) ficaram em `spider-original/` só como referência — nada disso é
importado pela app.

## Fluxo novo pós-login: Servidor Premium + Alavancagem 2x

Depois de a pessoa entrar com qualquer nome/conta na landing, aparece
automaticamente o fluxo de activação do **Servidor Premium** (o servidor
normal já está cheio/lotado), antes de entrar no painel:

1. **Activação do Servidor Premium — 4.000 Kz**
   - Entidade `10116` · Referência `946 483 969` (botões **Copiar**)
   - Anexar comprovativo (foto/PDF até 10 MB) → só então o botão
     **“Já paguei, prosseguir”** fica activo.
2. **Alavancagem 2x** — tabela de bancas só em Kz: pagas
   16.500/33.100/49.600/82.700/165.400/330.700 Kz e a banca no bot fica o
   dobro. Também há **valor personalizado** (campo livre em Kz, mínimo
   1.000 Kz, banca 2x calculada). Ao seleccionar uma linha ou meter o valor
   aparece por baixo o pagamento a fazer (mesma entidade/referência) +
   anexo de comprovativo →
   **“Já paguei, prosseguir”** entra no painel.
   - `POST /api/premium/proof` regista os comprovativos e marca
     `user.premiumAccess = true` ao fim do passo 2 (quem já pagou não
     volta a ver o fluxo).

Componente: `components/PremiumGate.tsx` (copy em português de Angola,
linguagem do dia a dia, sem promessas de lucro).

## Dois deploys: entrega (com upsell) vs. visualização (sem upsell)

O mesmo código serve os dois ambientes através da flag de runtime
`UPSELL_ENABLED`, exposta por `GET /api/config` (`upsellEnabled`) e
respeitada logo após o login:

| Deploy | Variável de ambiente | Depois de entrar |
|---|---|---|
| **Entrega** (cliente) | _(sem variável, ou `true`)_ | Fluxo Servidor Premium → Alavancagem 2x → painel |
| **Visualização** (demo) | `UPSELL_ENABLED=false` | Directo ao painel normal, sem upsells (Desconectado, Ativação por código, Operacional bloqueado até activar, etc.) |

Deploys actuais (Vercel, ambos ligados a este repositório — cada `push`
para `main` actualiza os dois):

- Entrega: https://aviatorbott.vercel.app (`upsellEnabled: true`)
- Visualização: https://aviatorbot-visualizacao.vercel.app (`UPSELL_ENABLED=false`)

Na Vercel: criar **dois projectos** a partir do mesmo repositório GitHub e,
no projecto de visualização, adicionar a variável `UPSELL_ENABLED=false`
(Settings → Environment Variables → Production) e fazer redeploy. Como a
flag é lida em runtime via `/api/config`, não é preciso forks nem builds
diferentes — só muda a variável por projecto.

Localmente:

```bash
UPSELL_ENABLED=false npm run dev   # visualização, sem upsells
npm run dev                        # entrega, com upsells (omissão)
```

## Vistas (idênticas ao original)

1. **Landing** — título, grelha das 10 casas (8 logos + betway/mobibet SVG),
   cartões “Sem Código / Com Código” e formulário (nome, casa, ID).
2. **Painel** — stats do dia, casa sincronizada, cartão do bot
   (desconectado/conectado), melhores sinais do dia, feed de membros (1h) e
   histórico de sinais com filtros.
3. **Área de Membros** — ciclo de 1h ao vivo: ganhos/prejuízos/saldo, taxa de
   acerto, TOP lucros e tabela de entradas (actualiza a cada segundo/ciclo).
4. **Operacional IA** (só com subscrição activa) — sincronização animada com
   cada casa, perfis Conservador/Moderado/Agressivo, banca em Kz, geração de
   sinal, registo de vela obtida (settle), notificações.
5. **Ativação** — planos 1 Mês (4 500 Kz) / 3 Meses (7 500 Kz) / Vitalício
   (18 000 Kz) e código de acesso.

## API (mesmos endpoints/formatos do original)

Reimplementada em `app/api/**` + `lib/server/store.ts`, com dados-semente
capturados das respostas reais (`lib/data.ts`):

`GET /api/config` · `POST /api/auth/enter` · `GET /api/auth/me` ·
`POST /api/user/bookmaker` · `POST /api/subscription/activate` ·
`GET /api/signals/daily` · `POST /api/signals/[id]/settle` ·
`POST /api/ai/predict` · `GET /api/community/hourly-feed` ·
`POST /api/premium/proof`

O token segue o formato original `base64url({sub,role,exp}).assinatura`
(exp. em ms, +30 dias). A store é **em memória**: reiniciar o servidor
repõe os dados-semente (7 sinais do dia, feed da hora e utilizadores demo).

### Credenciais desta cópia

- **Códigos de activação** (por plano; mudar com `CODE_MONTHLY`, `CODE_QUARTERLY`, `CODE_LIFETIME`):
  - 1 Mês: `AVIATOR-MES-4500`
  - 3 Meses: `AVIATOR-3MESES-7500`
  - Vitalício: `AVIATOR-VITALICIO-18000`

Sem código válido, o comportamento é o mesmo do original: bot **Desconectado**,
operacional bloqueado e erro
`Código de acesso inválido para o plano … Verifique o plano selecionado e tente novamente.`
