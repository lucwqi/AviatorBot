// @ts-nocheck
'use client';

/**
 * AviatorBot Angola — interface reconstruída a partir do bundle original
 * (spider do HTML/JS/CSS públicos), preservando classes Tailwind, textos,
 * ícones Lucide, animações (framer-motion) e chamadas /api/* exatamente
 * como no site de origem. Nomes minificados originais mantidos nos
 * imports (T = React, A = jsx-runtime, X = motion, vl = AnimatePresence)
 * e nos ícones para preservar o shadowing de escopo do bundle.
 */
import * as T from 'react';
import * as A from 'react/jsx-runtime';
import { motion as X, AnimatePresence as vl } from 'framer-motion';
import {
  ArrowRight as re,
  Award as D,
  Ban as ie,
  BellOff as ae,
  Bell as oe,
  CircleCheck as se,
  Clock as ce,
  KeyRound as le,
  Link2 as ue,
  LoaderCircle as de,
  Lock as fe,
  LogOut as pe,
  Pause as me,
  Play as he,
  Radio as ge,
  RefreshCw as _e,
  Search as ve,
  ShieldCheck as ye,
  TrendingDown as be,
  TrendingUp as xe,
  Unplug as Se,
  Users as O,
  X as k,
} from 'lucide-react';
import PremiumGate from './PremiumGate';

const BOOKMAKER_LOGOS = {
  "premier-bet": {
    src: `/assets/aistudio/WhatsApp_Image_2026-12-12_at_17.43.26_45f2eb64.jpeg`,
    label: `Premier Bet Angola`,
  },
  "elephant-bet": {
    src: `/assets/aistudio/WhatsApp_Image_2026-12-12_at_17.43.26__1__b59f40c9.jpeg`,
    label: `Elephant Bet Angola`,
  },
  "bantu-bet": {
    src: `/assets/aistudio/WhatsApp_Image_2026-12-12_at_17.43.26__2__d6760adb.jpeg`,
    label: `Bantu Bet Angola`,
  },
  "888bets": {
    src: `/assets/aistudio/WhatsApp_Image_2026-12-12_at_17.43.27_ea52bc60.jpeg`,
    label: `888bet Angola`,
  },
  "1xbet": {
    src: `/assets/aistudio/WhatsApp_Image_2026-12-12_at_17.43.27__1__d7b59959.jpeg`,
    label: `1xBet Angola`,
  },
  betano: {
    src: `/assets/aistudio/WhatsApp_Image_2026-12-12_at_17.43.27__2__d11b20f4.jpeg`,
    label: `Betano Angola`,
  },
  kwanzabet: {
    src: `/assets/aistudio/WhatsApp_Image_2026-12-12_at_17.43.28_8c729e30.jpeg`,
    label: `KwanzaBet Angola`,
  },
  "22bet": {
    src: `/assets/aistudio/WhatsApp_Image_2026-12-12_at_17.43.28__1__64c5a906.jpeg`,
    label: `22Bet Angola`,
  },
};
function BookmakerLogo({ id: e, size: t = `md` }) {
  let [n, r] = (0, T.useState)(!1),
    i = t === `sm` ? `w-7 h-7` : t === `lg` ? `w-12 h-12` : `w-9 h-9`,
    a = BOOKMAKER_LOGOS[e];
  return a && !n
    ? (0, A.jsx)(`img`, {
        src: a.src,
        alt: a.label,
        referrerPolicy: `no-referrer`,
        onError: () => r(!0),
        className: `${i} rounded-lg object-cover shrink-0 border border-white/10 bg-[#080B11]`,
      })
    : (0, A.jsx)(`span`, {
        className: `inline-flex shrink-0`,
        children: (() => {
          switch (e) {
            case `betway`:
              return (0, A.jsxs)(`svg`, {
                viewBox: `0 0 40 40`,
                className: i,
                "aria-hidden": `true`,
                children: [
                  (0, A.jsx)(`rect`, {
                    width: `40`,
                    height: `40`,
                    rx: `8`,
                    fill: `#0A0A0A`,
                  }),
                  (0, A.jsx)(`rect`, {
                    x: `5`,
                    y: `27`,
                    width: `30`,
                    height: `3.5`,
                    rx: `1.75`,
                    fill: `#00A826`,
                  }),
                  (0, A.jsx)(`text`, {
                    x: `20`,
                    y: `22`,
                    textAnchor: `middle`,
                    fill: `#FFFFFF`,
                    fontSize: `11.5`,
                    fontWeight: `800`,
                    fontFamily: `Plus Jakarta Sans, sans-serif`,
                    letterSpacing: `-0.5`,
                    children: `betway`,
                  }),
                ],
              });
            case `mobibet`:
              return (0, A.jsxs)(`svg`, {
                viewBox: `0 0 40 40`,
                className: i,
                "aria-hidden": `true`,
                children: [
                  (0, A.jsx)(`rect`, {
                    width: `40`,
                    height: `40`,
                    rx: `8`,
                    fill: `#0369A1`,
                  }),
                  (0, A.jsx)(`path`, {
                    d: `M9 28 V12 H13.8 L20 21.2 L26.2 12 H31 V28 H26.6 V18.8 L21.2 26.8 H18.8 L13.4 18.8 V28 H9 Z`,
                    fill: `#FFFFFF`,
                  }),
                  (0, A.jsx)(`circle`, {
                    cx: `31`,
                    cy: `10`,
                    r: `3`,
                    fill: `#F59E0B`,
                  }),
                ],
              });
            default:
              return (0, A.jsxs)(`svg`, {
                viewBox: `0 0 40 40`,
                className: i,
                "aria-hidden": `true`,
                children: [
                  (0, A.jsx)(`rect`, {
                    width: `40`,
                    height: `40`,
                    rx: `8`,
                    fill: `#1E293B`,
                  }),
                  (0, A.jsx)(`text`, {
                    x: `20`,
                    y: `25`,
                    textAnchor: `middle`,
                    fill: `#FFFFFF`,
                    fontSize: `14`,
                    fontWeight: `700`,
                    fontFamily: `JetBrains Mono, monospace`,
                    children: `AO`,
                  }),
                ],
              });
          }
        })(),
      });
}
function AdminPanel({ adminToken: e, onLogout: t }) {
  let [n, r] = (0, T.useState)(null),
    [i, a] = (0, T.useState)(!0),
    [o, s] = (0, T.useState)(``),
    [c, l] = (0, T.useState)(``),
    [u, d] = (0, T.useState)(`all`),
    [f, p] = (0, T.useState)(null);
  async function m() {
    s(``);
    try {
      let t = await fetch(`/api/admin/overview`, {
          headers: { Authorization: `Bearer ${e}` },
        }),
        n = await t.json();
      if (!t.ok) {
        s(n.error || `Erro ao carregar dados administrativos.`);
        return;
      }
      r(n);
    } catch {
      s(`Falha ao contactar o servidor.`);
    } finally {
      a(!1);
    }
  }
  (0, T.useEffect)(() => {
    m();
  }, [e]);
  async function h(t, n) {
    (p(t), s(``));
    try {
      let r = await fetch(`/api/admin/users/${t}/manage`, {
          method: `POST`,
          headers: {
            "Content-Type": `application/json`,
            Authorization: `Bearer ${e}`,
          },
          body: JSON.stringify({ action: n }),
        }),
        i = await r.json();
      if (!r.ok) {
        s(i.error || `Erro ao gerir utilizador.`);
        return;
      }
      await m();
    } finally {
      p(null);
    }
  }
  let g = (n?.users || []).filter((e) => {
    let t = c.trim().toLowerCase();
    return !t ||
      e.name.toLowerCase().includes(t) ||
      e.bookmakerAccountId.toLowerCase().includes(t) ||
      e.preferredBookmaker.toLowerCase().includes(t)
      ? u === `connected`
        ? e.subscriptionStatus === `active` && !e.blocked
        : u === `disconnected`
          ? e.subscriptionStatus !== `active` && !e.blocked
          : u !== `blocked` || e.blocked
      : !1;
  });
  return (0, A.jsxs)(`div`, {
    className: `min-h-screen bg-[#080B11] text-slate-100 flex flex-col`,
    children: [
      (0, A.jsxs)(`header`, {
        className: `border-b border-white/10 px-4 sm:px-6 lg:px-10 xl:px-14 py-3 sm:py-4 flex items-center justify-between gap-3 sm:gap-8`,
        children: [
          (0, A.jsx)(`div`, {
            className: `font-display text-base sm:text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0`,
            children: `AviatorBot Admin`,
          }),
          (0, A.jsx)(`nav`, {
            className: `hidden lg:flex items-center gap-6 text-sm`,
            children: (0, A.jsx)(`span`, {
              className: `text-white font-semibold underline underline-offset-8 decoration-rose-500 whitespace-nowrap`,
              children: `Usuários e Conexões`,
            }),
          }),
          (0, A.jsxs)(`div`, {
            className: `flex items-center gap-2 sm:gap-3 shrink-0`,
            children: [
              (0, A.jsx)(`button`, {
                type: `button`,
                onClick: m,
                className: `p-2 min-w-[40px] min-h-[40px] sm:min-w-0 sm:min-h-0 flex items-center justify-center text-slate-400 hover:text-white border border-white/10 rounded-lg transition-colors`,
                title: `Atualizar dados`,
                children: (0, A.jsx)(_e, { className: `w-4 h-4` }),
              }),
              (0, A.jsxs)(`button`, {
                type: `button`,
                onClick: t,
                className: `inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 min-h-[40px] sm:min-h-0 text-xs font-semibold bg-[#1A2233] hover:bg-slate-700 text-white rounded-lg transition-colors whitespace-nowrap`,
                children: [
                  (0, A.jsx)(pe, { className: `w-3.5 h-3.5` }),
                  (0, A.jsx)(`span`, { children: `Sair do Admin` }),
                ],
              }),
            ],
          }),
        ],
      }),
      (0, A.jsxs)(`main`, {
        className: `flex-1 max-w-[1680px] w-full mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-12 py-5 sm:py-8 space-y-6 sm:space-y-8`,
        children: [
          o &&
            (0, A.jsx)(`div`, {
              className: `border border-rose-500/30 bg-rose-500/10 text-rose-300 text-sm px-4 py-3 rounded-lg`,
              children: o,
            }),
          (0, A.jsxs)(`section`, {
            className: `grid grid-cols-2 lg:grid-cols-4 gap-4`,
            children: [
              (0, A.jsxs)(`div`, {
                className: `bg-[#101622] border border-white/10 rounded-xl p-4`,
                children: [
                  (0, A.jsx)(`div`, {
                    className: `text-xs text-slate-400`,
                    children: `Total de Usuários`,
                  }),
                  (0, A.jsx)(`div`, {
                    className: `text-2xl font-mono font-bold tabular-nums text-white mt-1`,
                    children: n?.metrics.totalUsers ?? 0,
                  }),
                ],
              }),
              (0, A.jsxs)(`div`, {
                className: `bg-[#101622] border border-white/10 rounded-xl p-4`,
                children: [
                  (0, A.jsx)(`div`, {
                    className: `text-xs text-slate-400`,
                    children: `Conectados`,
                  }),
                  (0, A.jsx)(`div`, {
                    className: `text-2xl font-mono font-bold tabular-nums text-emerald-400 mt-1`,
                    children: n?.metrics.connectedUsers ?? 0,
                  }),
                ],
              }),
              (0, A.jsxs)(`div`, {
                className: `bg-[#101622] border border-white/10 rounded-xl p-4`,
                children: [
                  (0, A.jsx)(`div`, {
                    className: `text-xs text-slate-400`,
                    children: `Desconectados`,
                  }),
                  (0, A.jsx)(`div`, {
                    className: `text-2xl font-mono font-bold tabular-nums text-amber-400 mt-1`,
                    children: n?.metrics.disconnectedUsers ?? 0,
                  }),
                ],
              }),
              (0, A.jsxs)(`div`, {
                className: `bg-[#101622] border border-white/10 rounded-xl p-4`,
                children: [
                  (0, A.jsx)(`div`, {
                    className: `text-xs text-slate-400`,
                    children: `Bloqueados`,
                  }),
                  (0, A.jsx)(`div`, {
                    className: `text-2xl font-mono font-bold tabular-nums text-rose-400 mt-1`,
                    children: n?.metrics.blockedUsers ?? 0,
                  }),
                ],
              }),
            ],
          }),
          i
            ? (0, A.jsx)(`div`, {
                className: `bg-[#101622] border border-white/10 rounded-xl p-8 text-sm text-slate-400`,
                children: `A carregar lista de utilizadores...`,
              })
            : (0, A.jsxs)(`section`, {
                className: `bg-[#101622] border border-white/10 rounded-xl overflow-hidden`,
                children: [
                  (0, A.jsxs)(`div`, {
                    className: `px-4 sm:px-6 py-4 border-b border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4`,
                    children: [
                      (0, A.jsxs)(`div`, {
                        children: [
                          (0, A.jsx)(`h2`, {
                            className: `font-display text-base sm:text-lg font-bold text-white`,
                            children: `Todos os Usuários e Estados de Conexão`,
                          }),
                          (0, A.jsx)(`p`, {
                            className: `text-xs text-slate-400 mt-0.5`,
                            children: `Conecte, desconecte ou bloqueie manualmente qualquer conta vinculada às casas de Angola.`,
                          }),
                        ],
                      }),
                      (0, A.jsxs)(`div`, {
                        className: `flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3`,
                        children: [
                          (0, A.jsxs)(`div`, {
                            className: `relative flex-1 sm:flex-initial`,
                            children: [
                              (0, A.jsx)(ve, {
                                className: `w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2`,
                              }),
                              (0, A.jsx)(`input`, {
                                type: `text`,
                                value: c,
                                onChange: (e) => l(e.target.value),
                                placeholder: `Pesquisar nome, ID ou casa...`,
                                className: `w-full sm:w-56 bg-[#080B11] border border-white/15 rounded-lg pl-9 pr-3 py-2 sm:py-1.5 text-xs text-white focus:outline-none focus:border-rose-500`,
                              }),
                            ],
                          }),
                          (0, A.jsx)(`div`, {
                            className: `flex items-center gap-1 p-1 bg-[#080B11] border border-white/10 rounded-lg overflow-x-auto`,
                            children: [
                              [`all`, `Todos`],
                              [`connected`, `Conectados`],
                              [`disconnected`, `Desconectados`],
                              [`blocked`, `Bloqueados`],
                            ].map(([e, t]) =>
                              (0, A.jsx)(
                                `button`,
                                {
                                  type: `button`,
                                  onClick: () => d(e),
                                  className: `px-2.5 py-1.5 sm:py-1 text-xs rounded-md transition-colors whitespace-nowrap shrink-0 ${u === e ? `bg-[#1A2233] text-white font-medium` : `text-slate-400 hover:text-slate-200`}`,
                                  children: t,
                                },
                                e,
                              ),
                            ),
                          }),
                        ],
                      }),
                    ],
                  }),
                  g.length === 0
                    ? (0, A.jsx)(`div`, {
                        className: `p-10 text-center text-sm text-slate-400`,
                        children: `Nenhum usuário encontrado para o filtro selecionado.`,
                      })
                    : (0, A.jsxs)(A.Fragment, {
                        children: [
                          (0, A.jsx)(`div`, {
                            className: `md:hidden divide-y divide-white/10`,
                            children: g.map((e) =>
                              (0, A.jsxs)(
                                `div`,
                                {
                                  className: `p-4 space-y-3`,
                                  children: [
                                    (0, A.jsxs)(`div`, {
                                      className: `flex items-start justify-between gap-3`,
                                      children: [
                                        (0, A.jsxs)(`div`, {
                                          className: `min-w-0`,
                                          children: [
                                            (0, A.jsxs)(`div`, {
                                              className: `font-medium text-white text-sm truncate`,
                                              children: [
                                                e.name,
                                                e.blocked &&
                                                  (0, A.jsx)(`span`, {
                                                    className: `ml-2 text-xs text-rose-400 font-medium`,
                                                    children: `· Bloqueado`,
                                                  }),
                                              ],
                                            }),
                                            (0, A.jsx)(`div`, {
                                              className: `text-xs text-slate-400 font-mono mt-0.5`,
                                              children: new Date(
                                                e.lastLoginAt,
                                              ).toLocaleString(`pt-AO`),
                                            }),
                                          ],
                                        }),
                                        (0, A.jsx)(`span`, {
                                          className: `text-xs shrink-0 ${e.subscriptionStatus === `active` ? `text-emerald-400 font-semibold` : `text-rose-400 font-semibold`}`,
                                          children:
                                            e.subscriptionStatus === `active`
                                              ? `Conectado`
                                              : `Desconectado`,
                                        }),
                                      ],
                                    }),
                                    (0, A.jsxs)(`div`, {
                                      className: `flex items-center gap-2.5 text-xs text-slate-300`,
                                      children: [
                                        (0, A.jsx)(BookmakerLogo, {
                                          id: e.preferredBookmaker,
                                          size: `sm`,
                                        }),
                                        (0, A.jsx)(`span`, {
                                          className: `font-medium text-white`,
                                          children: e.preferredBookmaker,
                                        }),
                                        (0, A.jsxs)(`span`, {
                                          className: `font-mono text-slate-400`,
                                          children: [
                                            `· ID: `,
                                            e.bookmakerAccountId,
                                          ],
                                        }),
                                      ],
                                    }),
                                    (0, A.jsxs)(`div`, {
                                      className: `flex flex-wrap items-center gap-2 pt-1`,
                                      children: [
                                        e.subscriptionStatus === `active`
                                          ? (0, A.jsx)(`button`, {
                                              type: `button`,
                                              disabled: f === e.id,
                                              onClick: () => h(e.id, `revoke`),
                                              className: `flex-1 px-3 py-2 min-h-[40px] bg-[#1A2233] hover:bg-slate-700 text-amber-300 text-xs font-medium rounded-lg whitespace-nowrap`,
                                              children: `Desconectar`,
                                            })
                                          : (0, A.jsxs)(`button`, {
                                              type: `button`,
                                              disabled: f === e.id,
                                              onClick: () =>
                                                h(e.id, `activate`),
                                              className: `flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[40px] bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg whitespace-nowrap`,
                                              children: [
                                                (0, A.jsx)(ye, {
                                                  className: `w-3.5 h-3.5`,
                                                }),
                                                (0, A.jsx)(`span`, {
                                                  children: `Conectar Bot`,
                                                }),
                                              ],
                                            }),
                                        (0, A.jsxs)(`button`, {
                                          type: `button`,
                                          disabled: f === e.id,
                                          onClick: () =>
                                            h(
                                              e.id,
                                              e.blocked ? `unblock` : `block`,
                                            ),
                                          className: `inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[40px] bg-[#1A2233] hover:bg-rose-600/80 text-slate-200 text-xs font-medium rounded-lg whitespace-nowrap`,
                                          children: [
                                            (0, A.jsx)(ie, {
                                              className: `w-3.5 h-3.5`,
                                            }),
                                            (0, A.jsx)(`span`, {
                                              children: e.blocked
                                                ? `Desbloquear`
                                                : `Bloquear`,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                  ],
                                },
                                e.id,
                              ),
                            ),
                          }),
                          (0, A.jsx)(`div`, {
                            className: `hidden md:block overflow-x-auto`,
                            children: (0, A.jsxs)(`table`, {
                              className: `w-full text-left border-collapse text-sm`,
                              children: [
                                (0, A.jsx)(`thead`, {
                                  children: (0, A.jsxs)(`tr`, {
                                    className: `border-b border-white/10 text-xs text-slate-400 bg-[#0B1019]`,
                                    children: [
                                      (0, A.jsx)(`th`, {
                                        className: `py-3 px-4 font-medium`,
                                        children: `Usuário`,
                                      }),
                                      (0, A.jsx)(`th`, {
                                        className: `py-3 px-4 font-medium`,
                                        children: `Casa & Conta`,
                                      }),
                                      (0, A.jsx)(`th`, {
                                        className: `py-3 px-4 font-medium`,
                                        children: `Estado`,
                                      }),
                                      (0, A.jsx)(`th`, {
                                        className: `py-3 px-4 font-medium text-right`,
                                        children: `Gestão`,
                                      }),
                                    ],
                                  }),
                                }),
                                (0, A.jsx)(`tbody`, {
                                  className: `divide-y divide-white/5`,
                                  children: g.map((e) =>
                                    (0, A.jsxs)(
                                      `tr`,
                                      {
                                        className: `hover:bg-white/[0.02]`,
                                        children: [
                                          (0, A.jsxs)(`td`, {
                                            className: `py-3.5 px-4`,
                                            children: [
                                              (0, A.jsxs)(`div`, {
                                                className: `font-medium text-white`,
                                                children: [
                                                  e.name,
                                                  e.blocked &&
                                                    (0, A.jsx)(`span`, {
                                                      className: `ml-2 text-xs text-rose-400 font-medium`,
                                                      children: `· Bloqueado`,
                                                    }),
                                                ],
                                              }),
                                              (0, A.jsxs)(`div`, {
                                                className: `text-xs text-slate-400 font-mono`,
                                                children: [
                                                  `Último acesso: `,
                                                  new Date(
                                                    e.lastLoginAt,
                                                  ).toLocaleString(`pt-AO`),
                                                ],
                                              }),
                                            ],
                                          }),
                                          (0, A.jsx)(`td`, {
                                            className: `py-3.5 px-4 text-xs text-slate-300`,
                                            children: (0, A.jsxs)(`div`, {
                                              className: `flex items-center gap-2.5`,
                                              children: [
                                                (0, A.jsx)(BookmakerLogo, {
                                                  id: e.preferredBookmaker,
                                                  size: `sm`,
                                                }),
                                                (0, A.jsxs)(`div`, {
                                                  children: [
                                                    (0, A.jsx)(`div`, {
                                                      className: `font-medium text-white`,
                                                      children:
                                                        e.preferredBookmaker,
                                                    }),
                                                    (0, A.jsxs)(`div`, {
                                                      className: `font-mono text-slate-400`,
                                                      children: [
                                                        `ID: `,
                                                        e.bookmakerAccountId,
                                                      ],
                                                    }),
                                                  ],
                                                }),
                                              ],
                                            }),
                                          }),
                                          (0, A.jsx)(`td`, {
                                            className: `py-3.5 px-4 text-xs`,
                                            children: (0, A.jsx)(`span`, {
                                              className:
                                                e.subscriptionStatus ===
                                                `active`
                                                  ? `text-emerald-400 font-semibold`
                                                  : `text-rose-400 font-semibold`,
                                              children:
                                                e.subscriptionStatus ===
                                                `active`
                                                  ? `Conectado (${e.planId === `monthly` ? `1 Mês` : e.planId === `quarterly` ? `3 Meses` : e.planId === `lifetime` ? `Vitalício` : `Ativo`})`
                                                  : `Desconectado`,
                                            }),
                                          }),
                                          (0, A.jsx)(`td`, {
                                            className: `py-3.5 px-4 text-right`,
                                            children: (0, A.jsxs)(`div`, {
                                              className: `inline-flex flex-wrap items-center justify-end gap-2`,
                                              children: [
                                                e.subscriptionStatus ===
                                                `active`
                                                  ? (0, A.jsx)(`button`, {
                                                      type: `button`,
                                                      disabled: f === e.id,
                                                      onClick: () =>
                                                        h(e.id, `revoke`),
                                                      className: `px-2.5 py-1 bg-[#1A2233] hover:bg-slate-700 text-amber-300 text-xs rounded-md whitespace-nowrap`,
                                                      children: `Desconectar`,
                                                    })
                                                  : (0, A.jsxs)(`button`, {
                                                      type: `button`,
                                                      disabled: f === e.id,
                                                      onClick: () =>
                                                        h(e.id, `activate`),
                                                      className: `inline-flex items-center gap-1 px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-md whitespace-nowrap`,
                                                      children: [
                                                        (0, A.jsx)(ye, {
                                                          className: `w-3.5 h-3.5`,
                                                        }),
                                                        (0, A.jsx)(`span`, {
                                                          children: `Conectar Bot`,
                                                        }),
                                                      ],
                                                    }),
                                                (0, A.jsxs)(`button`, {
                                                  type: `button`,
                                                  disabled: f === e.id,
                                                  onClick: () =>
                                                    h(
                                                      e.id,
                                                      e.blocked
                                                        ? `unblock`
                                                        : `block`,
                                                    ),
                                                  className: `inline-flex items-center gap-1 px-2.5 py-1 bg-[#1A2233] hover:bg-rose-600/80 text-slate-200 text-xs rounded-md whitespace-nowrap`,
                                                  children: [
                                                    (0, A.jsx)(ie, {
                                                      className: `w-3.5 h-3.5`,
                                                    }),
                                                    (0, A.jsx)(`span`, {
                                                      children: e.blocked
                                                        ? `Desbloquear`
                                                        : `Bloquear`,
                                                    }),
                                                  ],
                                                }),
                                              ],
                                            }),
                                          }),
                                        ],
                                      },
                                      e.id,
                                    ),
                                  ),
                                }),
                              ],
                            }),
                          }),
                        ],
                      }),
                ],
              }),
        ],
      }),
    ],
  });
}
function AuthLanding({
  bookmakers: e,
  onUserAuthenticated: t,
  onAdminAuthenticated: n,
}) {
  let [r, i] = (0, T.useState)(`enter`),
    [a, o] = (0, T.useState)(!1),
    [s, c] = (0, T.useState)(``),
    [l, u] = (0, T.useState)(``),
    [d, f] = (0, T.useState)(e[0]?.id || `premier-bet`),
    [p, m] = (0, T.useState)(``),
    [h, g] = (0, T.useState)(``);
  async function _(e) {
    (e.preventDefault(), c(``), o(!0));
    try {
      let e = await fetch(`/api/auth/enter`, {
          method: `POST`,
          headers: { "Content-Type": `application/json` },
          body: JSON.stringify({
            name: l,
            bookmakerId: d,
            bookmakerAccountId: p,
          }),
        }),
        n = await e.json();
      if (!e.ok) {
        c(n.error || `Não foi possível entrar.`);
        return;
      }
      t(n.token, n.user);
    } catch {
      c(`Não foi possível ligar ao servidor.`);
    } finally {
      o(!1);
    }
  }
  async function v(e) {
    (e.preventDefault(), c(``), o(!0));
    try {
      let e = await fetch(`/api/admin/login`, {
          method: `POST`,
          headers: { "Content-Type": `application/json` },
          body: JSON.stringify({ passcode: h }),
        }),
        t = await e.json();
      if (!e.ok) {
        c(t.error || `Falha na autenticação administrativa.`);
        return;
      }
      n(t.token);
    } catch {
      c(`Erro ao comunicar com o servidor.`);
    } finally {
      o(!1);
    }
  }
  let y = e.find((e) => e.id === d) || e[0];
  return (0, A.jsxs)(`div`, {
    className: `min-h-screen bg-[#080B11] text-slate-100 flex flex-col relative overflow-hidden`,
    children: [
      (0, A.jsx)(`div`, {
        className: `pointer-events-none absolute inset-x-0 top-0 h-[420px]`,
        style: {
          background: `radial-gradient(ellipse 70% 60% at 50% 0%, rgba(225, 29, 72, 0.14), transparent 75%)`,
        },
      }),
      (0, A.jsxs)(`header`, {
        className: `relative z-10 border-b border-white/10 px-4 sm:px-6 lg:px-10 xl:px-14 py-3 sm:py-4 flex items-center justify-between gap-3 sm:gap-6 lg:gap-8 backdrop-blur-sm`,
        children: [
          (0, A.jsx)(`div`, {
            className: `font-display text-base sm:text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0`,
            children: `AviatorBot Angola`,
          }),
          (0, A.jsxs)(`nav`, {
            className: `hidden lg:flex items-center gap-6 text-sm text-slate-400`,
            children: [
              (0, A.jsx)(`button`, {
                type: `button`,
                onClick: () => {
                  (i(`enter`), c(``));
                },
                className: `transition-colors whitespace-nowrap shrink-0 ${r === `enter` ? `text-white font-semibold` : `hover:text-white`}`,
                children: `Entrar no Bot`,
              }),
              (0, A.jsx)(`button`, {
                type: `button`,
                onClick: () => {
                  (i(`admin`), c(``));
                },
                className: `transition-colors whitespace-nowrap shrink-0 ${r === `admin` ? `text-white font-semibold` : `hover:text-white`}`,
                children: `Painel Admin`,
              }),
            ],
          }),
          (0, A.jsx)(`button`, {
            type: `button`,
            onClick: () => {
              (i(r === `admin` ? `enter` : `admin`), c(``));
            },
            className: `px-3.5 sm:px-4 py-2 min-h-[40px] sm:min-h-0 text-xs font-semibold bg-[#161E2E] hover:bg-[#1E293B] border border-white/15 text-white rounded-lg transition-colors whitespace-nowrap shrink-0`,
            children: r === `admin` ? `Voltar ao Bot` : `Acesso Admin`,
          }),
        ],
      }),
      (0, A.jsxs)(`main`, {
        className: `relative z-10 flex-1 max-w-[1600px] w-full mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 py-6 sm:py-10 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-stretch`,
        children: [
          (0, A.jsxs)(`section`, {
            className: `lg:col-span-6 xl:col-span-7 flex flex-col justify-between gap-6 sm:gap-8 order-2 lg:order-1`,
            children: [
              (0, A.jsxs)(`div`, {
                className: `space-y-3 sm:space-y-4`,
                children: [
                  (0, A.jsx)(`div`, {
                    className: `text-xs font-medium text-rose-400`,
                    children: `Painel Sincronizado · Angola · Kwanzas (Kz)`,
                  }),
                  (0, A.jsx)(`h1`, {
                    className: `font-display text-2xl sm:text-4xl xl:text-5xl font-bold tracking-tight text-white leading-[1.1] [text-wrap:balance]`,
                    children: `Conecte a sua casa de apostas e receba entradas ao vivo`,
                  }),
                  (0, A.jsx)(`p`, {
                    className: `text-slate-400 text-sm sm:text-base leading-relaxed max-w-2xl`,
                    children: `Não precisa criar conta nem validar contactos. Selecione a sua casa de apostas de Angola, informe os dados da sua conta e entre diretamente no painel sincronizado.`,
                  }),
                ],
              }),
              (0, A.jsxs)(`div`, {
                className: `bg-[#0F1521]/90 border border-white/10 rounded-xl p-4 sm:p-5 space-y-3.5 sm:space-y-4`,
                children: [
                  (0, A.jsxs)(`div`, {
                    className: `flex items-center justify-between gap-2 text-xs`,
                    children: [
                      (0, A.jsx)(`span`, {
                        className: `font-semibold text-slate-200 truncate`,
                        children: `Casas de Apostas Suportadas em Angola`,
                      }),
                      (0, A.jsxs)(`span`, {
                        className: `font-mono text-slate-400 tabular-nums shrink-0`,
                        children: [e.length, ` oficiais`],
                      }),
                    ],
                  }),
                  (0, A.jsx)(`div`, {
                    className: `grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-2.5`,
                    children: e.map((e) => {
                      let t = e.id === d;
                      return (0, A.jsxs)(
                        `button`,
                        {
                          type: `button`,
                          onClick: () => f(e.id),
                          className: `flex items-center gap-2.5 sm:gap-3 p-2.5 min-h-[44px] rounded-lg border text-left transition-colors ${t ? `bg-[#172033] border-rose-500 text-white` : `bg-[#090D15] border-white/[0.07] text-slate-300 hover:border-white/20`}`,
                          children: [
                            (0, A.jsx)(BookmakerLogo, { id: e.id, size: `sm` }),
                            (0, A.jsxs)(`div`, {
                              className: `min-w-0`,
                              children: [
                                (0, A.jsx)(`div`, {
                                  className: `text-xs font-semibold truncate`,
                                  children: e.shortName,
                                }),
                                (0, A.jsxs)(`div`, {
                                  className: `text-[11px] font-mono tabular-nums text-slate-400`,
                                  children: [`RTP `, e.rtp],
                                }),
                              ],
                            }),
                          ],
                        },
                        e.id,
                      );
                    }),
                  }),
                ],
              }),
              (0, A.jsxs)(`div`, {
                className: `grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 pt-3 text-sm border-t border-white/10`,
                children: [
                  (0, A.jsxs)(`div`, {
                    children: [
                      (0, A.jsx)(`div`, {
                        className: `font-semibold text-white mb-1`,
                        children: `Sem Código: Desconectado`,
                      }),
                      (0, A.jsx)(`p`, {
                        className: `text-slate-400 text-xs leading-relaxed`,
                        children: `Acede ao painel de sinais do dia e à área de membros, com o operacional bloqueado até ativar.`,
                      }),
                    ],
                  }),
                  (0, A.jsxs)(`div`, {
                    children: [
                      (0, A.jsx)(`div`, {
                        className: `font-semibold text-white mb-1`,
                        children: `Com Código: Conectado`,
                      }),
                      (0, A.jsx)(`p`, {
                        className: `text-slate-400 text-xs leading-relaxed`,
                        children: `Insira o código de acesso para sincronizar a sua conta e gerar entradas com IA.`,
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, A.jsx)(`section`, {
            className: `lg:col-span-6 xl:col-span-5 flex items-center order-1 lg:order-2`,
            children: (0, A.jsxs)(`div`, {
              className: `w-full bg-[#101622] border border-white/12 rounded-2xl p-5 sm:p-7 xl:p-8 shadow-2xl`,
              children: [
                (0, A.jsxs)(`div`, {
                  className: `flex items-center gap-1 p-1 bg-[#080B11] border border-white/10 rounded-lg mb-6`,
                  children: [
                    (0, A.jsx)(`button`, {
                      type: `button`,
                      onClick: () => {
                        (i(`enter`), c(``));
                      },
                      className: `flex-1 py-2 px-3 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${r === `enter` ? `bg-[#192234] text-white` : `text-slate-400 hover:text-slate-200`}`,
                      children: `Entrar no Bot`,
                    }),
                    (0, A.jsx)(`button`, {
                      type: `button`,
                      onClick: () => {
                        (i(`admin`), c(``));
                      },
                      className: `flex-1 py-2 px-3 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${r === `admin` ? `bg-[#192234] text-white` : `text-slate-400 hover:text-slate-200`}`,
                      children: `Painel Admin`,
                    }),
                  ],
                }),
                s &&
                  (0, A.jsx)(`div`, {
                    className: `mb-5 border border-rose-500/30 bg-rose-500/10 text-rose-300 text-sm px-4 py-3 rounded-lg`,
                    children: s,
                  }),
                r === `enter`
                  ? (0, A.jsxs)(`form`, {
                      onSubmit: _,
                      className: `space-y-4`,
                      children: [
                        (0, A.jsxs)(`div`, {
                          children: [
                            (0, A.jsx)(`h2`, {
                              className: `font-display text-2xl font-bold text-white`,
                              children: `Dados da Sua Casa de Apostas`,
                            }),
                            (0, A.jsx)(`p`, {
                              className: `text-xs text-slate-400 mt-1`,
                              children: `Preencha os dados da casa onde joga Aviator e clique em entrar.`,
                            }),
                          ],
                        }),
                        (0, A.jsxs)(`div`, {
                          children: [
                            (0, A.jsx)(`label`, {
                              className: `block text-xs font-medium text-slate-300 mb-1.5`,
                              children: `Seu Nome`,
                            }),
                            (0, A.jsx)(`input`, {
                              type: `text`,
                              required: !0,
                              minLength: 2,
                              maxLength: 80,
                              value: l,
                              onChange: (e) => u(e.target.value),
                              placeholder: `Ex: Mateus Quissanga`,
                              className: `w-full bg-[#080B11] border border-white/15 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-rose-500`,
                            }),
                          ],
                        }),
                        (0, A.jsxs)(`div`, {
                          children: [
                            (0, A.jsx)(`label`, {
                              className: `block text-xs font-medium text-slate-300 mb-1.5`,
                              children: `Casa de Apostas (Angola)`,
                            }),
                            (0, A.jsxs)(`div`, {
                              className: `flex items-center gap-3 bg-[#080B11] border border-white/15 rounded-lg px-3 py-2`,
                              children: [
                                y && (0, A.jsx)(BookmakerLogo, { id: y.id, size: `sm` }),
                                (0, A.jsx)(`select`, {
                                  value: d,
                                  onChange: (e) => f(e.target.value),
                                  className: `w-full bg-transparent text-sm text-white focus:outline-none`,
                                  children: e.map((e) =>
                                    (0, A.jsx)(
                                      `option`,
                                      {
                                        value: e.id,
                                        className: `bg-[#080B11]`,
                                        children: e.name,
                                      },
                                      e.id,
                                    ),
                                  ),
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, A.jsxs)(`div`, {
                          children: [
                            (0, A.jsx)(`label`, {
                              className: `block text-xs font-medium text-slate-300 mb-1.5`,
                              children: `ID ou Utilizador da sua conta na casa de apostas`,
                            }),
                            (0, A.jsx)(`input`, {
                              type: `text`,
                              required: !0,
                              minLength: 2,
                              maxLength: 60,
                              value: p,
                              onChange: (e) => m(e.target.value),
                              placeholder: `Ex: ID 849201 ou utilizador da casa`,
                              className: `w-full bg-[#080B11] border border-white/15 rounded-lg px-3.5 py-2.5 text-sm font-mono text-white placeholder:text-slate-600 focus:outline-none focus:border-rose-500`,
                            }),
                          ],
                        }),
                        (0, A.jsxs)(`div`, {
                          className: `flex items-center gap-2.5 text-xs text-slate-400 bg-[#080B11] border border-white/10 rounded-lg px-3.5 py-2.5`,
                          children: [
                            (0, A.jsx)(ge, {
                              className: `w-4 h-4 text-amber-400 shrink-0`,
                            }),
                            (0, A.jsxs)(`span`, {
                              children: [
                                `Ao entrar, o bot inicia `,
                                (0, A.jsx)(`strong`, {
                                  children: `Desconectado`,
                                }),
                                ` até inserir o código de acesso.`,
                              ],
                            }),
                          ],
                        }),
                        (0, A.jsxs)(`button`, {
                          type: `submit`,
                          disabled: a,
                          className: `w-full py-3 px-4 bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-2`,
                          children: [
                            (0, A.jsx)(`span`, {
                              children: a ? `A entrar...` : `Entrar no Bot`,
                            }),
                            (0, A.jsx)(re, { className: `w-4 h-4` }),
                          ],
                        }),
                      ],
                    })
                  : (0, A.jsxs)(`form`, {
                      onSubmit: v,
                      className: `space-y-4`,
                      children: [
                        (0, A.jsxs)(`div`, {
                          children: [
                            (0, A.jsxs)(`div`, {
                              className: `flex items-center gap-1.5 text-xs font-medium text-amber-400 mb-1`,
                              children: [
                                (0, A.jsx)(fe, { className: `w-3.5 h-3.5` }),
                                (0, A.jsx)(`span`, {
                                  children: `Gestão de Usuários e Acessos`,
                                }),
                              ],
                            }),
                            (0, A.jsx)(`h2`, {
                              className: `font-display text-2xl font-bold text-white`,
                              children: `Acesso ao Painel Admin`,
                            }),
                            (0, A.jsx)(`p`, {
                              className: `text-xs text-slate-400 mt-1`,
                              children: `Insira o código de acesso de administrador para gerir utilizadores e liberar acessos.`,
                            }),
                          ],
                        }),
                        (0, A.jsxs)(`div`, {
                          children: [
                            (0, A.jsx)(`label`, {
                              className: `block text-xs font-medium text-slate-300 mb-1.5`,
                              children: `Código de administrador`,
                            }),
                            (0, A.jsx)(`input`, {
                              type: `password`,
                              required: !0,
                              autoComplete: `off`,
                              value: h,
                              onChange: (e) => g(e.target.value),
                              placeholder: `Insira o código de acesso`,
                              className: `w-full bg-[#080B11] border border-white/15 rounded-lg px-3.5 py-2.5 text-sm font-mono tracking-wider text-white placeholder:text-slate-600 focus:outline-none focus:border-rose-500`,
                            }),
                          ],
                        }),
                        (0, A.jsx)(`button`, {
                          type: `submit`,
                          disabled: a,
                          className: `w-full py-3 px-4 bg-white text-slate-950 hover:bg-slate-200 disabled:opacity-50 text-sm font-semibold rounded-lg transition-colors`,
                          children: a
                            ? `A autenticar...`
                            : `Entrar no Painel Admin`,
                        }),
                      ],
                    }),
              ],
            }),
          }),
        ],
      }),
    ],
  });
}
function ActivationCheckout({
  token: e,
  user: t,
  plans: n,
  redirectedFromOperational: r,
  onUserUpdated: i,
  onUnlockedGoToOperational: a,
}) {
  let [o, s] = (0, T.useState)(t.planId || `monthly`),
    [c, l] = (0, T.useState)(``),
    [u, d] = (0, T.useState)(!1),
    [f, p] = (0, T.useState)(null),
    m = n.find((e) => e.id === o) || n[0];
  async function h(t) {
    (t.preventDefault(), p(null), d(!0));
    try {
      let t = await fetch(`/api/subscription/activate`, {
          method: `POST`,
          headers: {
            "Content-Type": `application/json`,
            Authorization: `Bearer ${e}`,
          },
          body: JSON.stringify({ code: c, planId: o }),
        }),
        n = await t.json();
      if (!t.ok) {
        p({ type: `error`, text: n.error || `Código de acesso inválido.` });
        return;
      }
      (i(n.user), p({ type: `success`, text: n.message }));
    } catch {
      p({ type: `error`, text: `Erro ao validar o código de acesso.` });
    } finally {
      d(!1);
    }
  }
  return (0, A.jsxs)(`div`, {
    className: `space-y-8`,
    children: [
      t.subscriptionStatus === `active`
        ? (0, A.jsxs)(`div`, {
            className: `border border-emerald-500/30 bg-emerald-500/10 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4`,
            children: [
              (0, A.jsxs)(`div`, {
                className: `flex items-start gap-3`,
                children: [
                  (0, A.jsx)(ge, {
                    className: `w-5 h-5 text-emerald-400 shrink-0 mt-0.5`,
                  }),
                  (0, A.jsxs)(`div`, {
                    children: [
                      (0, A.jsx)(`h2`, {
                        className: `text-sm font-semibold text-emerald-200`,
                        children: `Bot Conectado e Sincronizado`,
                      }),
                      (0, A.jsx)(`p`, {
                        className: `text-xs text-emerald-200/80 mt-1`,
                        children: t.subscriptionExpiresAt
                          ? `Acesso ativo até ${new Date(t.subscriptionExpiresAt).toLocaleDateString(`pt-AO`)}.`
                          : `Acesso vitalício permanente desbloqueado na sua conta.`,
                      }),
                    ],
                  }),
                ],
              }),
              (0, A.jsx)(`button`, {
                type: `button`,
                onClick: a,
                className: `px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0`,
                children: `Abrir Operacional IA`,
              }),
            ],
          })
        : (0, A.jsxs)(`div`, {
            className: `border border-rose-500/30 bg-rose-500/10 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4`,
            children: [
              (0, A.jsxs)(`div`, {
                className: `flex items-start gap-3`,
                children: [
                  (0, A.jsx)(Se, {
                    className: `w-5 h-5 text-rose-400 shrink-0 mt-0.5`,
                  }),
                  (0, A.jsxs)(`div`, {
                    children: [
                      (0, A.jsx)(`h2`, {
                        className: `text-sm font-semibold text-rose-200`,
                        children: r
                          ? `Bot Desconectado — Código de Acesso Obrigatório`
                          : `Bot Desconectado`,
                      }),
                      (0, A.jsxs)(`p`, {
                        className: `text-xs text-rose-200/80 mt-1 leading-relaxed`,
                        children: [
                          `Para passar do estado `,
                          (0, A.jsx)(`strong`, { children: `Desconectado` }),
                          ` para `,
                          (0, A.jsx)(`strong`, { children: `Conectado` }),
                          ` e liberar todas as ferramentas do bot do Aviator, selecione o seu plano e insira o seu código de ativação.`,
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (0, A.jsx)(`div`, {
                className: `text-xs font-mono font-bold text-rose-300 whitespace-nowrap shrink-0`,
                children: `ESTADO: DESCONECTADO`,
              }),
            ],
          }),
      f &&
        (0, A.jsx)(`div`, {
          className: `border rounded-lg px-4 py-3 text-sm ${f.type === `success` ? `border-emerald-500/30 bg-emerald-500/10 text-emerald-200` : `border-rose-500/30 bg-rose-500/10 text-rose-300`}`,
          children: f.text,
        }),
      (0, A.jsxs)(`section`, {
        className: `space-y-4`,
        children: [
          (0, A.jsx)(`h3`, {
            className: `font-display text-lg font-bold text-white`,
            children: `01. Planos Disponíveis (Kwanzas)`,
          }),
          (0, A.jsx)(`div`, {
            className: `grid grid-cols-1 md:grid-cols-3 gap-5`,
            children: n.map((e) => {
              let t = e.id === o;
              return (0, A.jsxs)(
                `button`,
                {
                  type: `button`,
                  onClick: () => {
                    (s(e.id), p(null));
                  },
                  className: `text-left p-5 rounded-xl border transition-colors flex flex-col justify-between gap-4 ${t ? `bg-[#161E2E] border-rose-500` : `bg-[#101622] border-white/10 hover:border-white/25`}`,
                  children: [
                    (0, A.jsxs)(`div`, {
                      className: `space-y-2`,
                      children: [
                        (0, A.jsxs)(`div`, {
                          className: `flex items-center justify-between gap-2`,
                          children: [
                            (0, A.jsx)(`span`, {
                              className: `font-semibold text-white text-base`,
                              children: e.name,
                            }),
                            (0, A.jsx)(`span`, {
                              className: `text-xs text-slate-400 font-mono tabular-nums`,
                              children: e.durationDays
                                ? `${e.durationDays} dias`
                                : `Vitalício`,
                            }),
                          ],
                        }),
                        (0, A.jsx)(`p`, {
                          className: `text-xs text-slate-400`,
                          children: e.audience,
                        }),
                        (0, A.jsxs)(`div`, {
                          className: `text-2xl font-mono font-bold tabular-nums text-white pt-1`,
                          children: [e.priceKz.toLocaleString(`pt-AO`), ` Kz`],
                        }),
                      ],
                    }),
                    (0, A.jsx)(`ul`, {
                      className: `space-y-1.5 text-xs text-slate-300 border-t border-white/10 pt-3`,
                      children: e.features.map((e, t) =>
                        (0, A.jsxs)(`li`, { children: [`· `, e] }, t),
                      ),
                    }),
                  ],
                },
                e.id,
              );
            }),
          }),
        ],
      }),
      (0, A.jsxs)(`section`, {
        className: `max-w-2xl bg-[#101622] border border-white/10 rounded-xl p-5 sm:p-6 space-y-5`,
        children: [
          (0, A.jsxs)(`div`, {
            className: `border-b border-white/10 pb-4`,
            children: [
              (0, A.jsxs)(`div`, {
                className: `flex items-center gap-2 text-rose-400 text-xs font-medium mb-1`,
                children: [
                  (0, A.jsx)(le, { className: `w-4 h-4` }),
                  (0, A.jsxs)(`span`, {
                    children: [`Ativação do Sistema · Plano `, m?.name],
                  }),
                ],
              }),
              (0, A.jsx)(`h3`, {
                className: `font-display text-lg font-bold text-white`,
                children: `02. Mete o código de ativação do bot`,
              }),
              (0, A.jsxs)(`p`, {
                className: `text-xs text-slate-300 mt-1.5 leading-relaxed`,
                children: [
                  `Mete o código de ativação do bot para teres acesso a todas as ferramentas do bot do Aviator e passar o estado para `,
                  (0, A.jsx)(`strong`, { children: `Conectado` }),
                  `.`,
                ],
              }),
            ],
          }),
          (0, A.jsxs)(`form`, {
            onSubmit: h,
            className: `space-y-4`,
            children: [
              (0, A.jsxs)(`div`, {
                children: [
                  (0, A.jsx)(`label`, {
                    className: `block text-xs font-medium text-slate-300 mb-1.5`,
                    children: `Código de acesso`,
                  }),
                  (0, A.jsx)(`input`, {
                    type: `password`,
                    required: !0,
                    autoComplete: `off`,
                    value: c,
                    onChange: (e) => l(e.target.value),
                    placeholder: `Insira o código de acesso`,
                    className: `w-full bg-[#080B11] border border-white/15 rounded-lg px-4 py-3 min-h-[46px] text-base font-mono font-bold tabular-nums text-white tracking-wider focus:outline-none focus:border-rose-500`,
                  }),
                ],
              }),
              (0, A.jsxs)(`div`, {
                className: `flex items-center gap-2 text-xs text-slate-400`,
                children: [
                  (0, A.jsx)(ye, {
                    className: `w-4 h-4 text-emerald-400 shrink-0`,
                  }),
                  (0, A.jsxs)(`span`, {
                    children: [
                      `Plano selecionado: `,
                      (0, A.jsx)(`strong`, {
                        className: `text-white`,
                        children: m?.name,
                      }),
                      ` (`,
                      m?.priceKz.toLocaleString(`pt-AO`),
                      ` Kz)`,
                    ],
                  }),
                ],
              }),
              (0, A.jsx)(`button`, {
                type: `submit`,
                disabled: u || t.subscriptionStatus === `active`,
                className: `w-full py-3 px-4 min-h-[46px] bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white text-sm font-semibold rounded-lg transition-colors`,
                children: u
                  ? `A verificar código...`
                  : t.subscriptionStatus === `active`
                    ? `Bot Conectado e Ativo`
                    : `Conectar e Ativar Bot`,
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
var MEMBER_POOL = [
    { name: `Mateus Kiala`, city: `Luanda` },
    { name: `Helder Tchissola`, city: `Benguela` },
    { name: `Jéssica Bento`, city: `Lobito` },
    { name: `Cláudio Nzuzi`, city: `Huambo` },
    { name: `Nelson Domingos`, city: `Lubango` },
    { name: `Carla Fernandes`, city: `Cabinda` },
    { name: `Dário Sebastião`, city: `Malanje` },
    { name: `Wilson António`, city: `Namibe` },
    { name: `Bruna Tavares`, city: `Luanda` },
    { name: `Fábio Gaspar`, city: `Soyo` },
    { name: `Mauro Kambinda`, city: `Saurimo` },
    { name: `Tânia Lopes`, city: `Uíge` },
    { name: `Emanuel Cristóvão`, city: `Luanda` },
    { name: `Patrícia Cassoma`, city: `Kuito` },
    { name: `Ivandro Mateus`, city: `Benguela` },
    { name: `Zélia Manuel`, city: `Sumbe` },
    { name: `Ruben Lourenço`, city: `Luanda` },
    { name: `Sandro Paulo`, city: `Dundo` },
    { name: `Cátia Teixeira`, city: `Menongue` },
    { name: `Vivaldo Simão`, city: `Luanda` },
    { name: `Adilson Baptista`, city: `Ondjiva` },
    { name: `Miriam Zeca`, city: `Lobito` },
    { name: `Kelson Pedro`, city: `Huambo` },
    { name: `Nádia Fonseca`, city: `Lubango` },
    { name: `Gilson Ngola`, city: `Luanda` },
    { name: `Osvaldo Chagas`, city: `Cabinda` },
    { name: `Lúcia Muanza`, city: `Benguela` },
    { name: `Euclides Neto`, city: `Malanje` },
    { name: `Danilo Vunge`, city: `Luanda` },
    { name: `Yara Quissanga`, city: `Soyo` },
    { name: `Henrique Cabaça`, city: `Luanda` },
    { name: `Raquel Mendes`, city: `Lubango` },
    { name: `Flávio Adriano`, city: `Huambo` },
    { name: `Gisela Morais`, city: `Namibe` },
  ],
  STAKE_OPTIONS = [2e3, 3500, 5e3, 7500, 1e4, 15e3, 2e4, 25e3, 35e3, 5e4];
function formatCountdown(e) {
  let t = Math.floor(e / 60),
    n = e % 60;
  return `${String(t).padStart(2, `0`)}:${String(n).padStart(2, `0`)}`;
}
function CommunityHourlyFeed({ bookmakers: e, compact: t = !1, onOpenFullMembers: n }) {
  let [r, i] = (0, T.useState)(null),
    [a, o] = (0, T.useState)(3600),
    [s, c] = (0, T.useState)(`all`),
    [l, u] = (0, T.useState)(`all`),
    [d, f] = (0, T.useState)(!0),
    [p, m] = (0, T.useState)(!0),
    [h, g] = (0, T.useState)(null),
    [_, v] = (0, T.useState)(142);
  async function y() {
    try {
      let e = await fetch(`/api/community/hourly-feed`);
      if (e.ok) {
        let t = await e.json();
        (i(t), o(t.nextCycleInSeconds));
      }
    } finally {
      f(!1);
    }
  }
  ((0, T.useEffect)(() => {
    y();
  }, []),
    (0, T.useEffect)(() => {
      let e = setInterval(() => {
        o((e) => (e <= 1 ? (y(), 3600) : e - 1));
      }, 1e3);
      return () => clearInterval(e);
    }, []),
    (0, T.useEffect)(() => {
      if (!p || e.length === 0) return;
      let t = setInterval(() => {
        i((t) => {
          if (!t) return t;
          let n = new Set(t.entries.slice(0, 6).map((e) => e.memberName)),
            r = MEMBER_POOL.filter((e) => !n.has(e.name)),
            i =
              r[Math.floor(Math.random() * r.length)] ||
              MEMBER_POOL[Math.floor(Math.random() * MEMBER_POOL.length)],
            a = e[Math.floor(Math.random() * e.length)],
            o = STAKE_OPTIONS[Math.floor(Math.random() * STAKE_OPTIONS.length)],
            s = Math.random() < 0.83,
            c;
          c = Number(
            s
              ? Math.random() < 0.34
                ? (4.8 + Math.random() * 13.5).toFixed(2)
                : (1.95 + Math.random() * 2.7).toFixed(2)
              : (1.03 + Math.random() * 0.48).toFixed(2),
          );
          let l = s ? Math.round(o * (c - 1)) : -o,
            u = new Date().toLocaleTimeString(`pt-AO`, {
              hour: `2-digit`,
              minute: `2-digit`,
              second: `2-digit`,
            }),
            d = {
              id: `live-${Date.now()}-${Math.floor(Math.random() * 1e4)}`,
              memberName: i.name,
              city: i.city,
              bookmakerId: a.id,
              bookmakerName: a.name,
              stakeKz: o,
              multiplier: c,
              profitLossKz: l,
              outcome: s ? `win` : `loss`,
              timeLabel: u,
            },
            f = [d, ...t.entries].slice(0, 48),
            p = t.totalGainsKz + (s ? l : 0),
            m = t.totalLossesKz + (s ? 0 : Math.abs(l)),
            h = f.filter((e) => e.outcome === `win`).length,
            _ = Math.round((h / f.length) * 100);
          return (
            g(d.id),
            v((e) => {
              let t = Math.floor(Math.random() * 5) - 2;
              return Math.max(118, Math.min(246, e + t));
            }),
            {
              ...t,
              totalGainsKz: p,
              totalLossesKz: m,
              netBalanceKz: p - m,
              winRatePercent: _,
              entries: f,
            }
          );
        });
      }, 2800);
      return () => clearInterval(t);
    }, [p, e]));
  let b = (0, T.useMemo)(
    () =>
      r
        ? [...r.entries]
            .filter((e) => e.outcome === `win`)
            .sort((e, t) => t.profitLossKz - e.profitLossKz)
            .slice(0, 3)
        : [],
    [r],
  );
  if (d || !r)
    return (0, A.jsx)(`div`, {
      className: `bg-[#111622] border border-white/10 rounded-xl p-6 text-sm text-slate-400`,
      children: `A ligar à transmissão ao vivo da Área de Membros...`,
    });
  let x = r.entries
    .filter(
      (e) =>
        !(
          (s !== `all` && e.outcome !== s) ||
          (l !== `all` && e.bookmakerId !== l)
        ),
    )
    .slice(0, t ? 7 : 28);
  return (0, A.jsxs)(`section`, {
    className: `bg-[#111622] border border-white/10 rounded-xl overflow-hidden`,
    children: [
      (0, A.jsxs)(`div`, {
        className: `px-4 sm:px-6 py-4 border-b border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4`,
        children: [
          (0, A.jsxs)(`div`, {
            children: [
              (0, A.jsxs)(`div`, {
                className: `flex flex-wrap items-center gap-2 text-xs text-slate-400`,
                children: [
                  (0, A.jsxs)(`span`, {
                    className: `inline-flex items-center gap-1.5 text-emerald-400 font-semibold`,
                    children: [
                      (0, A.jsx)(ge, { className: `w-3.5 h-3.5` }),
                      (0, A.jsxs)(`span`, {
                        children: [`AO VIVO · `, _, ` membros ativos`],
                      }),
                    ],
                  }),
                  (0, A.jsx)(`span`, { "aria-hidden": `true`, children: `·` }),
                  (0, A.jsxs)(`span`, {
                    children: [`Ciclo `, r.cycleHourLabel],
                  }),
                  (0, A.jsx)(`span`, { "aria-hidden": `true`, children: `·` }),
                  (0, A.jsxs)(`span`, {
                    className: `inline-flex items-center gap-1 font-mono tabular-nums text-amber-300`,
                    children: [
                      (0, A.jsx)(ce, { className: `w-3.5 h-3.5` }),
                      `Reinicia em `,
                      formatCountdown(a),
                    ],
                  }),
                ],
              }),
              (0, A.jsx)(`h2`, {
                className: `font-display text-base sm:text-lg font-bold text-white mt-0.5`,
                children: `Área de Membros — Ganhos e Prejuízos Ao Vivo (Ciclo de 1h)`,
              }),
            ],
          }),
          (0, A.jsxs)(`div`, {
            className: `flex flex-wrap items-center gap-2 sm:gap-2.5`,
            children: [
              !t &&
                (0, A.jsxs)(A.Fragment, {
                  children: [
                    (0, A.jsxs)(`select`, {
                      value: l,
                      onChange: (e) => u(e.target.value),
                      className: `bg-[#090C12] border border-white/15 rounded-lg px-3 py-2 sm:py-1.5 text-xs text-white focus:outline-none focus:border-rose-500`,
                      children: [
                        (0, A.jsx)(`option`, {
                          value: `all`,
                          children: `Todas as casas`,
                        }),
                        e.map((e) =>
                          (0, A.jsx)(
                            `option`,
                            { value: e.id, children: e.name },
                            e.id,
                          ),
                        ),
                      ],
                    }),
                    (0, A.jsx)(`div`, {
                      className: `flex items-center gap-1 p-1 bg-[#090C12] border border-white/10 rounded-lg`,
                      children: [
                        [`all`, `Todos`],
                        [`win`, `Ganhos`],
                        [`loss`, `Prejuízos`],
                      ].map(([e, t]) =>
                        (0, A.jsx)(
                          `button`,
                          {
                            type: `button`,
                            onClick: () => c(e),
                            className: `px-2.5 py-1.5 sm:py-1 text-xs rounded-md transition-colors whitespace-nowrap ${s === e ? `bg-[#1A2233] text-white font-medium` : `text-slate-400 hover:text-slate-200`}`,
                            children: t,
                          },
                          e,
                        ),
                      ),
                    }),
                  ],
                }),
              (0, A.jsx)(`button`, {
                type: `button`,
                onClick: () => m((e) => !e),
                className: `inline-flex items-center gap-1.5 px-3 py-2 sm:py-1.5 text-xs font-medium border rounded-lg transition-colors whitespace-nowrap ${p ? `bg-emerald-500/10 border-emerald-500/35 text-emerald-300` : `bg-[#090C12] border-white/15 text-slate-300`}`,
                children: p
                  ? (0, A.jsxs)(A.Fragment, {
                      children: [
                        (0, A.jsx)(me, { className: `w-3.5 h-3.5` }),
                        (0, A.jsx)(`span`, { children: `Pausar Feed` }),
                      ],
                    })
                  : (0, A.jsxs)(A.Fragment, {
                      children: [
                        (0, A.jsx)(he, { className: `w-3.5 h-3.5` }),
                        (0, A.jsx)(`span`, { children: `Retomar Feed` }),
                      ],
                    }),
              }),
              (0, A.jsxs)(`button`, {
                type: `button`,
                onClick: y,
                className: `inline-flex items-center gap-1.5 px-3 py-2 sm:py-1.5 text-xs font-medium bg-[#090C12] hover:bg-[#1A2233] border border-white/15 text-slate-200 rounded-lg transition-colors whitespace-nowrap`,
                children: [
                  (0, A.jsx)(_e, { className: `w-3.5 h-3.5` }),
                  (0, A.jsx)(`span`, { children: `Ciclo 1h` }),
                ],
              }),
              t &&
                n &&
                (0, A.jsx)(`button`, {
                  type: `button`,
                  onClick: n,
                  className: `px-3 py-2 sm:py-1.5 text-xs font-semibold bg-rose-600 hover:bg-rose-500 text-white rounded-lg transition-colors whitespace-nowrap`,
                  children: `Ver Área Completa`,
                }),
            ],
          }),
        ],
      }),
      (0, A.jsxs)(`div`, {
        className: `grid grid-cols-2 lg:grid-cols-4 border-b border-white/10 divide-y lg:divide-y-0 lg:divide-x divide-white/10 bg-[#0D131F]`,
        children: [
          (0, A.jsxs)(`div`, {
            className: `px-4 sm:px-5 py-3.5`,
            children: [
              (0, A.jsx)(`div`, {
                className: `text-xs text-slate-400`,
                children: `Total Ganho na Hora`,
              }),
              (0, A.jsxs)(`div`, {
                className: `text-base sm:text-lg font-mono font-bold tabular-nums text-emerald-400 mt-0.5 flex items-center gap-1.5`,
                children: [
                  (0, A.jsx)(xe, { className: `w-4 h-4 shrink-0` }),
                  (0, A.jsxs)(`span`, {
                    children: [
                      `+`,
                      r.totalGainsKz.toLocaleString(`pt-AO`),
                      ` Kz`,
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, A.jsxs)(`div`, {
            className: `px-4 sm:px-5 py-3.5`,
            children: [
              (0, A.jsx)(`div`, {
                className: `text-xs text-slate-400`,
                children: `Total Prejuízo na Hora`,
              }),
              (0, A.jsxs)(`div`, {
                className: `text-base sm:text-lg font-mono font-bold tabular-nums text-rose-400 mt-0.5 flex items-center gap-1.5`,
                children: [
                  (0, A.jsx)(be, { className: `w-4 h-4 shrink-0` }),
                  (0, A.jsxs)(`span`, {
                    children: [
                      `-`,
                      r.totalLossesKz.toLocaleString(`pt-AO`),
                      ` Kz`,
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, A.jsxs)(`div`, {
            className: `px-4 sm:px-5 py-3.5`,
            children: [
              (0, A.jsx)(`div`, {
                className: `text-xs text-slate-400`,
                children: `Saldo Líquido (1h)`,
              }),
              (0, A.jsxs)(`div`, {
                className: `text-base sm:text-lg font-mono font-bold tabular-nums mt-0.5 ${r.netBalanceKz >= 0 ? `text-emerald-300` : `text-rose-300`}`,
                children: [
                  r.netBalanceKz >= 0 ? `+` : ``,
                  r.netBalanceKz.toLocaleString(`pt-AO`),
                  ` Kz`,
                ],
              }),
            ],
          }),
          (0, A.jsxs)(`div`, {
            className: `px-4 sm:px-5 py-3.5`,
            children: [
              (0, A.jsx)(`div`, {
                className: `text-xs text-slate-400`,
                children: `Taxa de Acerto dos Membros`,
              }),
              (0, A.jsxs)(`div`, {
                className: `text-base sm:text-lg font-mono font-bold tabular-nums text-white mt-0.5`,
                children: [r.winRatePercent, `%`],
              }),
            ],
          }),
        ],
      }),
      b.length > 0 &&
        (0, A.jsxs)(`div`, {
          className: `px-4 sm:px-6 py-4 border-b border-white/10 bg-[#0B101A]`,
          children: [
            (0, A.jsxs)(`div`, {
              className: `flex flex-wrap items-center justify-between gap-2 mb-3`,
              children: [
                (0, A.jsxs)(`div`, {
                  className: `flex items-center gap-2 text-xs font-semibold text-amber-300 uppercase tracking-wider`,
                  children: [
                    (0, A.jsx)(D, { className: `w-4 h-4` }),
                    (0, A.jsx)(`span`, { children: `Top Lucros da Hora` }),
                  ],
                }),
                (0, A.jsx)(`span`, {
                  className: `text-xs text-slate-400`,
                  children: `Maiores levantamentos confirmados neste ciclo`,
                }),
              ],
            }),
            (0, A.jsx)(`div`, {
              className: `grid grid-cols-1 md:grid-cols-3 gap-3`,
              children: b.map((e, t) =>
                (0, A.jsxs)(
                  `div`,
                  {
                    className: `bg-[#121927] border border-white/10 rounded-xl px-4 py-3 flex items-center justify-between gap-3`,
                    children: [
                      (0, A.jsxs)(`div`, {
                        className: `flex items-center gap-2.5 sm:gap-3 min-w-0`,
                        children: [
                          (0, A.jsxs)(`div`, {
                            className: `text-xs font-mono font-bold text-amber-400 shrink-0`,
                            children: [`#`, t + 1],
                          }),
                          (0, A.jsx)(BookmakerLogo, { id: e.bookmakerId, size: `sm` }),
                          (0, A.jsxs)(`div`, {
                            className: `min-w-0`,
                            children: [
                              (0, A.jsx)(`div`, {
                                className: `text-sm font-semibold text-white truncate`,
                                children: e.memberName,
                              }),
                              (0, A.jsxs)(`div`, {
                                className: `text-xs text-slate-400 truncate`,
                                children: [e.city, ` · `, e.bookmakerName],
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, A.jsxs)(`div`, {
                        className: `text-right shrink-0`,
                        children: [
                          (0, A.jsxs)(`div`, {
                            className: `text-sm font-mono font-bold tabular-nums text-emerald-400`,
                            children: [
                              `+`,
                              e.profitLossKz.toLocaleString(`pt-AO`),
                              ` Kz`,
                            ],
                          }),
                          (0, A.jsxs)(`div`, {
                            className: `text-xs font-mono tabular-nums text-rose-400`,
                            children: [e.multiplier.toFixed(2), `x`],
                          }),
                        ],
                      }),
                    ],
                  },
                  e.id,
                ),
              ),
            }),
          ],
        }),
      (0, A.jsx)(`div`, {
        className: `sm:hidden divide-y divide-white/10`,
        children: x.map((e) => {
          let t = e.id === h;
          return (0, A.jsxs)(
            `div`,
            {
              className: `p-4 space-y-2 ${t ? `bg-emerald-500/[0.07]` : ``}`,
              children: [
                (0, A.jsxs)(`div`, {
                  className: `flex items-center justify-between gap-2`,
                  children: [
                    (0, A.jsxs)(`div`, {
                      className: `min-w-0`,
                      children: [
                        (0, A.jsxs)(`div`, {
                          className: `text-sm font-medium text-white flex items-center gap-2 truncate`,
                          children: [
                            (0, A.jsx)(`span`, {
                              className: `truncate`,
                              children: e.memberName,
                            }),
                            t &&
                              (0, A.jsx)(`span`, {
                                className: `text-[10px] font-mono font-semibold text-emerald-400 shrink-0`,
                                children: `NOVO`,
                              }),
                          ],
                        }),
                        (0, A.jsx)(`div`, {
                          className: `text-xs text-slate-500`,
                          children: e.city,
                        }),
                      ],
                    }),
                    (0, A.jsxs)(`div`, {
                      className: `text-right shrink-0`,
                      children: [
                        (0, A.jsx)(`div`, {
                          className: `text-xs font-mono font-bold tabular-nums ${e.outcome === `win` ? `text-emerald-400` : `text-rose-400`}`,
                          children:
                            e.outcome === `win`
                              ? `+${e.profitLossKz.toLocaleString(`pt-AO`)} Kz`
                              : `${e.profitLossKz.toLocaleString(`pt-AO`)} Kz`,
                        }),
                        (0, A.jsx)(`div`, {
                          className: `text-[11px] font-mono tabular-nums text-slate-400`,
                          children: e.timeLabel,
                        }),
                      ],
                    }),
                  ],
                }),
                (0, A.jsxs)(`div`, {
                  className: `flex items-center justify-between gap-2 text-xs pt-1`,
                  children: [
                    (0, A.jsxs)(`div`, {
                      className: `flex items-center gap-2 min-w-0`,
                      children: [
                        (0, A.jsx)(BookmakerLogo, { id: e.bookmakerId, size: `sm` }),
                        (0, A.jsx)(`span`, {
                          className: `text-slate-300 truncate`,
                          children: e.bookmakerName,
                        }),
                      ],
                    }),
                    (0, A.jsxs)(`div`, {
                      className: `font-mono tabular-nums text-slate-300 shrink-0`,
                      children: [
                        e.stakeKz.toLocaleString(`pt-AO`),
                        ` Kz ·`,
                        ` `,
                        (0, A.jsxs)(`span`, {
                          className:
                            e.outcome === `win`
                              ? e.multiplier >= 5
                                ? `text-rose-400 font-semibold`
                                : `text-violet-300 font-semibold`
                              : `text-sky-300 font-semibold`,
                          children: [e.multiplier.toFixed(2), `x`],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            },
            e.id,
          );
        }),
      }),
      (0, A.jsx)(`div`, {
        className: `hidden sm:block overflow-x-auto`,
        children: (0, A.jsxs)(`table`, {
          className: `w-full text-left border-collapse text-sm`,
          children: [
            (0, A.jsx)(`thead`, {
              children: (0, A.jsxs)(`tr`, {
                className: `border-b border-white/10 text-xs text-slate-400 bg-[#090D16]`,
                children: [
                  (0, A.jsx)(`th`, {
                    className: `py-3 px-4 font-medium`,
                    children: `Membro`,
                  }),
                  (0, A.jsx)(`th`, {
                    className: `py-3 px-4 font-medium`,
                    children: `Casa de Apostas`,
                  }),
                  (0, A.jsx)(`th`, {
                    className: `py-3 px-4 font-medium text-right`,
                    children: `Entrada`,
                  }),
                  (0, A.jsx)(`th`, {
                    className: `py-3 px-4 font-medium text-right`,
                    children: `Vela`,
                  }),
                  (0, A.jsx)(`th`, {
                    className: `py-3 px-4 font-medium text-right`,
                    children: `Resultado (Kz)`,
                  }),
                  (0, A.jsx)(`th`, {
                    className: `py-3 px-4 font-medium text-right`,
                    children: `Hora`,
                  }),
                ],
              }),
            }),
            (0, A.jsx)(`tbody`, {
              className: `divide-y divide-white/5`,
              children: x.map((e) => {
                let t = e.id === h;
                return (0, A.jsxs)(
                  `tr`,
                  {
                    className: `transition-colors ${t ? `bg-emerald-500/[0.07]` : `hover:bg-white/[0.02]`}`,
                    children: [
                      (0, A.jsxs)(`td`, {
                        className: `py-3 px-4`,
                        children: [
                          (0, A.jsxs)(`div`, {
                            className: `font-medium text-white flex items-center gap-2`,
                            children: [
                              (0, A.jsx)(`span`, { children: e.memberName }),
                              t &&
                                (0, A.jsx)(`span`, {
                                  className: `text-[11px] font-mono font-semibold text-emerald-400`,
                                  children: `NOVO`,
                                }),
                            ],
                          }),
                          (0, A.jsx)(`div`, {
                            className: `text-xs text-slate-500`,
                            children: e.city,
                          }),
                        ],
                      }),
                      (0, A.jsx)(`td`, {
                        className: `py-3 px-4`,
                        children: (0, A.jsxs)(`div`, {
                          className: `flex items-center gap-2.5`,
                          children: [
                            (0, A.jsx)(BookmakerLogo, { id: e.bookmakerId, size: `sm` }),
                            (0, A.jsx)(`span`, {
                              className: `text-xs font-medium text-slate-200 whitespace-nowrap`,
                              children: e.bookmakerName,
                            }),
                          ],
                        }),
                      }),
                      (0, A.jsxs)(`td`, {
                        className: `py-3 px-4 text-right font-mono tabular-nums text-xs text-slate-300 whitespace-nowrap`,
                        children: [e.stakeKz.toLocaleString(`pt-AO`), ` Kz`],
                      }),
                      (0, A.jsx)(`td`, {
                        className: `py-3 px-4 text-right font-mono tabular-nums text-xs font-semibold whitespace-nowrap`,
                        children: (0, A.jsxs)(`span`, {
                          className:
                            e.outcome === `win`
                              ? e.multiplier >= 5
                                ? `text-rose-400`
                                : `text-violet-300`
                              : `text-sky-300`,
                          children: [e.multiplier.toFixed(2), `x`],
                        }),
                      }),
                      (0, A.jsx)(`td`, {
                        className: `py-3 px-4 text-right font-mono tabular-nums text-xs font-bold whitespace-nowrap`,
                        children:
                          e.outcome === `win`
                            ? (0, A.jsxs)(`span`, {
                                className: `text-emerald-400`,
                                children: [
                                  `+`,
                                  e.profitLossKz.toLocaleString(`pt-AO`),
                                  ` Kz · Ganho`,
                                ],
                              })
                            : (0, A.jsxs)(`span`, {
                                className: `text-rose-400`,
                                children: [
                                  e.profitLossKz.toLocaleString(`pt-AO`),
                                  ` Kz · Prejuízo`,
                                ],
                              }),
                      }),
                      (0, A.jsx)(`td`, {
                        className: `py-3 px-4 text-right font-mono tabular-nums text-xs text-slate-400 whitespace-nowrap`,
                        children: e.timeLabel,
                      }),
                    ],
                  },
                  e.id,
                );
              }),
            }),
          ],
        }),
      }),
    ],
  });
}
const RISK_PROFILES = [
    {
      id: `conservador`,
      label: `Conservador`,
      range: `1.40x – 2.00x`,
      detail: `Proteção alta e saídas rápidas`,
    },
    {
      id: `moderado`,
      label: `Moderado`,
      range: `2.00x – 3.50x`,
      detail: `Equilíbrio entre segurança e lucro`,
    },
    {
      id: `agressivo`,
      label: `Agressivo`,
      range: `3.50x – 10.0x+`,
      detail: `Busca de velas roxas e rosas`,
    },
  ];
function SignalSyncCard({
  bookmaker: e,
  accountId: t,
  isConnected: n,
  syncPhase: r = n ? `synced` : `idle`,
  syncStepText: i,
  selectedRiskProfile: a,
  loadingSignal: o = !1,
  latestSignal: s,
  onStartSync: c,
  onSelectStrategyAndSend: l,
  onGoToActivation: u,
}) {
  let d = n && r === `synced`,
    f = n && r === `syncing`,
    p = n && r === `idle`;
  return (0, A.jsxs)(`div`, {
    className: `bg-[#101622] border border-white/10 rounded-xl overflow-hidden h-full flex flex-col justify-between`,
    children: [
      (0, A.jsxs)(`div`, {
        className: `px-4 sm:px-6 py-3.5 sm:py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 bg-[#0C111B]`,
        children: [
          (0, A.jsxs)(`div`, {
            className: `flex items-center gap-3 min-w-0`,
            children: [
              (0, A.jsx)(BookmakerLogo, { id: e.id, size: `lg` }),
              (0, A.jsxs)(`div`, {
                className: `min-w-0`,
                children: [
                  (0, A.jsx)(`div`, {
                    className: `text-sm sm:text-base font-display font-bold text-white truncate`,
                    children: e.name,
                  }),
                  (0, A.jsxs)(`div`, {
                    className: `text-xs text-slate-400 font-mono truncate`,
                    children: [
                      `Conta: `,
                      (0, A.jsx)(`span`, {
                        className: `text-slate-200`,
                        children: t,
                      }),
                      ` ·`,
                      ` `,
                      e.domain,
                    ],
                  }),
                ],
              }),
            ],
          }),
          n
            ? f
              ? (0, A.jsxs)(`div`, {
                  className: `inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 text-amber-300 text-xs font-semibold whitespace-nowrap shrink-0`,
                  children: [
                    (0, A.jsx)(de, {
                      className: `w-4 h-4 text-amber-400 animate-spin`,
                    }),
                    (0, A.jsx)(`span`, { children: `A sincronizar...` }),
                  ],
                })
              : d
                ? (0, A.jsxs)(`div`, {
                    className: `inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-emerald-500/45 bg-emerald-500/15 text-emerald-300 text-xs font-semibold whitespace-nowrap shrink-0`,
                    children: [
                      (0, A.jsx)(se, { className: `w-4 h-4 text-emerald-400` }),
                      (0, A.jsxs)(`span`, {
                        children: [`Sincronizado com `, e.shortName],
                      }),
                    ],
                  })
                : (0, A.jsxs)(`div`, {
                    className: `inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/15 bg-white/[0.04] text-slate-300 text-xs font-semibold whitespace-nowrap shrink-0`,
                    children: [
                      (0, A.jsx)(ue, { className: `w-4 h-4 text-slate-400` }),
                      (0, A.jsx)(`span`, {
                        children: `Pronto para sincronizar`,
                      }),
                    ],
                  })
            : (0, A.jsxs)(`div`, {
                className: `inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-rose-500/35 bg-rose-500/10 text-rose-300 text-xs font-semibold whitespace-nowrap shrink-0`,
                children: [
                  (0, A.jsx)(Se, { className: `w-4 h-4 text-rose-400` }),
                  (0, A.jsx)(`span`, { children: `Desconectado` }),
                ],
              }),
        ],
      }),
      (0, A.jsx)(`div`, {
        className: `p-4 sm:p-6 space-y-5 sm:space-y-6 flex-1 flex flex-col justify-between`,
        children: n
          ? (0, A.jsxs)(A.Fragment, {
              children: [
                (0, A.jsxs)(`div`, {
                  className: `space-y-5`,
                  children: [
                    (0, A.jsx)(`div`, {
                      className: `relative rounded-xl border p-4 sm:p-5 overflow-hidden transition-colors duration-300 ${d ? `border-emerald-500/40 bg-gradient-to-br from-emerald-500/[0.09] via-[#0B121D] to-emerald-950/20` : f ? `border-amber-500/35 bg-gradient-to-br from-amber-500/[0.07] via-[#0B121D] to-[#0E1523]` : `border-white/10 bg-[#0A0F19]`}`,
                      children: (0, A.jsxs)(`div`, {
                        className: `grid grid-cols-1 sm:grid-cols-[auto_1fr_auto] items-center gap-4 sm:gap-5`,
                        children: [
                          (0, A.jsxs)(`div`, {
                            className: `flex items-center gap-3 min-w-0`,
                            children: [
                              (0, A.jsx)(`div`, {
                                className: `w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 transition-colors duration-300 ${d ? `bg-emerald-500/15 border-emerald-400/50 text-emerald-300` : f ? `bg-amber-500/15 border-amber-400/50 text-amber-300` : `bg-[#121A2A] border-white/15 text-rose-400`}`,
                                children: (0, A.jsx)(ge, {
                                  className: `w-5 h-5`,
                                }),
                              }),
                              (0, A.jsxs)(`div`, {
                                className: `min-w-0`,
                                children: [
                                  (0, A.jsx)(`div`, {
                                    className: `text-xs text-slate-400`,
                                    children: `Motor de Sinais`,
                                  }),
                                  (0, A.jsx)(`div`, {
                                    className: `text-sm font-display font-bold text-white truncate`,
                                    children: `AviatorBot AO`,
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, A.jsxs)(`div`, {
                            className: `flex flex-col items-center justify-center gap-2 py-1`,
                            children: [
                              (0, A.jsxs)(`div`, {
                                className: `relative w-full h-7 flex items-center`,
                                children: [
                                  (0, A.jsx)(`div`, {
                                    className: `w-full h-[2px] rounded-full transition-colors duration-300 ${d ? `bg-emerald-500/40` : f ? `bg-amber-500/30` : `bg-white/10`}`,
                                  }),
                                  (f || d) &&
                                    (0, A.jsx)(X.div, {
                                      initial: { x: `-20%`, opacity: 0 },
                                      animate: {
                                        x: `110%`,
                                        opacity: [0, 1, 1, 0],
                                      },
                                      transition: {
                                        duration: f ? 1.05 : 1.9,
                                        repeat: 1 / 0,
                                        ease: `easeInOut`,
                                      },
                                      className: `absolute left-0 h-1 w-16 rounded-full blur-[1px] ${d ? `bg-gradient-to-r from-transparent via-emerald-400 to-transparent` : `bg-gradient-to-r from-transparent via-amber-400 to-transparent`}`,
                                    }),
                                  (0, A.jsx)(`div`, {
                                    className: `absolute inset-0 flex items-center justify-center`,
                                    children: (0, A.jsx)(vl, {
                                      mode: `wait`,
                                      children: d
                                        ? (0, A.jsxs)(
                                            X.div,
                                            {
                                              initial: {
                                                scale: 0.7,
                                                opacity: 0,
                                              },
                                              animate: { scale: 1, opacity: 1 },
                                              exit: { scale: 0.8, opacity: 0 },
                                              transition: { duration: 0.25 },
                                              className: `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500 text-[#04140D] text-[11px] font-bold shadow-md`,
                                              children: [
                                                (0, A.jsx)(se, {
                                                  className: `w-3.5 h-3.5`,
                                                }),
                                                (0, A.jsx)(`span`, {
                                                  className: `whitespace-nowrap`,
                                                  children: `Ligação Ativa`,
                                                }),
                                              ],
                                            },
                                            `synced-node`,
                                          )
                                        : f
                                          ? (0, A.jsxs)(
                                              X.div,
                                              {
                                                initial: {
                                                  scale: 0.8,
                                                  opacity: 0,
                                                },
                                                animate: {
                                                  scale: 1,
                                                  opacity: 1,
                                                },
                                                exit: {
                                                  scale: 0.8,
                                                  opacity: 0,
                                                },
                                                transition: { duration: 0.2 },
                                                className: `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/20 border border-amber-400/50 text-amber-200 text-[11px] font-semibold`,
                                                children: [
                                                  (0, A.jsx)(de, {
                                                    className: `w-3 h-3 animate-spin`,
                                                  }),
                                                  (0, A.jsx)(`span`, {
                                                    className: `whitespace-nowrap`,
                                                    children: `A ligar...`,
                                                  }),
                                                ],
                                              },
                                              `syncing-node`,
                                            )
                                          : (0, A.jsxs)(
                                              X.div,
                                              {
                                                initial: { opacity: 0 },
                                                animate: { opacity: 1 },
                                                exit: { opacity: 0 },
                                                className: `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#121A2A] border border-white/15 text-slate-300 text-[11px] font-medium`,
                                                children: [
                                                  (0, A.jsx)(ue, {
                                                    className: `w-3 h-3`,
                                                  }),
                                                  (0, A.jsx)(`span`, {
                                                    className: `whitespace-nowrap`,
                                                    children: `Aguardar Sincronização`,
                                                  }),
                                                ],
                                              },
                                              `idle-node`,
                                            ),
                                    }),
                                  }),
                                ],
                              }),
                              (0, A.jsx)(`div`, {
                                className: `text-[11px] text-center font-medium min-h-[16px]`,
                                children: f
                                  ? (0, A.jsx)(`span`, {
                                      className: `text-amber-300`,
                                      children:
                                        i ||
                                        `A sincronizar com ${e.shortName}...`,
                                    })
                                  : d
                                    ? (0, A.jsxs)(`span`, {
                                        className: `text-emerald-300`,
                                        children: [
                                          `Conectado em direto ao Aviator da `,
                                          e.shortName,
                                        ],
                                      })
                                    : (0, A.jsxs)(`span`, {
                                        className: `text-slate-400`,
                                        children: [
                                          `Clique em Sincronizar para ligar o bot à `,
                                          e.shortName,
                                        ],
                                      }),
                              }),
                            ],
                          }),
                          (0, A.jsxs)(`div`, {
                            className: `flex items-center gap-3 min-w-0 sm:justify-end`,
                            children: [
                              (0, A.jsxs)(`div`, {
                                className: `min-w-0 sm:text-right order-2 sm:order-1`,
                                children: [
                                  (0, A.jsx)(`div`, {
                                    className: `text-xs text-slate-400`,
                                    children: `Casa de Apostas`,
                                  }),
                                  (0, A.jsx)(`div`, {
                                    className: `text-sm font-display font-bold text-white truncate`,
                                    children: e.shortName,
                                  }),
                                ],
                              }),
                              (0, A.jsx)(X.div, {
                                animate: d
                                  ? { scale: [1, 1.05, 1] }
                                  : { scale: 1 },
                                transition: { duration: 0.45 },
                                className: `relative rounded-xl p-0.5 order-1 sm:order-2 transition-colors duration-300 ${d ? `ring-2 ring-emerald-400/70` : f ? `ring-2 ring-amber-400/50` : `ring-1 ring-white/10`}`,
                                children: (0, A.jsx)(BookmakerLogo, {
                                  id: e.id,
                                  size: `lg`,
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                    (0, A.jsx)(vl, {
                      mode: `wait`,
                      children: d
                        ? (0, A.jsxs)(
                            X.div,
                            {
                              initial: { opacity: 0, y: 8 },
                              animate: { opacity: 1, y: 0 },
                              exit: { opacity: 0, y: -6 },
                              transition: { duration: 0.25 },
                              className: `border border-emerald-500/35 bg-emerald-500/[0.08] rounded-xl p-4 sm:p-5 space-y-4`,
                              children: [
                                (0, A.jsxs)(`div`, {
                                  className: `flex items-start gap-3`,
                                  children: [
                                    (0, A.jsx)(ye, {
                                      className: `w-5 h-5 text-emerald-400 shrink-0 mt-0.5`,
                                    }),
                                    (0, A.jsxs)(`div`, {
                                      className: `space-y-1 min-w-0`,
                                      children: [
                                        (0, A.jsxs)(`div`, {
                                          className: `text-sm font-display font-bold text-emerald-300`,
                                          children: [
                                            `Sincronizado com a sua casa de apostas · `,
                                            e.name,
                                          ],
                                        }),
                                        (0, A.jsxs)(`p`, {
                                          className: `text-xs text-slate-200 leading-relaxed`,
                                          children: [
                                            `O bot agora está sincronizado com a sua casa de apostas. Selecione`,
                                            ` `,
                                            (0, A.jsx)(`strong`, {
                                              className: `text-white`,
                                              children: `Conservador`,
                                            }),
                                            `,`,
                                            ` `,
                                            (0, A.jsx)(`strong`, {
                                              className: `text-white`,
                                              children: `Moderado`,
                                            }),
                                            ` ou`,
                                            ` `,
                                            (0, A.jsx)(`strong`, {
                                              className: `text-white`,
                                              children: `Agressivo`,
                                            }),
                                            ` para começar a receber sinais diretos da `,
                                            e.shortName,
                                            `.`,
                                          ],
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                l &&
                                  (0, A.jsx)(`div`, {
                                    className: `grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1`,
                                    children: RISK_PROFILES.map((e) => {
                                      let t = a === e.id;
                                      return (0, A.jsxs)(
                                        `button`,
                                        {
                                          type: `button`,
                                          disabled: o,
                                          onClick: () => l(e.id),
                                          className: `text-left rounded-lg border px-3.5 py-3 min-h-[44px] transition-all flex flex-col justify-between gap-1 disabled:opacity-60 ${t ? `bg-emerald-500/20 border-emerald-400 text-white` : `bg-[#090D16] border-white/15 text-slate-300 hover:border-emerald-400/50 hover:text-white`}`,
                                          children: [
                                            (0, A.jsxs)(`div`, {
                                              className: `flex items-center justify-between gap-2`,
                                              children: [
                                                (0, A.jsx)(`span`, {
                                                  className: `text-xs font-bold whitespace-nowrap`,
                                                  children: e.label,
                                                }),
                                                (0, A.jsx)(`span`, {
                                                  className: `text-[11px] font-mono tabular-nums text-emerald-300 whitespace-nowrap`,
                                                  children: e.range,
                                                }),
                                              ],
                                            }),
                                            (0, A.jsx)(`div`, {
                                              className: `text-[11px] text-slate-400 leading-snug`,
                                              children: e.detail,
                                            }),
                                          ],
                                        },
                                        e.id,
                                      );
                                    }),
                                  }),
                              ],
                            },
                            `synced-banner`,
                          )
                        : f
                          ? (0, A.jsxs)(
                              X.div,
                              {
                                initial: { opacity: 0, y: 6 },
                                animate: { opacity: 1, y: 0 },
                                exit: { opacity: 0 },
                                className: `border border-amber-500/30 bg-amber-500/[0.06] rounded-xl p-4 sm:p-5 flex items-center gap-3`,
                                children: [
                                  (0, A.jsx)(de, {
                                    className: `w-5 h-5 text-amber-400 animate-spin shrink-0`,
                                  }),
                                  (0, A.jsxs)(`div`, {
                                    children: [
                                      (0, A.jsxs)(`div`, {
                                        className: `text-sm font-semibold text-white`,
                                        children: [
                                          `A sincronizar com a `,
                                          e.name,
                                          `...`,
                                        ],
                                      }),
                                      (0, A.jsx)(`p`, {
                                        className: `text-xs text-slate-300 mt-0.5`,
                                        children:
                                          i ||
                                          `A estabelecer ligação direta com a janela do Aviator na sua conta.`,
                                      }),
                                    ],
                                  }),
                                ],
                              },
                              `syncing-banner`,
                            )
                          : p &&
                            (0, A.jsxs)(
                              X.div,
                              {
                                initial: { opacity: 0 },
                                animate: { opacity: 1 },
                                className: `border border-white/10 bg-[#0A0F19] rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4`,
                                children: [
                                  (0, A.jsxs)(`div`, {
                                    className: `space-y-1`,
                                    children: [
                                      (0, A.jsxs)(`div`, {
                                        className: `text-sm font-semibold text-white`,
                                        children: [
                                          `Ligação pronta para a `,
                                          e.shortName,
                                        ],
                                      }),
                                      (0, A.jsxs)(`p`, {
                                        className: `text-xs text-slate-400 leading-relaxed`,
                                        children: [
                                          `Abra o Aviator na `,
                                          e.name,
                                          ` e clique em`,
                                          ` `,
                                          (0, A.jsx)(`strong`, {
                                            className: `text-slate-200`,
                                            children: `Sincronizar`,
                                          }),
                                          ` para conectar o bot à sua casa de apostas.`,
                                        ],
                                      }),
                                    ],
                                  }),
                                  c &&
                                    (0, A.jsxs)(`button`, {
                                      type: `button`,
                                      onClick: c,
                                      className: `inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] sm:min-h-0 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0`,
                                      children: [
                                        (0, A.jsx)(ue, {
                                          className: `w-4 h-4`,
                                        }),
                                        (0, A.jsx)(`span`, {
                                          children: `Sincronizar Agora`,
                                        }),
                                      ],
                                    }),
                                ],
                              },
                              `idle-banner`,
                            ),
                    }),
                  ],
                }),
                (0, A.jsxs)(`div`, {
                  className: `grid grid-cols-1 min-[420px]:grid-cols-3 gap-3 sm:gap-4`,
                  children: [
                    (0, A.jsxs)(`div`, {
                      className: `bg-[#090D16] border border-white/10 rounded-lg p-3.5 sm:p-4`,
                      children: [
                        (0, A.jsx)(`div`, {
                          className: `text-xs text-slate-400`,
                          children: `Retorno (RTP)`,
                        }),
                        (0, A.jsx)(`div`, {
                          className: `text-lg sm:text-xl font-mono font-bold tabular-nums text-white mt-1`,
                          children: e.rtp,
                        }),
                      ],
                    }),
                    (0, A.jsxs)(`div`, {
                      className: `bg-[#090D16] border border-white/10 rounded-lg p-3.5 sm:p-4`,
                      children: [
                        (0, A.jsx)(`div`, {
                          className: `text-xs text-slate-400`,
                          children: `Volatilidade Atual`,
                        }),
                        (0, A.jsx)(`div`, {
                          className: `text-lg sm:text-xl font-display font-bold text-amber-300 mt-1`,
                          children: e.volatility,
                        }),
                      ],
                    }),
                    (0, A.jsxs)(`div`, {
                      className: `bg-[#090D16] border border-white/10 rounded-lg p-3.5 sm:p-4`,
                      children: [
                        (0, A.jsx)(`div`, {
                          className: `text-xs text-slate-400`,
                          children: `Janela Detetada`,
                        }),
                        (0, A.jsx)(`div`, {
                          className: `text-sm font-semibold text-emerald-300 mt-1`,
                          children: e.activeWindow,
                        }),
                      ],
                    }),
                  ],
                }),
                s &&
                  d &&
                  (0, A.jsxs)(`div`, {
                    className: `bg-[#090D16] border border-emerald-500/20 rounded-xl p-4 sm:p-5 space-y-3`,
                    children: [
                      (0, A.jsxs)(`div`, {
                        className: `flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3`,
                        children: [
                          (0, A.jsxs)(`div`, {
                            className: `inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400`,
                            children: [
                              (0, A.jsx)(xe, { className: `w-3.5 h-3.5` }),
                              (0, A.jsxs)(`span`, {
                                children: [
                                  `Sinal Direto Ativo (`,
                                  s.bookmakerName,
                                  ` ·`,
                                  ` `,
                                  (0, A.jsx)(`span`, {
                                    className: `capitalize`,
                                    children: s.riskProfile,
                                  }),
                                  `)`,
                                ],
                              }),
                            ],
                          }),
                          (0, A.jsxs)(`div`, {
                            className: `text-xs font-mono tabular-nums text-emerald-400 font-semibold`,
                            children: [s.confidence, `% confiança`],
                          }),
                        ],
                      }),
                      (0, A.jsx)(`div`, {
                        className: `text-sm font-semibold text-white`,
                        children: s.entryCondition,
                      }),
                      (0, A.jsxs)(`div`, {
                        className: `grid grid-cols-1 min-[380px]:grid-cols-3 gap-2.5 sm:gap-3 text-xs pt-1`,
                        children: [
                          (0, A.jsxs)(`div`, {
                            children: [
                              (0, A.jsx)(`span`, {
                                className: `text-slate-400`,
                                children: `Proteção: `,
                              }),
                              (0, A.jsxs)(`span`, {
                                className: `font-mono font-bold text-sky-300 tabular-nums`,
                                children: [s.protectionCashout.toFixed(2), `x`],
                              }),
                            ],
                          }),
                          (0, A.jsxs)(`div`, {
                            children: [
                              (0, A.jsx)(`span`, {
                                className: `text-slate-400`,
                                children: `Alvo: `,
                              }),
                              (0, A.jsxs)(`span`, {
                                className: `font-mono font-bold text-emerald-400 tabular-nums`,
                                children: [s.targetMultiplier.toFixed(2), `x`],
                              }),
                            ],
                          }),
                          (0, A.jsxs)(`div`, {
                            children: [
                              (0, A.jsx)(`span`, {
                                className: `text-slate-400`,
                                children: `Vela Alta: `,
                              }),
                              (0, A.jsxs)(`span`, {
                                className: `font-mono font-bold text-rose-400 tabular-nums`,
                                children: [s.highTarget.toFixed(2), `x`],
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
              ],
            })
          : (0, A.jsxs)(`div`, {
              className: `border border-rose-500/25 bg-rose-500/5 rounded-xl p-6 space-y-5`,
              children: [
                (0, A.jsxs)(`div`, {
                  className: `flex items-start gap-3`,
                  children: [
                    (0, A.jsx)(Se, {
                      className: `w-5 h-5 text-rose-400 shrink-0 mt-0.5`,
                    }),
                    (0, A.jsxs)(`div`, {
                      className: `space-y-1.5`,
                      children: [
                        (0, A.jsxs)(`h3`, {
                          className: `text-base font-display font-bold text-white`,
                          children: [`Bot Desconectado da `, e.shortName],
                        }),
                        (0, A.jsxs)(`p`, {
                          className: `text-xs text-slate-300 leading-relaxed max-w-xl`,
                          children: [
                            `A sua conta (`,
                            (0, A.jsx)(`span`, {
                              className: `font-mono text-white`,
                              children: t,
                            }),
                            `) ainda não possui um código de acesso ativo. Sem o código, o bot permanece `,
                            (0, A.jsx)(`strong`, { children: `Desconectado` }),
                            ` e não sincroniza entradas ao vivo com o seu Aviator.`,
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, A.jsxs)(`div`, {
                  className: `grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs`,
                  children: [
                    (0, A.jsxs)(`div`, {
                      className: `bg-[#090D16] border border-white/10 rounded-lg p-3.5`,
                      children: [
                        (0, A.jsx)(`div`, {
                          className: `text-slate-400`,
                          children: `Estado atual`,
                        }),
                        (0, A.jsx)(`div`, {
                          className: `font-mono font-bold text-rose-400 mt-1`,
                          children: `DESCONECTADO`,
                        }),
                      ],
                    }),
                    (0, A.jsxs)(`div`, {
                      className: `bg-[#090D16] border border-white/10 rounded-lg p-3.5`,
                      children: [
                        (0, A.jsx)(`div`, {
                          className: `text-slate-400`,
                          children: `Casa selecionada`,
                        }),
                        (0, A.jsx)(`div`, {
                          className: `font-semibold text-white mt-1 truncate`,
                          children: e.name,
                        }),
                      ],
                    }),
                    (0, A.jsxs)(`div`, {
                      className: `bg-[#090D16] border border-white/10 rounded-lg p-3.5`,
                      children: [
                        (0, A.jsx)(`div`, {
                          className: `text-slate-400`,
                          children: `Ação necessária`,
                        }),
                        (0, A.jsx)(`div`, {
                          className: `font-semibold text-amber-300 mt-1`,
                          children: `Inserir Código de Acesso`,
                        }),
                      ],
                    }),
                  ],
                }),
                u &&
                  (0, A.jsxs)(`button`, {
                    type: `button`,
                    onClick: u,
                    className: `inline-flex items-center gap-2 px-5 py-2.5 bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold rounded-lg transition-colors`,
                    children: [
                      (0, A.jsx)(le, { className: `w-4 h-4` }),
                      (0, A.jsx)(`span`, {
                        children: `Inserir Código de Acesso para Conectar`,
                      }),
                    ],
                  }),
              ],
            }),
      }),
    ],
  });
}
function OperationalPanel({
  token: e,
  user: t,
  bookmakers: n,
  selectedBookmakerId: r,
  onSelectBookmaker: i,
  autoNotify: a,
  onToggleAutoNotify: o,
  onSignalGenerated: s,
  onSignalSettled: c,
}) {
  let [l, u] = (0, T.useState)(`moderado`),
    [d, f] = (0, T.useState)(25e3),
    [p, m] = (0, T.useState)(`idle`),
    [h, g] = (0, T.useState)(``),
    [_, v] = (0, T.useState)(!1),
    [y, b] = (0, T.useState)(``),
    [x, S] = (0, T.useState)(null),
    [ee, C] = (0, T.useState)(null),
    [w, te] = (0, T.useState)(!1),
    [ne, E] = (0, T.useState)(`2.10`),
    re = (0, T.useRef)([]),
    D = n.find((e) => e.id === r) || n[0];
  function ie() {
    for (let e of re.current) window.clearTimeout(e);
    re.current = [];
  }
  (0, T.useEffect)(() => () => ie(), []);
  function ce(e) {
    (ie(), m(`idle`), g(``), S(null), C(null), b(``), i(e));
  }
  function le() {
    if (p === `syncing`) return;
    (ie(), b(``), m(`syncing`), g(`A localizar servidor da ${D.shortName}...`));
    let e = window.setTimeout(() => {
        g(`A autenticar conta ${t.bookmakerAccountId} em ${D.domain}...`);
      }, 650),
      n = window.setTimeout(() => {
        g(`A calibrar leitura direta de velas na ${D.shortName}...`);
      }, 1300),
      r = window.setTimeout(() => {
        (m(`synced`), g(``));
      }, 1950);
    re.current = [e, n, r];
  }
  async function fe(t) {
    (b(``), v(!0));
    try {
      let n = await fetch(`/api/ai/predict`, {
          method: `POST`,
          headers: {
            "Content-Type": `application/json`,
            Authorization: `Bearer ${e}`,
          },
          body: JSON.stringify({
            bookmakerId: D.id,
            riskProfile: t,
            bankrollKz: d,
          }),
        }),
        r = await n.json();
      if (!n.ok) {
        b(r.error || r.message || `Erro ao receber sinal direto da casa.`);
        return;
      }
      (S(r.signal), C(r.recommendedStakeKz), s(r.signal));
    } catch {
      b(`Erro de comunicação ao receber sinal direto da casa de apostas.`);
    } finally {
      v(!1);
    }
  }
  function pe(e) {
    (u(e), p === `synced` && fe(e));
  }
  async function me(t) {
    if ((t.preventDefault(), !x)) return;
    let n = Number(ne);
    if (!Number.isFinite(n) || n < 1)
      b(`Informe um multiplicador válido (mínimo 1.00).`);
    else {
      te(!0);
      try {
        let t = await fetch(`/api/signals/${x.id}/settle`, {
            method: `POST`,
            headers: {
              "Content-Type": `application/json`,
              Authorization: `Bearer ${e}`,
            },
            body: JSON.stringify({ actualMultiplier: n }),
          }),
          r = await t.json();
        t.ok && r.signal && (S(r.signal), c(r.signal));
      } finally {
        te(!1);
      }
    }
  }
  return (0, A.jsxs)(`div`, {
    className: `space-y-6`,
    children: [
      (0, A.jsx)(`div`, {
        className: `flex items-center gap-2 overflow-x-auto pb-1`,
        children: n.map((e) => {
          let t = e.id === D.id;
          return (0, A.jsxs)(
            `button`,
            {
              type: `button`,
              onClick: () => ce(e.id),
              className: `inline-flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${t ? `bg-[#161E2E] border-emerald-500 text-white` : `bg-[#101622] border-white/10 text-slate-400 hover:text-white hover:border-white/25`}`,
              children: [
                (0, A.jsx)(BookmakerLogo, { id: e.id, size: `sm` }),
                (0, A.jsx)(`span`, { children: e.shortName }),
              ],
            },
            e.id,
          );
        }),
      }),
      (0, A.jsxs)(`div`, {
        className: `bg-[#101622] border border-white/10 rounded-xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-end justify-between gap-4`,
        children: [
          (0, A.jsxs)(`div`, {
            className: `grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1`,
            children: [
              (0, A.jsxs)(`div`, {
                children: [
                  (0, A.jsxs)(`label`, {
                    className: `block text-xs font-medium text-slate-400 mb-1.5`,
                    children: [
                      `Perfil de Estratégia`,
                      ` `,
                      p === `synced` &&
                        (0, A.jsx)(`span`, {
                          className: `text-emerald-400`,
                          children: `· Clique para receber sinal`,
                        }),
                    ],
                  }),
                  (0, A.jsx)(`div`, {
                    className: `flex items-center gap-1 p-1 bg-[#080B11] border border-white/10 rounded-lg`,
                    children: [`conservador`, `moderado`, `agressivo`].map(
                      (e) =>
                        (0, A.jsx)(
                          `button`,
                          {
                            type: `button`,
                            disabled: _,
                            onClick: () => pe(e),
                            className: `flex-1 py-2 sm:py-1.5 px-2 text-xs font-medium rounded-md capitalize transition-colors whitespace-nowrap disabled:opacity-60 ${l === e ? (p === `synced` ? `bg-emerald-600 text-white font-semibold` : `bg-[#1A2233] text-white`) : `text-slate-400 hover:text-slate-200`}`,
                            children: e,
                          },
                          e,
                        ),
                    ),
                  }),
                ],
              }),
              (0, A.jsxs)(`div`, {
                children: [
                  (0, A.jsx)(`label`, {
                    className: `block text-xs font-medium text-slate-400 mb-1.5`,
                    children: `Banca Atual (Kz)`,
                  }),
                  (0, A.jsx)(`input`, {
                    type: `number`,
                    min: 500,
                    step: 500,
                    value: d,
                    onChange: (e) =>
                      f(Math.max(500, Number(e.target.value) || 500)),
                    className: `w-full bg-[#080B11] border border-white/15 rounded-lg px-3 py-2 min-h-[42px] sm:min-h-0 text-sm font-mono tabular-nums text-white focus:outline-none focus:border-emerald-500`,
                  }),
                ],
              }),
            ],
          }),
          (0, A.jsxs)(`div`, {
            className: `flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 shrink-0`,
            children: [
              (0, A.jsxs)(`button`, {
                type: `button`,
                onClick: o,
                className: `inline-flex items-center justify-center gap-2 px-3.5 py-2.5 min-h-[44px] sm:min-h-0 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${a ? `border-emerald-500/40 bg-emerald-500/10 text-emerald-300` : `border-white/15 bg-[#080B11] text-slate-400 hover:text-white`}`,
                children: [
                  a
                    ? (0, A.jsx)(oe, { className: `w-4 h-4` })
                    : (0, A.jsx)(ae, { className: `w-4 h-4` }),
                  (0, A.jsx)(`span`, {
                    children: a ? `Alertas Ativos` : `Alertas Pausados`,
                  }),
                ],
              }),
              p === `synced`
                ? (0, A.jsxs)(`button`, {
                    type: `button`,
                    onClick: () => fe(l),
                    disabled: _,
                    className: `inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] sm:min-h-0 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap`,
                    children: [
                      _
                        ? (0, A.jsx)(de, { className: `w-4 h-4 animate-spin` })
                        : (0, A.jsx)(_e, { className: `w-4 h-4` }),
                      (0, A.jsx)(`span`, {
                        children: _
                          ? `A receber sinal...`
                          : `Receber Sinal (${l})`,
                      }),
                    ],
                  })
                : (0, A.jsxs)(`button`, {
                    type: `button`,
                    onClick: le,
                    disabled: p === `syncing`,
                    className: `inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] sm:min-h-0 bg-rose-600 hover:bg-rose-500 disabled:opacity-70 text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap`,
                    children: [
                      p === `syncing`
                        ? (0, A.jsx)(de, { className: `w-4 h-4 animate-spin` })
                        : (0, A.jsx)(ue, { className: `w-4 h-4` }),
                      (0, A.jsx)(`span`, {
                        children:
                          p === `syncing`
                            ? `A sincronizar...`
                            : `Sincronizar com ${D.shortName}`,
                      }),
                    ],
                  }),
            ],
          }),
        ],
      }),
      y &&
        (0, A.jsx)(`div`, {
          className: `border border-rose-500/30 bg-rose-500/10 text-rose-300 text-sm px-4 py-3 rounded-lg`,
          children: y,
        }),
      (0, A.jsxs)(`div`, {
        className: `grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch`,
        children: [
          (0, A.jsx)(`div`, {
            className: `lg:col-span-7`,
            children: (0,A.jsx)(SignalSyncCard, {
              bookmaker: D,
              accountId: t.bookmakerAccountId,
              isConnected: !0,
              syncPhase: p,
              syncStepText: h,
              selectedRiskProfile: l,
              loadingSignal: _,
              latestSignal: x,
              onStartSync: le,
              onSelectStrategyAndSend: pe,
            }),
          }),
          (0, A.jsx)(`div`, {
            className: `lg:col-span-5 bg-[#101622] border border-white/10 rounded-xl p-4 sm:p-6 flex flex-col justify-between gap-5`,
            children: _
              ? (0, A.jsxs)(`div`, {
                  className: `flex-1 flex flex-col items-center justify-center text-center py-10 space-y-4`,
                  children: [
                    (0, A.jsx)(`div`, {
                      className: `w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400`,
                      children: (0, A.jsx)(de, {
                        className: `w-6 h-6 animate-spin`,
                      }),
                    }),
                    (0, A.jsxs)(`div`, {
                      className: `space-y-1.5 max-w-xs`,
                      children: [
                        (0, A.jsxs)(`h3`, {
                          className: `font-display text-base font-bold text-white`,
                          children: [`A ler sinal direto da `, D.shortName],
                        }),
                        (0, A.jsxs)(`p`, {
                          className: `text-xs text-slate-400 leading-relaxed`,
                          children: [
                            `Perfil `,
                            (0, A.jsx)(`span`, {
                              className: `capitalize text-emerald-300 font-semibold`,
                              children: l,
                            }),
                            ` ativo. A calcular proteção, alvo principal e gestão da banca.`,
                          ],
                        }),
                      ],
                    }),
                  ],
                })
              : x && p === `synced`
                ? (0, A.jsxs)(A.Fragment, {
                    children: [
                      (0, A.jsxs)(`div`, {
                        className: `space-y-4`,
                        children: [
                          (0, A.jsxs)(`div`, {
                            className: `flex items-center justify-between gap-2 border-b border-white/10 pb-3`,
                            children: [
                              (0, A.jsxs)(`div`, {
                                className: `flex items-center gap-3 min-w-0`,
                                children: [
                                  (0, A.jsx)(BookmakerLogo, {
                                    id: x.bookmakerId,
                                    size: `md`,
                                  }),
                                  (0, A.jsxs)(`div`, {
                                    className: `min-w-0`,
                                    children: [
                                      (0, A.jsxs)(`div`, {
                                        className: `text-xs text-emerald-400 font-medium truncate`,
                                        children: [
                                          `Sinal Direto · `,
                                          x.bookmakerName,
                                          ` ·`,
                                          ` `,
                                          (0, A.jsx)(`span`, {
                                            className: `capitalize`,
                                            children: x.riskProfile,
                                          }),
                                        ],
                                      }),
                                      (0, A.jsx)(`h3`, {
                                        className: `font-display text-sm sm:text-base font-bold text-white mt-0.5 leading-snug`,
                                        children: x.entryCondition,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              (0, A.jsxs)(`div`, {
                                className: `text-right shrink-0`,
                                children: [
                                  (0, A.jsx)(`div`, {
                                    className: `text-xs text-slate-400`,
                                    children: `Confiança`,
                                  }),
                                  (0, A.jsxs)(`div`, {
                                    className: `text-lg sm:text-xl font-mono font-bold tabular-nums text-emerald-400`,
                                    children: [x.confidence, `%`],
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, A.jsxs)(`div`, {
                            className: `grid grid-cols-1 min-[380px]:grid-cols-3 gap-2.5 sm:gap-3`,
                            children: [
                              (0, A.jsxs)(`div`, {
                                className: `bg-[#080B11] border border-white/10 rounded-lg p-3`,
                                children: [
                                  (0, A.jsx)(`div`, {
                                    className: `text-xs text-slate-400`,
                                    children: `Proteção (1ª)`,
                                  }),
                                  (0, A.jsxs)(`div`, {
                                    className: `text-base sm:text-lg font-mono font-bold tabular-nums text-sky-300 mt-0.5`,
                                    children: [
                                      x.protectionCashout.toFixed(2),
                                      `x`,
                                    ],
                                  }),
                                ],
                              }),
                              (0, A.jsxs)(`div`, {
                                className: `bg-[#080B11] border border-white/10 rounded-lg p-3`,
                                children: [
                                  (0, A.jsx)(`div`, {
                                    className: `text-xs text-slate-400`,
                                    children: `Alvo Principal`,
                                  }),
                                  (0, A.jsxs)(`div`, {
                                    className: `text-base sm:text-lg font-mono font-bold tabular-nums text-emerald-400 mt-0.5`,
                                    children: [
                                      x.targetMultiplier.toFixed(2),
                                      `x`,
                                    ],
                                  }),
                                ],
                              }),
                              (0, A.jsxs)(`div`, {
                                className: `bg-[#080B11] border border-white/10 rounded-lg p-3`,
                                children: [
                                  (0, A.jsx)(`div`, {
                                    className: `text-xs text-slate-400`,
                                    children: `Vela Alta`,
                                  }),
                                  (0, A.jsxs)(`div`, {
                                    className: `text-base sm:text-lg font-mono font-bold tabular-nums text-rose-400 mt-0.5`,
                                    children: [x.highTarget.toFixed(2), `x`],
                                  }),
                                ],
                              }),
                            ],
                          }),
                          ee !== null &&
                            (0, A.jsxs)(`div`, {
                              className: `flex items-center justify-between text-xs bg-[#080B11] border border-white/10 rounded-lg px-3.5 py-2.5`,
                              children: [
                                (0, A.jsx)(`span`, {
                                  className: `text-slate-400`,
                                  children: `Entrada sugerida para a banca:`,
                                }),
                                (0, A.jsxs)(`span`, {
                                  className: `font-mono font-bold tabular-nums text-white`,
                                  children: [ee.toLocaleString(`pt-AO`), ` Kz`],
                                }),
                              ],
                            }),
                          (0, A.jsxs)(`div`, {
                            className: `space-y-1.5`,
                            children: [
                              (0, A.jsx)(`div`, {
                                className: `text-xs font-semibold text-slate-300`,
                                children: `Análise Tática`,
                              }),
                              (0, A.jsx)(`p`, {
                                className: `text-xs text-slate-400 leading-relaxed`,
                                children: x.tacticalAnalysis,
                              }),
                            ],
                          }),
                          (0, A.jsxs)(`div`, {
                            className: `space-y-2 border-t border-white/10 pt-3`,
                            children: [
                              (0, A.jsxs)(`div`, {
                                className: `flex items-center gap-1.5 text-xs font-semibold text-slate-200`,
                                children: [
                                  (0, A.jsx)(xe, {
                                    className: `w-3.5 h-3.5 text-emerald-400`,
                                  }),
                                  (0, A.jsx)(`span`, {
                                    children: `Dicas de Como Entrar no Aviator`,
                                  }),
                                ],
                              }),
                              (0, A.jsx)(`ul`, {
                                className: `space-y-1.5 text-xs text-slate-300 leading-relaxed`,
                                children: x.entryTips.map((e, t) =>
                                  (0, A.jsxs)(`li`, { children: [`· `, e] }, t),
                                ),
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, A.jsx)(`div`, {
                        className: `border-t border-white/10 pt-3 space-y-3`,
                        children:
                          x.status === `active`
                            ? (0, A.jsxs)(`form`, {
                                onSubmit: me,
                                className: `flex flex-col min-[380px]:flex-row items-stretch min-[380px]:items-center justify-between gap-2.5`,
                                children: [
                                  (0, A.jsx)(`input`, {
                                    type: `number`,
                                    step: `0.01`,
                                    min: `1.00`,
                                    value: ne,
                                    onChange: (e) => E(e.target.value),
                                    placeholder: `Ex: 2.35`,
                                    className: `w-full min-[380px]:w-32 bg-[#080B11] border border-white/15 rounded-lg px-3 py-2 text-xs font-mono tabular-nums text-white focus:outline-none focus:border-emerald-500`,
                                  }),
                                  (0, A.jsx)(`button`, {
                                    type: `submit`,
                                    disabled: w,
                                    className: `px-3.5 py-2 bg-[#1A2233] hover:bg-slate-700 text-xs font-medium text-white rounded-lg transition-colors whitespace-nowrap`,
                                    children: w
                                      ? `A registar...`
                                      : `Registar Vela Obtida`,
                                  }),
                                ],
                              })
                            : (0, A.jsxs)(`div`, {
                                className: `flex items-center justify-between gap-2 text-xs`,
                                children: [
                                  (0, A.jsxs)(`div`, {
                                    className: `flex items-center gap-2`,
                                    children: [
                                      (0, A.jsx)(se, {
                                        className: `w-4 h-4 ${x.status === `win` ? `text-emerald-400` : `text-rose-400`}`,
                                      }),
                                      (0, A.jsxs)(`span`, {
                                        className:
                                          x.status === `win`
                                            ? `text-emerald-300 font-medium`
                                            : `text-rose-300 font-medium`,
                                        children: [
                                          `Resultado: `,
                                          x.actualMultiplier?.toFixed(2),
                                          `x (`,
                                          x.status === `win` ? `Win` : `Loss`,
                                          `)`,
                                        ],
                                      }),
                                    ],
                                  }),
                                  (0, A.jsx)(`button`, {
                                    type: `button`,
                                    onClick: () => fe(l),
                                    className: `text-emerald-400 hover:text-emerald-300 font-semibold whitespace-nowrap`,
                                    children: `Próximo sinal →`,
                                  }),
                                ],
                              }),
                      }),
                    ],
                  })
                : p === `synced`
                  ? (0, A.jsxs)(`div`, {
                      className: `flex-1 flex flex-col items-center justify-center text-center py-8 space-y-4`,
                      children: [
                        (0, A.jsx)(`div`, {
                          className: `w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center text-emerald-400`,
                          children: (0, A.jsx)(ye, { className: `w-6 h-6` }),
                        }),
                        (0, A.jsxs)(`div`, {
                          className: `space-y-1.5 max-w-xs`,
                          children: [
                            (0, A.jsxs)(`h3`, {
                              className: `font-display text-base font-bold text-emerald-300`,
                              children: [`Sincronizado com `, D.shortName],
                            }),
                            (0, A.jsxs)(`p`, {
                              className: `text-xs text-slate-300 leading-relaxed`,
                              children: [
                                `Escolha o seu perfil de risco abaixo para começar a receber sinais diretos da`,
                                ` `,
                                D.shortName,
                                `.`,
                              ],
                            }),
                          ],
                        }),
                        (0, A.jsx)(`div`, {
                          className: `flex flex-wrap items-center justify-center gap-2 pt-1`,
                          children: [
                            `conservador`,
                            `moderado`,
                            `agressivo`,
                          ].map((e) =>
                            (0, A.jsx)(
                              `button`,
                              {
                                type: `button`,
                                onClick: () => pe(e),
                                className: `px-4 py-2 min-h-[40px] bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg capitalize transition-colors whitespace-nowrap`,
                                children: e,
                              },
                              e,
                            ),
                          ),
                        }),
                      ],
                    })
                  : (0, A.jsxs)(`div`, {
                      className: `flex-1 flex flex-col items-center justify-center text-center py-10 space-y-4`,
                      children: [
                        (0, A.jsx)(`div`, {
                          className: `w-12 h-12 rounded-xl border flex items-center justify-center ${p === `syncing` ? `bg-amber-500/10 border-amber-500/30 text-amber-400` : `bg-rose-500/10 border-rose-500/20 text-rose-400`}`,
                          children:
                            p === `syncing`
                              ? (0, A.jsx)(de, {
                                  className: `w-5 h-5 animate-spin`,
                                })
                              : (0, A.jsx)(ge, { className: `w-5 h-5` }),
                        }),
                        (0, A.jsxs)(`div`, {
                          className: `space-y-1.5 max-w-xs`,
                          children: [
                            (0, A.jsx)(`h3`, {
                              className: `font-display text-base font-bold text-white`,
                              children:
                                p === `syncing`
                                  ? `A sincronizar com a ${D.shortName}...`
                                  : `Sincronize com a sua casa de apostas`,
                            }),
                            (0, A.jsx)(`p`, {
                              className: `text-xs text-slate-400 leading-relaxed`,
                              children:
                                p === `syncing`
                                  ? h ||
                                    `A conectar o motor de sinais ao Aviator da sua casa de apostas.`
                                  : `Abra o Aviator na ${D.shortName} e clique em “Sincronizar” para conectar o bot à sua casa de apostas.`,
                            }),
                          ],
                        }),
                        p === `idle` &&
                          (0, A.jsxs)(`button`, {
                            type: `button`,
                            onClick: le,
                            className: `inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] sm:min-h-0 bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap`,
                            children: [
                              (0, A.jsx)(ue, { className: `w-4 h-4` }),
                              (0, A.jsx)(`span`, {
                                children: `Sincronizar Agora`,
                              }),
                            ],
                          }),
                      ],
                    }),
          }),
        ],
      }),
    ],
  });
}
function MainPanel({
  token: e,
  user: t,
  bookmakers: n,
  plans: r,
  onUserUpdated: i,
  onLogout: a,
}) {
  let [o, s] = (0, T.useState)(`overview`),
    [c, l] = (0, T.useState)(!1),
    [u, d] = (0, T.useState)(t.preferredBookmaker || n[0]?.id || `premier-bet`),
    [f, p] = (0, T.useState)([]),
    [m, h] = (0, T.useState)({
      accuracyRate: 88.5,
      totalSignalsToday: 6,
      winsToday: 5,
      bestMultiplierToday: 8.74,
      topBookmakerName: `Premier Bet Angola`,
      activeTradersCount: 18,
    }),
    [g, _] = (0, T.useState)(`all`),
    [v, y] = (0, T.useState)(`all`),
    [b, x] = (0, T.useState)(!0),
    [S, ee] = (0, T.useState)([]),
    C = t.subscriptionStatus === `active`,
    w = n.find((e) => e.id === u) || n[0],
    te = (0, T.useCallback)(async () => {
      try {
        let [t, n] = await Promise.all([
          fetch(`/api/signals/daily`),
          fetch(`/api/auth/me`, { headers: { Authorization: `Bearer ${e}` } }),
        ]);
        if (t.ok) {
          let e = await t.json();
          (p(e.signals || []), e.stats && h(e.stats));
        }
        if (n.ok) {
          let e = await n.json();
          e.user && i(e.user);
        }
      } catch {}
    }, [e]);
  (0, T.useEffect)(() => {
    te();
  }, [te]);
  let ne = (0, T.useCallback)((e, t) => {
    let n = {
      id: `${Date.now()}-${Math.random()}`,
      title: e,
      detail: t,
      time: new Date().toLocaleTimeString(`pt-AO`, {
        hour: `2-digit`,
        minute: `2-digit`,
        second: `2-digit`,
      }),
    };
    ee((e) => [n, ...e].slice(0, 3));
  }, []);
  async function E(t) {
    d(t);
    try {
      let n = await fetch(`/api/user/bookmaker`, {
        method: `POST`,
        headers: {
          "Content-Type": `application/json`,
          Authorization: `Bearer ${e}`,
        },
        body: JSON.stringify({ bookmakerId: t }),
      });
      if (n.ok) {
        let e = await n.json();
        e.user && i(e.user);
      }
    } catch {}
  }
  function re() {
    C ? (l(!1), s(`operational`)) : (l(!0), s(`checkout`));
  }
  let D = f.filter(
      (e) =>
        !(
          (g !== `all` && e.bookmakerId !== g) ||
          (v !== `all` && e.status !== v)
        ),
    ),
    ie = f.filter((e) => e.status === `win` || e.confidence >= 84).slice(0, 4);
  return (0, A.jsxs)(`div`, {
    className: `min-h-screen bg-[#080B11] text-slate-100 flex flex-col`,
    children: [
      (0, A.jsxs)(`header`, {
        className: `border-b border-white/10 px-3.5 sm:px-6 lg:px-10 xl:px-14 py-3 sm:py-4 flex items-center justify-between gap-3 lg:gap-8 bg-[#0A0E17]/95 backdrop-blur-sm sticky top-0 z-30`,
        children: [
          (0, A.jsx)(`button`, {
            type: `button`,
            onClick: () => s(`overview`),
            className: `font-display text-base sm:text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0`,
            children: `AviatorBot Angola`,
          }),
          (0, A.jsxs)(`nav`, {
            className: `hidden lg:flex items-center gap-6 text-sm`,
            children: [
              (0, A.jsx)(`button`, {
                type: `button`,
                onClick: () => s(`overview`),
                className: `transition-colors whitespace-nowrap shrink-0 ${o === `overview` ? `text-white font-semibold underline underline-offset-8 decoration-rose-500` : `text-slate-400 hover:text-white`}`,
                children: `Painel`,
              }),
              (0, A.jsx)(`button`, {
                type: `button`,
                onClick: () => s(`members`),
                className: `transition-colors whitespace-nowrap shrink-0 ${o === `members` ? `text-white font-semibold underline underline-offset-8 decoration-rose-500` : `text-slate-400 hover:text-white`}`,
                children: `Área de Membros`,
              }),
              (0, A.jsxs)(`button`, {
                type: `button`,
                onClick: re,
                className: `inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${o === `operational` ? `text-white font-semibold underline underline-offset-8 decoration-rose-500` : `text-slate-400 hover:text-white`}`,
                children: [
                  !C &&
                    (0, A.jsx)(fe, { className: `w-3.5 h-3.5 text-amber-400` }),
                  (0, A.jsx)(`span`, { children: `Operacional IA` }),
                ],
              }),
              (0, A.jsx)(`button`, {
                type: `button`,
                onClick: () => s(`bookmakers`),
                className: `transition-colors whitespace-nowrap shrink-0 ${o === `bookmakers` ? `text-white font-semibold underline underline-offset-8 decoration-rose-500` : `text-slate-400 hover:text-white`}`,
                children: `Casas Angola`,
              }),
              (0, A.jsx)(`button`, {
                type: `button`,
                onClick: () => {
                  (l(!1), s(`checkout`));
                },
                className: `transition-colors whitespace-nowrap shrink-0 ${o === `checkout` ? `text-white font-semibold underline underline-offset-8 decoration-rose-500` : `text-slate-400 hover:text-white`}`,
                children: `Ativação`,
              }),
            ],
          }),
          (0, A.jsxs)(`div`, {
            className: `flex items-center gap-2 sm:gap-3 shrink-0`,
            children: [
              C
                ? (0, A.jsxs)(`button`, {
                    type: `button`,
                    onClick: re,
                    className: `inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 min-h-[40px] sm:min-h-0 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap`,
                    children: [
                      (0, A.jsx)(ge, { className: `w-3.5 h-3.5` }),
                      (0, A.jsx)(`span`, {
                        className: `hidden min-[400px]:inline`,
                        children: `Conectado · Sincronizar`,
                      }),
                      (0, A.jsx)(`span`, {
                        className: `min-[400px]:hidden`,
                        children: `Conectado`,
                      }),
                    ],
                  })
                : (0, A.jsxs)(`button`, {
                    type: `button`,
                    onClick: () => {
                      (l(!1), s(`checkout`));
                    },
                    className: `inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 min-h-[40px] sm:min-h-0 bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap`,
                    children: [
                      (0, A.jsx)(Se, { className: `w-3.5 h-3.5` }),
                      (0, A.jsx)(`span`, {
                        className: `hidden min-[400px]:inline`,
                        children: `Desconectado · Ativar`,
                      }),
                      (0, A.jsx)(`span`, {
                        className: `min-[400px]:hidden`,
                        children: `Ativar`,
                      }),
                    ],
                  }),
              (0, A.jsx)(`button`, {
                type: `button`,
                onClick: a,
                className: `p-2 min-w-[40px] min-h-[40px] sm:min-w-0 sm:min-h-0 flex items-center justify-center text-slate-400 hover:text-white border border-white/10 rounded-lg transition-colors`,
                title: `Terminar sessão`,
                "aria-label": `Terminar sessão`,
                children: (0, A.jsx)(pe, { className: `w-4 h-4` }),
              }),
            ],
          }),
        ],
      }),
      (0, A.jsx)(`div`, {
        className: `flex lg:hidden items-center gap-2 px-3.5 sm:px-6 py-2 border-b border-white/10 overflow-x-auto bg-[#0D121D]`,
        children: [
          [`overview`, `Painel`],
          [`members`, `Membros (1h)`],
          [`operational`, `Operacional IA`],
          [`bookmakers`, `Casas Angola`],
          [`checkout`, `Ativação`],
        ].map(([e, t]) =>
          (0, A.jsx)(
            `button`,
            {
              type: `button`,
              onClick: () => (e === `operational` ? re() : s(e)),
              className: `px-3 py-2 min-h-[40px] text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors ${o === e ? `bg-[#1A2233] text-white` : `text-slate-400 hover:text-slate-200`}`,
              children: t,
            },
            e,
          ),
        ),
      }),
      S.length > 0 &&
        (0, A.jsx)(`div`, {
          className: `fixed bottom-3 left-3 right-3 sm:left-auto sm:bottom-5 sm:right-5 z-40 sm:max-w-sm w-auto sm:w-full space-y-2`,
          children: S.map((e) =>
            (0, A.jsxs)(
              `div`,
              {
                className: `bg-[#101622] border border-emerald-500/35 rounded-xl p-4 shadow-2xl flex items-start justify-between gap-3`,
                children: [
                  (0, A.jsxs)(`div`, {
                    className: `flex items-start gap-2.5 min-w-0`,
                    children: [
                      (0, A.jsx)(oe, {
                        className: `w-4 h-4 text-emerald-400 shrink-0 mt-0.5`,
                      }),
                      (0, A.jsxs)(`div`, {
                        className: `min-w-0`,
                        children: [
                          (0, A.jsxs)(`div`, {
                            className: `text-xs font-semibold text-white truncate`,
                            children: [
                              e.title,
                              ` · `,
                              (0, A.jsx)(`span`, {
                                className: `font-mono text-slate-400`,
                                children: e.time,
                              }),
                            ],
                          }),
                          (0, A.jsx)(`p`, {
                            className: `text-xs text-slate-300 mt-0.5 leading-relaxed`,
                            children: e.detail,
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, A.jsx)(`button`, {
                    type: `button`,
                    onClick: () => ee((t) => t.filter((t) => t.id !== e.id)),
                    className: `text-slate-400 hover:text-white shrink-0`,
                    children: (0, A.jsx)(k, { className: `w-4 h-4` }),
                  }),
                ],
              },
              e.id,
            ),
          ),
        }),
      (0, A.jsxs)(`main`, {
        className: `flex-1 max-w-[1680px] w-full mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-12 py-5 sm:py-8 space-y-6 sm:space-y-8`,
        children: [
          (0, A.jsxs)(`div`, {
            className: `flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-4 sm:pb-5`,
            children: [
              (0, A.jsxs)(`div`, {
                className: `min-w-0`,
                children: [
                  (0, A.jsxs)(`div`, {
                    className: `text-xs text-slate-400 truncate`,
                    children: [
                      t.name,
                      ` · Conta `,
                      t.bookmakerAccountId,
                      ` ·`,
                      ` `,
                      (0, A.jsx)(`span`, {
                        className: C
                          ? `text-emerald-400 font-semibold`
                          : `text-rose-400 font-semibold`,
                        children: C
                          ? `Conectado e Sincronizado`
                          : `Desconectado`,
                      }),
                    ],
                  }),
                  (0, A.jsx)(`h1`, {
                    className: `font-display text-xl sm:text-2xl xl:text-3xl font-bold text-white mt-1 [text-wrap:balance]`,
                    children:
                      o === `overview`
                        ? `Painel Sincronizado e Melhores Sinais do Dia`
                        : o === `members`
                          ? `Área de Membros — Lucros Ao Vivo (Ciclo de 1h)`
                          : o === `operational`
                            ? `Operacional Aviator com IA`
                            : o === `bookmakers`
                              ? `Casas de Apostas Oficiais de Angola`
                              : `Ativação do Bot por Código`,
                  }),
                ],
              }),
              (0, A.jsxs)(`div`, {
                className: `flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3`,
                children: [
                  !C &&
                    o !== `checkout` &&
                    (0, A.jsxs)(`button`, {
                      type: `button`,
                      onClick: () => {
                        (l(!1), s(`checkout`));
                      },
                      className: `inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] sm:min-h-0 bg-[#161E2E] hover:bg-[#1E293B] border border-amber-500/40 text-amber-200 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0`,
                      children: [
                        (0, A.jsx)(le, {
                          className: `w-3.5 h-3.5 text-amber-400`,
                        }),
                        (0, A.jsx)(`span`, {
                          children: `Inserir Código de Acesso`,
                        }),
                      ],
                    }),
                  (0, A.jsxs)(`button`, {
                    type: `button`,
                    onClick: re,
                    className: `inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] sm:min-h-0 bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0`,
                    children: [
                      !C && (0, A.jsx)(fe, { className: `w-3.5 h-3.5` }),
                      (0, A.jsx)(`span`, {
                        children: C
                          ? `Abrir Operacional IA`
                          : `Desbloquear Operacional IA`,
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          o === `overview` &&
            (0, A.jsxs)(`div`, {
              className: `space-y-8`,
              children: [
                (0, A.jsxs)(`section`, {
                  className: `grid grid-cols-2 lg:grid-cols-4 gap-4`,
                  children: [
                    (0, A.jsxs)(`div`, {
                      className: `bg-[#101622] border border-white/10 rounded-xl p-5`,
                      children: [
                        (0, A.jsx)(`div`, {
                          className: `text-xs text-slate-400`,
                          children: `Taxa de Acerto Hoje`,
                        }),
                        (0, A.jsxs)(`div`, {
                          className: `text-2xl sm:text-3xl font-mono font-bold tabular-nums text-emerald-400 mt-1`,
                          children: [m.accuracyRate.toFixed(1), `%`],
                        }),
                        (0, A.jsxs)(`div`, {
                          className: `text-xs text-slate-500 mt-1 font-mono tabular-nums`,
                          children: [m.winsToday, ` acertos confirmados`],
                        }),
                      ],
                    }),
                    (0, A.jsxs)(`div`, {
                      className: `bg-[#101622] border border-white/10 rounded-xl p-5`,
                      children: [
                        (0, A.jsx)(`div`, {
                          className: `text-xs text-slate-400`,
                          children: `Melhor Vela do Dia`,
                        }),
                        (0, A.jsxs)(`div`, {
                          className: `text-2xl sm:text-3xl font-mono font-bold tabular-nums text-rose-400 mt-1`,
                          children: [m.bestMultiplierToday.toFixed(2), `x`],
                        }),
                        (0, A.jsx)(`div`, {
                          className: `text-xs text-slate-500 mt-1`,
                          children: `Pico registado hoje`,
                        }),
                      ],
                    }),
                    (0, A.jsxs)(`div`, {
                      className: `bg-[#101622] border border-white/10 rounded-xl p-5`,
                      children: [
                        (0, A.jsx)(`div`, {
                          className: `text-xs text-slate-400`,
                          children: `Estado da Sincronização`,
                        }),
                        (0, A.jsx)(`div`, {
                          className: `text-xl sm:text-2xl font-display font-bold mt-1 ${C ? `text-emerald-400` : `text-rose-400`}`,
                          children: C ? `Conectado` : `Desconectado`,
                        }),
                        (0, A.jsx)(`div`, {
                          className: `text-xs text-slate-500 mt-1 truncate`,
                          children: w.shortName,
                        }),
                      ],
                    }),
                    (0, A.jsxs)(`div`, {
                      className: `bg-[#101622] border border-white/10 rounded-xl p-5`,
                      children: [
                        (0, A.jsx)(`div`, {
                          className: `text-xs text-slate-400`,
                          children: `Casa Mais Favorável`,
                        }),
                        (0, A.jsx)(`div`, {
                          className: `text-lg sm:text-xl font-display font-bold text-white mt-1 truncate`,
                          children: m.topBookmakerName,
                        }),
                        (0, A.jsx)(`div`, {
                          className: `text-xs text-slate-500 mt-1`,
                          children: `Maior regularidade hoje`,
                        }),
                      ],
                    }),
                  ],
                }),
                (0, A.jsxs)(`section`, {
                  className: `space-y-3`,
                  children: [
                    (0, A.jsxs)(`div`, {
                      className: `flex items-center justify-between`,
                      children: [
                        (0, A.jsx)(`h2`, {
                          className: `font-display text-base font-bold text-white`,
                          children: `Casa de Apostas Sincronizada`,
                        }),
                        (0, A.jsx)(`button`, {
                          type: `button`,
                          onClick: () => s(`bookmakers`),
                          className: `text-xs text-rose-400 hover:text-rose-300`,
                          children: `Ver todas as 10 casas`,
                        }),
                      ],
                    }),
                    (0, A.jsx)(`div`, {
                      className: `flex items-center gap-2.5 overflow-x-auto pb-1`,
                      children: n.map((e) => {
                        let t = e.id === w.id;
                        return (0, A.jsxs)(
                          `button`,
                          {
                            type: `button`,
                            onClick: () => E(e.id),
                            className: `inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${t ? `bg-[#172033] border-rose-500 text-white` : `bg-[#101622] border-white/10 text-slate-400 hover:text-white hover:border-white/25`}`,
                            children: [
                              (0, A.jsx)(BookmakerLogo, { id: e.id, size: `sm` }),
                              (0, A.jsx)(`span`, { children: e.shortName }),
                            ],
                          },
                          e.id,
                        );
                      }),
                    }),
                  ],
                }),
                (0, A.jsxs)(`section`, {
                  className: `grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch`,
                  children: [
                    (0, A.jsx)(`div`, {
                      className: `lg:col-span-7`,
                      children: (0,A.jsx)(SignalSyncCard, {
                        bookmaker: w,
                        accountId: t.bookmakerAccountId,
                        isConnected: C,
                        latestSignal: f[0] || null,
                        onGoToActivation: () => {
                          (l(!1), s(`checkout`));
                        },
                      }),
                    }),
                    (0, A.jsxs)(`div`, {
                      className: `lg:col-span-5 bg-[#101622] border border-white/10 rounded-xl p-5 flex flex-col justify-between gap-4`,
                      children: [
                        (0, A.jsxs)(`div`, {
                          className: `space-y-4`,
                          children: [
                            (0, A.jsxs)(`div`, {
                              className: `flex items-center justify-between gap-2 border-b border-white/10 pb-3`,
                              children: [
                                (0, A.jsxs)(`div`, {
                                  className: `flex items-center gap-2`,
                                  children: [
                                    (0, A.jsx)(xe, {
                                      className: `w-4 h-4 text-emerald-400`,
                                    }),
                                    (0, A.jsx)(`h2`, {
                                      className: `font-display text-base font-bold text-white`,
                                      children: `Melhores Sinais do Dia`,
                                    }),
                                  ],
                                }),
                                (0, A.jsx)(`span`, {
                                  className: `text-xs text-slate-400 font-mono`,
                                  children: `Hoje`,
                                }),
                              ],
                            }),
                            (0, A.jsx)(`div`, {
                              className: `divide-y divide-white/10`,
                              children: ie.map((e) =>
                                (0, A.jsxs)(
                                  `div`,
                                  {
                                    className: `py-3 first:pt-0 last:pb-0 space-y-1.5`,
                                    children: [
                                      (0, A.jsxs)(`div`, {
                                        className: `flex items-center justify-between gap-2`,
                                        children: [
                                          (0, A.jsxs)(`div`, {
                                            className: `flex items-center gap-2.5 min-w-0`,
                                            children: [
                                              (0, A.jsx)(BookmakerLogo, {
                                                id: e.bookmakerId,
                                                size: `sm`,
                                              }),
                                              (0, A.jsx)(`span`, {
                                                className: `text-sm font-semibold text-white truncate`,
                                                children: e.bookmakerName,
                                              }),
                                            ],
                                          }),
                                          (0, A.jsx)(`span`, {
                                            className: `text-sm font-mono font-bold tabular-nums text-emerald-400 shrink-0`,
                                            children: e.actualMultiplier
                                              ? `${e.actualMultiplier.toFixed(2)}x`
                                              : `${e.targetMultiplier.toFixed(2)}x`,
                                          }),
                                        ],
                                      }),
                                      (0, A.jsxs)(`div`, {
                                        className: `text-xs text-slate-400 flex items-center justify-between gap-2`,
                                        children: [
                                          (0, A.jsx)(`span`, {
                                            className: `truncate`,
                                            children: e.entryCondition,
                                          }),
                                          (0, A.jsxs)(`span`, {
                                            className: `font-mono tabular-nums text-slate-300 shrink-0`,
                                            children: [e.confidence, `% conf.`],
                                          }),
                                        ],
                                      }),
                                    ],
                                  },
                                  e.id,
                                ),
                              ),
                            }),
                          ],
                        }),
                        (0, A.jsxs)(`div`, {
                          className: `border-t border-white/10 pt-4 space-y-3`,
                          children: [
                            (0, A.jsx)(`div`, {
                              className: `text-xs text-slate-300 leading-relaxed`,
                              children: C
                                ? `Bot conectado: gere previsões em tempo real e dicas de entrada personalizadas com a nossa IA.`
                                : `Mete o código de ativação do bot para conectar a sua conta e liberar o operacional.`,
                            }),
                            (0, A.jsxs)(`button`, {
                              type: `button`,
                              onClick: re,
                              className: `w-full py-2.5 px-4 bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-2`,
                              children: [
                                !C &&
                                  (0, A.jsx)(fe, { className: `w-3.5 h-3.5` }),
                                (0, A.jsx)(`span`, {
                                  children: C
                                    ? `Ir para o Operacional IA`
                                    : `Inserir Código de Acesso`,
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0,A.jsx)(CommunityHourlyFeed, {
                  bookmakers: n,
                  compact: !0,
                  onOpenFullMembers: () => s(`members`),
                }),
                (0, A.jsxs)(`section`, {
                  className: `bg-[#101622] border border-white/10 rounded-xl overflow-hidden`,
                  children: [
                    (0, A.jsxs)(`div`, {
                      className: `px-4 sm:px-6 py-4 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4`,
                      children: [
                        (0, A.jsxs)(`div`, {
                          children: [
                            (0, A.jsx)(`h2`, {
                              className: `font-display text-base font-bold text-white`,
                              children: `Histórico de Sinais`,
                            }),
                            (0, A.jsx)(`p`, {
                              className: `text-xs text-slate-400 mt-0.5`,
                              children: `Registo das últimas entradas analisadas nas casas angolanas.`,
                            }),
                          ],
                        }),
                        (0, A.jsxs)(`div`, {
                          className: `flex flex-wrap items-center gap-2.5 sm:gap-3`,
                          children: [
                            (0, A.jsxs)(`select`, {
                              value: g,
                              onChange: (e) => _(e.target.value),
                              className: `bg-[#080B11] border border-white/15 rounded-lg px-3 py-2 sm:py-1.5 text-xs text-white focus:outline-none focus:border-rose-500`,
                              children: [
                                (0, A.jsx)(`option`, {
                                  value: `all`,
                                  children: `Todas as casas`,
                                }),
                                n.map((e) =>
                                  (0, A.jsx)(
                                    `option`,
                                    { value: e.id, children: e.name },
                                    e.id,
                                  ),
                                ),
                              ],
                            }),
                            (0, A.jsx)(`div`, {
                              className: `flex items-center gap-1 p-1 bg-[#080B11] border border-white/10 rounded-lg`,
                              children: [
                                [`all`, `Todos`],
                                [`win`, `Win`],
                                [`loss`, `Loss`],
                                [`active`, `Ativo`],
                              ].map(([e, t]) =>
                                (0, A.jsx)(
                                  `button`,
                                  {
                                    type: `button`,
                                    onClick: () => y(e),
                                    className: `px-2.5 py-1.5 sm:py-1 text-xs rounded-md transition-colors whitespace-nowrap ${v === e ? `bg-[#1A2233] text-white font-medium` : `text-slate-400 hover:text-slate-200`}`,
                                    children: t,
                                  },
                                  e,
                                ),
                              ),
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, A.jsx)(`div`, {
                      className: `sm:hidden divide-y divide-white/10`,
                      children: D.map((e) =>
                        (0, A.jsxs)(
                          `div`,
                          {
                            className: `p-4 space-y-2.5`,
                            children: [
                              (0, A.jsxs)(`div`, {
                                className: `flex items-center justify-between gap-2`,
                                children: [
                                  (0, A.jsxs)(`div`, {
                                    className: `flex items-center gap-2.5 min-w-0`,
                                    children: [
                                      (0, A.jsx)(BookmakerLogo, {
                                        id: e.bookmakerId,
                                        size: `sm`,
                                      }),
                                      (0, A.jsx)(`span`, {
                                        className: `text-xs font-semibold text-white truncate`,
                                        children: e.bookmakerName,
                                      }),
                                    ],
                                  }),
                                  (0, A.jsx)(`span`, {
                                    className: `text-xs font-mono tabular-nums text-slate-400 shrink-0`,
                                    children: new Date(
                                      e.createdAt,
                                    ).toLocaleTimeString(`pt-AO`, {
                                      hour: `2-digit`,
                                      minute: `2-digit`,
                                    }),
                                  }),
                                ],
                              }),
                              (0, A.jsx)(`p`, {
                                className: `text-xs text-slate-300 leading-relaxed`,
                                children: e.entryCondition,
                              }),
                              (0, A.jsxs)(`div`, {
                                className: `flex items-center justify-between text-xs font-mono tabular-nums pt-1`,
                                children: [
                                  (0, A.jsxs)(`div`, {
                                    className: `text-slate-400`,
                                    children: [
                                      `Prot. `,
                                      (0, A.jsxs)(`span`, {
                                        className: `text-sky-300`,
                                        children: [
                                          e.protectionCashout.toFixed(2),
                                          `x`,
                                        ],
                                      }),
                                      ` · Alvo`,
                                      ` `,
                                      (0, A.jsxs)(`span`, {
                                        className: `text-slate-200`,
                                        children: [
                                          e.targetMultiplier.toFixed(2),
                                          `x`,
                                        ],
                                      }),
                                    ],
                                  }),
                                  (0, A.jsx)(`div`, {
                                    children:
                                      e.status === `win`
                                        ? (0, A.jsxs)(`span`, {
                                            className: `text-emerald-400 font-semibold`,
                                            children: [
                                              `Win · `,
                                              e.actualMultiplier?.toFixed(2),
                                              `x`,
                                            ],
                                          })
                                        : e.status === `loss`
                                          ? (0, A.jsxs)(`span`, {
                                              className: `text-rose-400 font-semibold`,
                                              children: [
                                                `Loss · `,
                                                e.actualMultiplier?.toFixed(2),
                                                `x`,
                                              ],
                                            })
                                          : (0, A.jsx)(`span`, {
                                              className: `text-amber-400 font-semibold`,
                                              children: `Ativo`,
                                            }),
                                  }),
                                ],
                              }),
                            ],
                          },
                          e.id,
                        ),
                      ),
                    }),
                    (0, A.jsx)(`div`, {
                      className: `hidden sm:block overflow-x-auto`,
                      children: (0, A.jsxs)(`table`, {
                        className: `w-full text-left border-collapse text-sm`,
                        children: [
                          (0, A.jsx)(`thead`, {
                            children: (0, A.jsxs)(`tr`, {
                              className: `border-b border-white/10 text-xs text-slate-400 bg-[#0B1019]`,
                              children: [
                                (0, A.jsx)(`th`, {
                                  className: `py-3 px-4 font-medium`,
                                  children: `Casa de Apostas`,
                                }),
                                (0, A.jsx)(`th`, {
                                  className: `py-3 px-4 font-medium`,
                                  children: `Condição de Entrada`,
                                }),
                                (0, A.jsx)(`th`, {
                                  className: `py-3 px-4 font-medium text-right`,
                                  children: `Proteção`,
                                }),
                                (0, A.jsx)(`th`, {
                                  className: `py-3 px-4 font-medium text-right`,
                                  children: `Alvo`,
                                }),
                                (0, A.jsx)(`th`, {
                                  className: `py-3 px-4 font-medium text-right`,
                                  children: `Resultado`,
                                }),
                                (0, A.jsx)(`th`, {
                                  className: `py-3 px-4 font-medium text-right`,
                                  children: `Hora`,
                                }),
                              ],
                            }),
                          }),
                          (0, A.jsx)(`tbody`, {
                            className: `divide-y divide-white/5`,
                            children: D.map((e) =>
                              (0, A.jsxs)(
                                `tr`,
                                {
                                  className: `hover:bg-white/[0.02]`,
                                  children: [
                                    (0, A.jsx)(`td`, {
                                      className: `py-3 px-4 font-medium text-white whitespace-nowrap`,
                                      children: (0, A.jsxs)(`div`, {
                                        className: `flex items-center gap-2.5`,
                                        children: [
                                          (0, A.jsx)(BookmakerLogo, {
                                            id: e.bookmakerId,
                                            size: `sm`,
                                          }),
                                          (0, A.jsx)(`span`, {
                                            children: e.bookmakerName,
                                          }),
                                        ],
                                      }),
                                    }),
                                    (0, A.jsx)(`td`, {
                                      className: `py-3 px-4 text-xs text-slate-300 max-w-md truncate`,
                                      children: e.entryCondition,
                                    }),
                                    (0, A.jsxs)(`td`, {
                                      className: `py-3 px-4 text-right font-mono tabular-nums text-xs text-sky-300`,
                                      children: [
                                        e.protectionCashout.toFixed(2),
                                        `x`,
                                      ],
                                    }),
                                    (0, A.jsxs)(`td`, {
                                      className: `py-3 px-4 text-right font-mono tabular-nums text-xs text-slate-200`,
                                      children: [
                                        e.targetMultiplier.toFixed(2),
                                        `x`,
                                      ],
                                    }),
                                    (0, A.jsx)(`td`, {
                                      className: `py-3 px-4 text-right text-xs font-mono tabular-nums`,
                                      children:
                                        e.status === `win`
                                          ? (0, A.jsxs)(`span`, {
                                              className: `text-emerald-400 font-semibold`,
                                              children: [
                                                `Win · `,
                                                e.actualMultiplier?.toFixed(2),
                                                `x`,
                                              ],
                                            })
                                          : e.status === `loss`
                                            ? (0, A.jsxs)(`span`, {
                                                className: `text-rose-400 font-semibold`,
                                                children: [
                                                  `Loss · `,
                                                  e.actualMultiplier?.toFixed(
                                                    2,
                                                  ),
                                                  `x`,
                                                ],
                                              })
                                            : (0, A.jsx)(`span`, {
                                                className: `text-amber-400 font-semibold`,
                                                children: `Ativo`,
                                              }),
                                    }),
                                    (0, A.jsx)(`td`, {
                                      className: `py-3 px-4 text-right text-xs font-mono tabular-nums text-slate-400 whitespace-nowrap`,
                                      children: new Date(
                                        e.createdAt,
                                      ).toLocaleTimeString(`pt-AO`, {
                                        hour: `2-digit`,
                                        minute: `2-digit`,
                                      }),
                                    }),
                                  ],
                                },
                                e.id,
                              ),
                            ),
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              ],
            }),
          o === `members` &&
            (0, A.jsxs)(`div`, {
              className: `space-y-6`,
              children: [
                (0, A.jsxs)(`div`, {
                  className: `bg-[#101622] border border-white/10 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4`,
                  children: [
                    (0, A.jsxs)(`div`, {
                      className: `flex items-start gap-3`,
                      children: [
                        (0, A.jsx)(O, {
                          className: `w-5 h-5 text-emerald-400 shrink-0 mt-0.5`,
                        }),
                        (0, A.jsxs)(`div`, {
                          children: [
                            (0, A.jsx)(`h2`, {
                              className: `text-sm font-semibold text-white`,
                              children: `Resultados Ao Vivo da Comunidade (Ciclos de 1 Hora)`,
                            }),
                            (0, A.jsx)(`p`, {
                              className: `text-xs text-slate-400 mt-0.5`,
                              children: `Acompanhe em tempo real os ganhos de topo, velas atingidas e prejuízos simulados de vários membros ativos nas casas de apostas de Angola.`,
                            }),
                          ],
                        }),
                      ],
                    }),
                    !C &&
                      (0, A.jsx)(`button`, {
                        type: `button`,
                        onClick: () => s(`checkout`),
                        className: `px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0`,
                        children: `Conectar Meu Bot`,
                      }),
                  ],
                }),
                (0,A.jsx)(CommunityHourlyFeed, { bookmakers: n }),
              ],
            }),
          o === `operational` &&
            C &&
            (0,A.jsx)(OperationalPanel, {
              token: e,
              user: t,
              bookmakers: n,
              selectedBookmakerId: u,
              onSelectBookmaker: E,
              autoNotify: b,
              onToggleAutoNotify: () => x((e) => !e),
              onSignalGenerated: (e) => {
                (p((t) => [e, ...t]),
                  b &&
                    ne(
                      `Nova Entrada IA · ${e.bookmakerName}`,
                      `Alvo ${e.targetMultiplier.toFixed(2)}x com proteção em ${e.protectionCashout.toFixed(2)}x.`,
                    ));
              },
              onSignalSettled: (e) => {
                (p((t) => t.map((t) => (t.id === e.id ? e : t))), te());
              },
            }),
          o === `bookmakers` &&
            (0, A.jsx)(`section`, {
              className: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 sm:gap-5`,
              children: n.map((e) =>
                (0, A.jsxs)(
                  `div`,
                  {
                    className: `bg-[#101622] border border-white/10 rounded-xl p-5 flex flex-col justify-between gap-4 hover:border-white/25 transition-colors`,
                    children: [
                      (0, A.jsxs)(`div`, {
                        className: `space-y-3`,
                        children: [
                          (0, A.jsxs)(`div`, {
                            className: `flex items-center justify-between gap-3`,
                            children: [
                              (0, A.jsxs)(`div`, {
                                className: `flex items-center gap-3 min-w-0`,
                                children: [
                                  (0, A.jsx)(BookmakerLogo, { id: e.id, size: `lg` }),
                                  (0, A.jsxs)(`div`, {
                                    className: `min-w-0`,
                                    children: [
                                      (0, A.jsx)(`h3`, {
                                        className: `font-display text-base font-bold text-white truncate`,
                                        children: e.name,
                                      }),
                                      (0, A.jsx)(`div`, {
                                        className: `text-xs text-slate-400 truncate`,
                                        children: e.domain,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              (0, A.jsxs)(`span`, {
                                className: `text-xs font-mono tabular-nums text-emerald-400 shrink-0`,
                                children: [`RTP `, e.rtp],
                              }),
                            ],
                          }),
                          (0, A.jsxs)(`div`, {
                            className: `text-xs text-slate-400 border-t border-white/10 pt-3`,
                            children: [
                              `Volatilidade: `,
                              (0, A.jsx)(`span`, {
                                className: `text-slate-200`,
                                children: e.volatility,
                              }),
                              ` ·`,
                              ` `,
                              e.activeWindow,
                            ],
                          }),
                        ],
                      }),
                      (0, A.jsx)(`button`, {
                        type: `button`,
                        onClick: () => {
                          (E(e.id), re());
                        },
                        className: `w-full py-2.5 px-3 bg-[#1A2233] hover:bg-rose-600 text-white text-xs font-semibold rounded-lg transition-colors`,
                        children: C
                          ? `Sincronizar e Operar`
                          : `Selecionar e Inserir Código`,
                      }),
                    ],
                  },
                  e.id,
                ),
              ),
            }),
          o === `checkout` &&
            (0,A.jsx)(ActivationCheckout, {
              token: e,
              user: t,
              plans: r,
              redirectedFromOperational: c,
              onUserUpdated: (e) => i(e),
              onUnlockedGoToOperational: () => {
                (l(!1), s(`operational`));
              },
            }),
        ],
      }),
    ],
  });
}
export default function AviatorApp() {
  let [e, t] = (0, T.useState)([]),
    [n, r] = (0, T.useState)([]),
    [i, a] = (0, T.useState)(!1),
    [o, s] = (0, T.useState)(null),
    [c, l] = (0, T.useState)(null),
    [u, d] = (0, T.useState)(null);
  return (
    (0, T.useEffect)(() => {
      fetch(`/api/config`)
        .then((e) => e.json())
        .then((e) => {
          (Array.isArray(e.bookmakers) && t(e.bookmakers),
            Array.isArray(e.plans) && r(e.plans));
        })
        .finally(() => a(!0));
    }, []),
    i
      ? u
        ? (0,A.jsx)(AdminPanel, { adminToken: u, onLogout: () => d(null) })
        : o && c && !c.premiumAccess
          ? (0,A.jsx)(PremiumGate, {
              token: o,
              user: c,
              bookmakers: e,
              onComplete: (e) => l(e),
              onLogout: () => {
                (s(null), l(null));
              },
            })
          : o && c
          ? (0,A.jsx)(MainPanel, {
              token: o,
              user: c,
              bookmakers: e,
              plans: n,
              onUserUpdated: (e) => l(e),
              onLogout: () => {
                (s(null), l(null));
              },
            })
          : (0,A.jsx)(AuthLanding, {
              bookmakers: e,
              onUserAuthenticated: (e, t) => {
                (s(e), l(t));
              },
              onAdminAuthenticated: (e) => d(e),
            })
      : (0, A.jsx)(`div`, {
          className: `min-h-screen bg-[#090C12] text-slate-400 flex items-center justify-center text-sm`,
          children: `A inicializar AviatorBot Angola...`,
        })
  );
}
