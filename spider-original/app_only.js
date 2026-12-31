Ee = {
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
function j({ id: e, size: t = `md` }) {
  let [n, r] = (0, T.useState)(!1),
    i = t === `sm` ? `w-7 h-7` : t === `lg` ? `w-12 h-12` : `w-9 h-9`,
    a = Ee[e];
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
function De({ adminToken: e, onLogout: t }) {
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
                                        (0, A.jsx)(j, {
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
                                                (0, A.jsx)(j, {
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
function Oe({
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
                            (0, A.jsx)(j, { id: e.id, size: `sm` }),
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
                                y && (0, A.jsx)(j, { id: y.id, size: `sm` }),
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
function ke({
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
var Ae = [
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
  je = [2e3, 3500, 5e3, 7500, 1e4, 15e3, 2e4, 25e3, 35e3, 5e4];
function Me(e) {
  let t = Math.floor(e / 60),
    n = e % 60;
  return `${String(t).padStart(2, `0`)}:${String(n).padStart(2, `0`)}`;
}
function Ne({ bookmakers: e, compact: t = !1, onOpenFullMembers: n }) {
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
            r = Ae.filter((e) => !n.has(e.name)),
            i =
              r[Math.floor(Math.random() * r.length)] ||
              Ae[Math.floor(Math.random() * Ae.length)],
            a = e[Math.floor(Math.random() * e.length)],
            o = je[Math.floor(Math.random() * je.length)],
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
                      Me(a),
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
                          (0, A.jsx)(j, { id: e.bookmakerId, size: `sm` }),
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
                        (0, A.jsx)(j, { id: e.bookmakerId, size: `sm` }),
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
                            (0, A.jsx)(j, { id: e.bookmakerId, size: `sm` }),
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
var Pe = (0, T.createContext)({});
function Fe(e) {
  let t = (0, T.useRef)(null);
  return (t.current === null && (t.current = e()), t.current);
}
var Ie = typeof window < `u` ? T.useLayoutEffect : T.useEffect,
  Le = (0, T.createContext)(null);
function Re(e, t) {
  e.indexOf(t) === -1 && e.push(t);
}
function ze(e, t) {
  let n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}
var Be = (e, t, n) => (n > t ? t : n < e ? e : n),
  Ve = {},
  He = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e),
  Ue = (e) => typeof e == `object` && !!e,
  We = (e) => /^0[^.\s]+$/u.test(e);
function Ge(e) {
  let t;
  return () => (t === void 0 && (t = e()), t);
}
var Ke = (e) => e,
  qe = (...e) => e.reduce((e, t) => (n) => t(e(n))),
  Je = (e, t, n) => {
    let r = t - e;
    return r ? (n - e) / r : 1;
  },
  Ye = class {
    constructor() {
      this.subscriptions = [];
    }
    add(e) {
      return (Re(this.subscriptions, e), () => ze(this.subscriptions, e));
    }
    notify(e, t, n) {
      let r = this.subscriptions.length;
      if (r) {
        if (r === 1) this.subscriptions[0](e, t, n);
        else
          for (let i = 0; i < r; i++) {
            let r = this.subscriptions[i];
            r && r(e, t, n);
          }
      }
    }
    getSize() {
      return this.subscriptions.length;
    }
    clear() {
      this.subscriptions.length = 0;
    }
  },
  Xe = (e) => e * 1e3,
  Ze = (e) => e / 1e3,
  Qe = (e, t) => (t ? (1e3 / t) * e : 0),
  $e = (e, t, n) =>
    (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e,
  et = 1e-7,
  tt = 12;
function nt(e, t, n, r, i) {
  let a,
    o,
    s = 0;
  do ((o = t + (n - t) / 2), (a = $e(o, r, i) - e), a > 0 ? (n = o) : (t = o));
  while (Math.abs(a) > et && ++s < tt);
  return o;
}
function rt(e, t, n, r) {
  if (e === t && n === r) return Ke;
  let i = (t) => nt(t, 0, 1, e, n);
  return (e) => (e === 0 || e === 1 ? e : $e(i(e), t, r));
}
var it = (e) => (t) => (t <= 0.5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2),
  at = (e) => (t) => 1 - e(1 - t),
  ot = rt(0.33, 1.53, 0.69, 0.99),
  st = at(ot),
  ct = it(st),
  lt = (e) =>
    e >= 1 ? 1 : (e *= 2) < 1 ? 0.5 * st(e) : 0.5 * (2 - 2 ** (-10 * (e - 1))),
  ut = (e) => 1 - Math.sin(Math.acos(e)),
  dt = at(ut),
  ft = it(ut),
  pt = rt(0.42, 0, 1, 1),
  mt = rt(0, 0, 0.58, 1),
  ht = rt(0.42, 0, 0.58, 1),
  gt = (e) => Array.isArray(e) && typeof e[0] != `number`,
  _t = (e) => Array.isArray(e) && typeof e[0] == `number`,
  vt = {
    linear: Ke,
    easeIn: pt,
    easeInOut: ht,
    easeOut: mt,
    circIn: ut,
    circInOut: ft,
    circOut: dt,
    backIn: st,
    backInOut: ct,
    backOut: ot,
    anticipate: lt,
  },
  yt = (e) => typeof e == `string`,
  bt = (e) => {
    if (_t(e)) {
      e.length;
      let [t, n, r, i] = e;
      return rt(t, n, r, i);
    }
    return yt(e) ? (vt[e], `${e}`, vt[e]) : e;
  },
  xt = [
    `setup`,
    `read`,
    `resolveKeyframes`,
    `preUpdate`,
    `update`,
    `preRender`,
    `render`,
    `postRender`,
  ];
function St(e) {
  let t = new Set(),
    n = new Set(),
    r = !1,
    i = !1,
    a = new WeakSet(),
    o = { delta: 0, timestamp: 0, isProcessing: !1 };
  function s(t) {
    (a.has(t) && (c.schedule(t), e()), t(o));
  }
  let c = {
    schedule: (e, i = !1, o = !1) => {
      let s = o && r ? t : n;
      return (i && a.add(e), s.add(e), e);
    },
    cancel: (e) => {
      (n.delete(e), a.delete(e));
    },
    process: (e) => {
      if (((o = e), r)) {
        i = !0;
        return;
      }
      r = !0;
      let a = t;
      ((t = n),
        (n = a),
        t.forEach(s),
        t.clear(),
        (r = !1),
        i && ((i = !1), c.process(e)));
    },
  };
  return c;
}
var Ct = 40;
function wt(e, t) {
  let n = !1,
    r = !0,
    i = { delta: 0, timestamp: 0, isProcessing: !1 },
    a = () => (n = !0),
    o = xt.reduce((e, t) => ((e[t] = St(a)), e), {}),
    {
      setup: s,
      read: c,
      resolveKeyframes: l,
      preUpdate: u,
      update: d,
      preRender: f,
      render: p,
      postRender: m,
    } = o,
    h = () => {
      let a = Ve.useManualTiming,
        o = a ? i.timestamp : performance.now();
      ((n = !1),
        a ||
          (i.delta = r ? 1e3 / 60 : Math.max(Math.min(o - i.timestamp, Ct), 1)),
        (i.timestamp = o),
        (i.isProcessing = !0),
        s.process(i),
        c.process(i),
        l.process(i),
        u.process(i),
        d.process(i),
        f.process(i),
        p.process(i),
        m.process(i),
        (i.isProcessing = !1),
        n && t && ((r = !1), e(h)));
    },
    g = () => {
      ((n = !0), (r = !0), i.isProcessing || e(h));
    };
  return {
    schedule: xt.reduce((e, t) => {
      let r = o[t];
      return (
        (e[t] = (e, t = !1, i = !1) => (n || g(), r.schedule(e, t, i))),
        e
      );
    }, {}),
    cancel: (e) => {
      for (let t = 0; t < xt.length; t++) o[xt[t]].cancel(e);
    },
    state: i,
    steps: o,
  };
}
var {
    schedule: M,
    cancel: Tt,
    state: Et,
    steps: Dt,
  } = wt(typeof requestAnimationFrame < `u` ? requestAnimationFrame : Ke, !0),
  Ot;
function kt() {
  Ot = void 0;
}
var At = {
    now: () => (
      Ot === void 0 &&
        At.set(
          Et.isProcessing || Ve.useManualTiming
            ? Et.timestamp
            : performance.now(),
        ),
      Ot
    ),
    set: (e) => {
      ((Ot = e), queueMicrotask(kt));
    },
  },
  jt = (e) => (t) => typeof t == `string` && t.startsWith(e),
  Mt = jt(`--`),
  Nt = jt(`var(--`),
  Pt = (e) => (Nt(e) ? Ft.test(e.split(`/*`)[0].trim()) : !1),
  Ft =
    /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function It(e) {
  return typeof e == `string` && e.split(`/*`)[0].includes(`var(--`);
}
var Lt = {
    test: (e) => typeof e == `number`,
    parse: parseFloat,
    transform: (e) => e,
  },
  Rt = { ...Lt, transform: (e) => Be(0, 1, e) },
  zt = { ...Lt, default: 1 },
  Bt = (e) => Math.round(e * 1e5) / 1e5,
  Vt = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function Ht(e) {
  return e == null;
}
var Ut =
    /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
  Wt = (e, t) => (n) =>
    !!(
      (typeof n == `string` && Ut.test(n) && n.startsWith(e)) ||
      (t && !Ht(n) && Object.prototype.hasOwnProperty.call(n, t))
    ),
  Gt = (e, t, n) => (r) => {
    if (typeof r != `string`) return r;
    let [i, a, o, s] = r.match(Vt);
    return {
      [e]: parseFloat(i),
      [t]: parseFloat(a),
      [n]: parseFloat(o),
      alpha: s === void 0 ? 1 : parseFloat(s),
    };
  },
  Kt = (e) => Be(0, 255, e),
  qt = { ...Lt, transform: (e) => Math.round(Kt(e)) },
  Jt = {
    test: Wt(`rgb`, `red`),
    parse: Gt(`red`, `green`, `blue`),
    transform: ({ red: e, green: t, blue: n, alpha: r = 1 }) =>
      `rgba(` +
      qt.transform(e) +
      `, ` +
      qt.transform(t) +
      `, ` +
      qt.transform(n) +
      `, ` +
      Bt(Rt.transform(r)) +
      `)`,
  };
function Yt(e) {
  let t = ``,
    n = ``,
    r = ``,
    i = ``;
  return (
    e.length > 5
      ? ((t = e.substring(1, 3)),
        (n = e.substring(3, 5)),
        (r = e.substring(5, 7)),
        (i = e.substring(7, 9)))
      : ((t = e.substring(1, 2)),
        (n = e.substring(2, 3)),
        (r = e.substring(3, 4)),
        (i = e.substring(4, 5)),
        (t += t),
        (n += n),
        (r += r),
        (i += i)),
    {
      red: parseInt(t, 16),
      green: parseInt(n, 16),
      blue: parseInt(r, 16),
      alpha: i ? parseInt(i, 16) / 255 : 1,
    }
  );
}
var Xt = { test: Wt(`#`), parse: Yt, transform: Jt.transform },
  Zt = (e) => ({
    test: (t) =>
      typeof t == `string` && t.endsWith(e) && t.split(` `).length === 1,
    parse: parseFloat,
    transform: (t) => `${t}${e}`,
  }),
  N = Zt(`deg`),
  Qt = Zt(`%`),
  P = Zt(`px`),
  $t = Zt(`vh`),
  en = Zt(`vw`),
  tn = {
    ...Qt,
    parse: (e) => Qt.parse(e) / 100,
    transform: (e) => Qt.transform(e * 100),
  },
  nn = {
    test: Wt(`hsl`, `hue`),
    parse: Gt(`hue`, `saturation`, `lightness`),
    transform: ({ hue: e, saturation: t, lightness: n, alpha: r = 1 }) =>
      `hsla(` +
      Math.round(e) +
      `, ` +
      Qt.transform(Bt(t)) +
      `, ` +
      Qt.transform(Bt(n)) +
      `, ` +
      Bt(Rt.transform(r)) +
      `)`,
  },
  rn = {
    test: (e) => Jt.test(e) || Xt.test(e) || nn.test(e),
    parse: (e) =>
      Jt.test(e) ? Jt.parse(e) : nn.test(e) ? nn.parse(e) : Xt.parse(e),
    transform: (e) =>
      typeof e == `string`
        ? e
        : e.hasOwnProperty(`red`)
          ? Jt.transform(e)
          : nn.transform(e),
    getAnimatableNone: (e) => {
      let t = rn.parse(e);
      return ((t.alpha = 0), rn.transform(t));
    },
  },
  an =
    /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function on(e) {
  return (
    isNaN(e) &&
    typeof e == `string` &&
    (e.match(Vt)?.length || 0) + (e.match(an)?.length || 0) > 0
  );
}
var sn = `number`,
  cn = `color`,
  ln = `var`,
  un = `var(`,
  dn = "${}",
  fn =
    /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function pn(e) {
  let t = e.toString(),
    n = [],
    r = { color: [], number: [], var: [] },
    i = [],
    a = 0;
  return {
    values: n,
    split: t
      .replace(
        fn,
        (e) => (
          rn.test(e)
            ? (r.color.push(a), i.push(cn), n.push(rn.parse(e)))
            : e.startsWith(un)
              ? (r.var.push(a), i.push(ln), n.push(e))
              : (r.number.push(a), i.push(sn), n.push(parseFloat(e))),
          ++a,
          dn
        ),
      )
      .split(dn),
    indexes: r,
    types: i,
  };
}
function mn(e) {
  return pn(e).values;
}
function hn({ split: e, types: t }) {
  let n = e.length;
  return (r) => {
    let i = ``;
    for (let a = 0; a < n; a++)
      if (((i += e[a]), r[a] !== void 0)) {
        let e = t[a];
        i += e === sn ? Bt(r[a]) : e === cn ? rn.transform(r[a]) : r[a];
      }
    return i;
  };
}
function gn(e) {
  return hn(pn(e));
}
var _n = (e) =>
    typeof e == `number` ? 0 : rn.test(e) ? rn.getAnimatableNone(e) : e,
  vn = (e, t) =>
    typeof e == `number` ? (t?.trim().endsWith(`/`) ? e : 0) : _n(e);
function yn(e) {
  let t = pn(e);
  return hn(t)(t.values.map((e, n) => vn(e, t.split[n])));
}
var bn = { test: on, parse: mn, createTransformer: gn, getAnimatableNone: yn };
function xn(e, t, n) {
  return (
    n < 0 && (n += 1),
    n > 1 && --n,
    n < 1 / 6
      ? e + (t - e) * 6 * n
      : n < 0.5
        ? t
        : n < 2 / 3
          ? e + (t - e) * (2 / 3 - n) * 6
          : e
  );
}
function Sn({ hue: e, saturation: t, lightness: n, alpha: r }) {
  ((e /= 360), (t /= 100), (n /= 100));
  let i = 0,
    a = 0,
    o = 0;
  if (!t) i = a = o = n;
  else {
    let r = n < 0.5 ? n * (1 + t) : n + t - n * t,
      s = 2 * n - r;
    ((i = xn(s, r, e + 1 / 3)), (a = xn(s, r, e)), (o = xn(s, r, e - 1 / 3)));
  }
  return {
    red: Math.round(i * 255),
    green: Math.round(a * 255),
    blue: Math.round(o * 255),
    alpha: r,
  };
}
function Cn(e, t) {
  return (n) => (n > 0 ? t : e);
}
var F = (e, t, n) => e + (t - e) * n,
  wn = (e, t, n) => {
    let r = e * e,
      i = n * (t * t - r) + r;
    return i < 0 ? 0 : Math.sqrt(i);
  },
  Tn = [Xt, Jt, nn],
  En = (e) => Tn.find((t) => t.test(e));
function Dn(e) {
  let t = En(e);
  if ((`${e}`, !t)) return !1;
  let n = t.parse(e);
  return (t === nn && (n = Sn(n)), n);
}
var On = (e, t) => {
    let n = Dn(e),
      r = Dn(t);
    if (!n || !r) return Cn(e, t);
    let i = { ...n };
    return (e) => (
      (i.red = wn(n.red, r.red, e)),
      (i.green = wn(n.green, r.green, e)),
      (i.blue = wn(n.blue, r.blue, e)),
      (i.alpha = F(n.alpha, r.alpha, e)),
      Jt.transform(i)
    );
  },
  kn = new Set([`none`, `hidden`]);
function An(e, t) {
  return kn.has(e) ? (n) => (n <= 0 ? e : t) : (n) => (n >= 1 ? t : e);
}
function jn(e, t) {
  return (n) => F(e, t, n);
}
function Mn(e) {
  return typeof e == `number`
    ? jn
    : typeof e == `string`
      ? Pt(e)
        ? Cn
        : rn.test(e)
          ? On
          : In
      : Array.isArray(e)
        ? Nn
        : typeof e == `object`
          ? rn.test(e)
            ? On
            : Pn
          : Cn;
}
function Nn(e, t) {
  let n = [...e],
    r = n.length,
    i = e.map((e, n) => Mn(e)(e, t[n]));
  return (e) => {
    for (let t = 0; t < r; t++) n[t] = i[t](e);
    return n;
  };
}
function Pn(e, t) {
  let n = { ...e, ...t },
    r = {};
  for (let i in n)
    e[i] !== void 0 && t[i] !== void 0 && (r[i] = Mn(e[i])(e[i], t[i]));
  return (e) => {
    for (let t in r) n[t] = r[t](e);
    return n;
  };
}
function Fn(e, t) {
  let n = [],
    r = { color: 0, var: 0, number: 0 };
  for (let i = 0; i < t.values.length; i++) {
    let a = t.types[i],
      o = e.indexes[a][r[a]],
      s = e.values[o] ?? 0;
    ((n[i] = s), r[a]++);
  }
  return n;
}
var In = (e, t) => {
  let n = bn.createTransformer(t),
    r = pn(e),
    i = pn(t);
  return r.indexes.var.length === i.indexes.var.length &&
    r.indexes.color.length === i.indexes.color.length &&
    r.indexes.number.length >= i.indexes.number.length
    ? (kn.has(e) && !i.values.length) || (kn.has(t) && !r.values.length)
      ? An(e, t)
      : qe(Nn(Fn(r, i), i.values), n)
    : (`${e}${t}`, Cn(e, t));
};
function Ln(e, t, n) {
  return typeof e == `number` && typeof t == `number` && typeof n == `number`
    ? F(e, t, n)
    : Mn(e)(e, t);
}
var Rn = (e) => {
    let t = ({ timestamp: t }) => e(t);
    return {
      start: (e = !0) => M.update(t, e),
      stop: () => Tt(t),
      now: () => (Et.isProcessing ? Et.timestamp : At.now()),
    };
  },
  zn = (e, t, n = 10) => {
    let r = ``,
      i = Math.max(Math.round(t / n), 2);
    for (let t = 0; t < i; t++)
      r += Math.round(e(t / (i - 1)) * 1e4) / 1e4 + `, `;
    return `linear(${r.substring(0, r.length - 2)})`;
  },
  Bn = 2e4;
function Vn(e) {
  let t = 0,
    n = e.next(t);
  for (; !n.done && t < 2e4;) ((t += 50), (n = e.next(t)));
  return t >= 2e4 ? 1 / 0 : t;
}
function Hn(e, t = 100, n) {
  let r = n({ ...e, keyframes: [0, t] }),
    i = Math.min(Vn(r), Bn);
  return {
    type: `keyframes`,
    ease: (e) => r.next(i * e).value / t,
    duration: Ze(i),
  };
}
var I = {
  stiffness: 100,
  damping: 10,
  mass: 1,
  velocity: 0,
  duration: 800,
  bounce: 0.3,
  visualDuration: 0.3,
  restSpeed: { granular: 0.01, default: 2 },
  restDelta: { granular: 0.005, default: 0.5 },
  minDuration: 0.01,
  maxDuration: 10,
  minDamping: 0.05,
  maxDamping: 1,
};
function Un(e, t) {
  return e * Math.sqrt(1 - t * t);
}
var Wn = 12;
function Gn(e, t, n) {
  let r = n;
  for (let n = 1; n < Wn; n++) r -= e(r) / t(r);
  return r;
}
var Kn = 0.001;
function qn({
  duration: e = I.duration,
  bounce: t = I.bounce,
  velocity: n = I.velocity,
  mass: r = I.mass,
}) {
  let i, a;
  I.maxDuration;
  let o = 1 - t;
  ((o = Be(I.minDamping, I.maxDamping, o)),
    (e = Be(I.minDuration, I.maxDuration, Ze(e))),
    o < 1
      ? ((i = (t) => {
          let r = t * o,
            i = r * e,
            a = r - n,
            s = Un(t, o),
            c = Math.exp(-i);
          return Kn - (a / s) * c;
        }),
        (a = (t) => {
          let r = t * o * e,
            a = r * n + n,
            s = o ** 2 * t ** 2 * e,
            c = Math.exp(-r),
            l = Un(t ** 2, o);
          return ((-i(t) + Kn > 0 ? -1 : 1) * ((a - s) * c)) / l;
        }))
      : ((i = (t) => -0.001 + Math.exp(-t * e) * ((t - n) * e + 1)),
        (a = (t) => Math.exp(-t * e) * ((n - t) * (e * e)))));
  let s = 5 / e,
    c = Gn(i, a, s);
  if (((e = Xe(e)), isNaN(c)))
    return { stiffness: I.stiffness, damping: I.damping, duration: e };
  {
    let t = c ** 2 * r;
    return { stiffness: t, damping: o * 2 * Math.sqrt(r * t), duration: e };
  }
}
var Jn = [`duration`, `bounce`],
  Yn = [`stiffness`, `damping`, `mass`];
function Xn(e, t) {
  return t.some((t) => e[t] !== void 0);
}
function Zn(e) {
  let t = {
    velocity: I.velocity,
    stiffness: I.stiffness,
    damping: I.damping,
    mass: I.mass,
    isResolvedFromDuration: !1,
    ...e,
  };
  if (!Xn(e, Yn) && Xn(e, Jn)) {
    if (((t.velocity = 0), e.visualDuration)) {
      let n = e.visualDuration,
        r = (2 * Math.PI) / (n * 1.2),
        i = r * r,
        a = 2 * Be(0.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(i);
      t = { ...t, mass: I.mass, stiffness: i, damping: a };
    } else {
      let n = qn({ ...e, velocity: 0 });
      ((t = { ...t, ...n, mass: I.mass }), (t.isResolvedFromDuration = !0));
    }
  }
  return t;
}
function Qn(e = I.visualDuration, t = I.bounce) {
  let n =
      typeof e == `object`
        ? e
        : { visualDuration: e, keyframes: [0, 1], bounce: t },
    { restSpeed: r, restDelta: i } = n,
    a = n.keyframes[0],
    o = n.keyframes[n.keyframes.length - 1],
    s = { done: !1, value: a },
    {
      stiffness: c,
      damping: l,
      mass: u,
      duration: d,
      velocity: f,
      isResolvedFromDuration: p,
    } = Zn({ ...n, velocity: -Ze(n.velocity || 0) }),
    m = f || 0,
    h = l / (2 * Math.sqrt(c * u)),
    g = o - a,
    _ = Ze(Math.sqrt(c / u)),
    v = Math.abs(g) < 5;
  ((r ||= v ? I.restSpeed.granular : I.restSpeed.default),
    (i ||= v ? I.restDelta.granular : I.restDelta.default));
  let y, b, x, S, ee, C;
  if (h < 1)
    ((x = Un(_, h)),
      (S = (m + h * _ * g) / x),
      (y = (e) => {
        let t = Math.exp(-h * _ * e);
        return o - t * (S * Math.sin(x * e) + g * Math.cos(x * e));
      }),
      (ee = h * _ * S + g * x),
      (C = h * _ * g - S * x),
      (b = (e) =>
        Math.exp(-h * _ * e) * (ee * Math.sin(x * e) + C * Math.cos(x * e))));
  else if (h === 1) {
    y = (e) => o - Math.exp(-_ * e) * (g + (m + _ * g) * e);
    let e = m + _ * g;
    b = (t) => Math.exp(-_ * t) * (_ * e * t - m);
  } else {
    let e = _ * Math.sqrt(h * h - 1);
    y = (t) => {
      let n = Math.exp(-h * _ * t),
        r = Math.min(e * t, 300);
      return (
        o - (n * ((m + h * _ * g) * Math.sinh(r) + e * g * Math.cosh(r))) / e
      );
    };
    let t = (m + h * _ * g) / e,
      n = h * _ * t - g * e,
      r = h * _ * g - t * e;
    b = (t) => {
      let i = Math.exp(-h * _ * t),
        a = Math.min(e * t, 300);
      return i * (n * Math.sinh(a) + r * Math.cosh(a));
    };
  }
  let w = {
    calculatedDuration: (p && d) || null,
    velocity: (e) => Xe(b(e)),
    next: (e) => {
      if (!p && h < 1) {
        let t = Math.exp(-h * _ * e),
          n = Math.sin(x * e),
          a = Math.cos(x * e),
          c = o - t * (S * n + g * a),
          l = Xe(t * (ee * n + C * a));
        return (
          (s.done = Math.abs(l) <= r && Math.abs(o - c) <= i),
          (s.value = s.done ? o : c),
          s
        );
      }
      let t = y(e);
      if (p) s.done = e >= d;
      else {
        let n = Xe(b(e));
        s.done = Math.abs(n) <= r && Math.abs(o - t) <= i;
      }
      return ((s.value = s.done ? o : t), s);
    },
    toString: () => {
      let e = Math.min(Vn(w), Bn),
        t = zn((t) => w.next(e * t).value, e, 30);
      return e + `ms ` + t;
    },
    toTransition: () => {},
  };
  return w;
}
Qn.applyToOptions = (e) => {
  let t = Hn(e, 100, Qn);
  return (
    (e.ease = t.ease),
    (e.duration = Xe(t.duration)),
    (e.type = `keyframes`),
    e
  );
};
var $n = 5;
function er(e, t, n) {
  let r = Math.max(t - $n, 0);
  return Qe(n - e(r), t - r);
}
function tr({
  keyframes: e,
  velocity: t = 0,
  power: n = 0.8,
  timeConstant: r = 325,
  bounceDamping: i = 10,
  bounceStiffness: a = 500,
  modifyTarget: o,
  min: s,
  max: c,
  restDelta: l = 0.5,
  restSpeed: u,
}) {
  let d = e[0],
    f = { done: !1, value: d },
    p = (e) => (s !== void 0 && e < s) || (c !== void 0 && e > c),
    m = (e) =>
      s === void 0
        ? c
        : c === void 0 || Math.abs(s - e) < Math.abs(c - e)
          ? s
          : c,
    h = n * t,
    g = d + h,
    _ = o === void 0 ? g : o(g);
  _ !== g && (h = _ - d);
  let v = (e) => -h * Math.exp(-e / r),
    y = (e) => _ + v(e),
    b = (e) => {
      let t = v(e),
        n = y(e);
      ((f.done = Math.abs(t) <= l), (f.value = f.done ? _ : n));
    },
    x,
    S,
    ee = (e) => {
      p(f.value) &&
        ((x = e),
        (S = Qn({
          keyframes: [f.value, m(f.value)],
          velocity: er(y, e, f.value),
          damping: i,
          stiffness: a,
          restDelta: l,
          restSpeed: u,
        })));
    };
  return (
    ee(0),
    {
      calculatedDuration: null,
      next: (e) => {
        let t = !1;
        return (
          !S && x === void 0 && ((t = !0), b(e), ee(e)),
          x !== void 0 && e >= x ? S.next(e - x) : (!t && b(e), f)
        );
      },
    }
  );
}
function nr(e, t, n) {
  let r = [],
    i = n || Ve.mix || Ln,
    a = e.length - 1;
  for (let n = 0; n < a; n++) {
    let a = i(e[n], e[n + 1]);
    (t && (a = qe(Array.isArray(t) ? t[n] || Ke : t, a)), r.push(a));
  }
  return r;
}
function rr(e, t, { clamp: n = !0, ease: r, mixer: i } = {}) {
  let a = e.length;
  if ((t.length, a === 1)) return () => t[0];
  if (a === 2 && t[0] === t[1]) return () => t[1];
  let o = e[0] === e[1];
  e[0] > e[a - 1] && ((e = [...e].reverse()), (t = [...t].reverse()));
  let s = nr(t, r, i),
    c = s.length,
    l = (n) => {
      if (o && n < e[0]) return t[0];
      let r = 0;
      if (c > 1) for (; r < e.length - 2 && !(n < e[r + 1]); r++);
      let i = Je(e[r], e[r + 1], n);
      return s[r](i);
    };
  return n ? (t) => l(Be(e[0], e[a - 1], t)) : l;
}
function ir(e, t) {
  let n = e[e.length - 1];
  for (let r = 1; r <= t; r++) {
    let i = Je(0, t, r);
    e.push(F(n, 1, i));
  }
}
function ar(e) {
  let t = [0];
  return (ir(t, e.length - 1), t);
}
function or(e, t) {
  return e.map((e) => e * t);
}
function sr(e, t) {
  return e.map(() => t || ht).splice(0, e.length - 1);
}
function cr({
  duration: e = 300,
  keyframes: t,
  times: n,
  ease: r = `easeInOut`,
}) {
  let i = gt(r) ? r.map(bt) : bt(r),
    a = { done: !1, value: t[0] },
    o = rr(or(n && n.length === t.length ? n : ar(t), e), t, {
      ease: Array.isArray(i) ? i : sr(t, i),
    });
  return {
    calculatedDuration: e,
    next: (t) => ((a.value = o(t)), (a.done = t >= e), a),
  };
}
var lr = (e) => e !== null;
function ur(e, { repeat: t, repeatType: n = `loop` }, r, i = 1) {
  let a = e.filter(lr),
    o = i < 0 || (t && n !== `loop` && t % 2 == 1) ? 0 : a.length - 1;
  return !o || r === void 0 ? a[o] : r;
}
var dr = { decay: tr, inertia: tr, tween: cr, keyframes: cr, spring: Qn };
function fr(e) {
  typeof e.type == `string` && (e.type = dr[e.type]);
}
var pr = class {
    constructor() {
      this.updateFinished();
    }
    get finished() {
      return this._finished;
    }
    updateFinished() {
      this._finished = new Promise((e) => {
        this.resolve = e;
      });
    }
    notifyFinished() {
      this.resolve();
    }
    then(e, t) {
      return this.finished.then(e, t);
    }
  },
  mr = (e) => e / 100,
  hr = class extends pr {
    constructor(e) {
      (super(),
        (this.state = `idle`),
        (this.startTime = null),
        (this.isStopped = !1),
        (this.currentTime = 0),
        (this.holdTime = null),
        (this.playbackSpeed = 1),
        (this.delayState = { done: !1, value: void 0 }),
        (this.stop = () => {
          let { motionValue: e } = this.options;
          (e && e.updatedAt !== At.now() && this.tick(At.now()),
            (this.isStopped = !0),
            this.state !== `idle` &&
              (this.teardown(), this.options.onStop?.()));
        }),
        (this.options = e),
        this.initAnimation(),
        this.play(),
        e.autoplay === !1 && this.pause());
    }
    initAnimation() {
      let { options: e } = this;
      fr(e);
      let {
          type: t = cr,
          repeat: n = 0,
          repeatDelay: r = 0,
          repeatType: i,
          velocity: a = 0,
        } = e,
        { keyframes: o } = e,
        s = t || cr;
      s !== cr &&
        typeof o[0] != `number` &&
        ((this.mixKeyframes = qe(mr, Ln(o[0], o[1]))), (o = [0, 100]));
      let c = s({ ...e, keyframes: o });
      (i === `mirror` &&
        (this.mirroredGenerator = s({
          ...e,
          keyframes: [...o].reverse(),
          velocity: -a,
        })),
        c.calculatedDuration === null && (c.calculatedDuration = Vn(c)));
      let { calculatedDuration: l } = c;
      ((this.calculatedDuration = l),
        (this.resolvedDuration = l + r),
        (this.totalDuration = this.resolvedDuration * (n + 1) - r),
        (this.generator = c));
    }
    updateTime(e) {
      let t = Math.round(e - this.startTime) * this.playbackSpeed;
      this.currentTime = this.holdTime === null ? t : this.holdTime;
    }
    tick(e, t = !1) {
      let {
        generator: n,
        totalDuration: r,
        mixKeyframes: i,
        mirroredGenerator: a,
        resolvedDuration: o,
        calculatedDuration: s,
      } = this;
      if (this.startTime === null) return n.next(0);
      let {
        delay: c = 0,
        keyframes: l,
        repeat: u,
        repeatType: d,
        repeatDelay: f,
        type: p,
        onUpdate: m,
        finalKeyframe: h,
      } = this.options;
      (this.speed > 0
        ? (this.startTime = Math.min(this.startTime, e))
        : this.speed < 0 &&
          (this.startTime = Math.min(e - r / this.speed, this.startTime)),
        t ? (this.currentTime = e) : this.updateTime(e));
      let g = this.currentTime - c * (this.playbackSpeed >= 0 ? 1 : -1),
        _ = this.playbackSpeed >= 0 ? g < 0 : g > r;
      ((this.currentTime = Math.max(g, 0)),
        this.state === `finished` &&
          this.holdTime === null &&
          (this.currentTime = r));
      let v = this.currentTime,
        y = n;
      if (u) {
        let e = Math.min(this.currentTime, r) / o,
          t = Math.floor(e),
          n = e % 1;
        (!n && e >= 1 && (n = 1),
          n === 1 && t--,
          (t = Math.min(t, u + 1)),
          t % 2 &&
            (d === `reverse`
              ? ((n = 1 - n), f && (n -= f / o))
              : d === `mirror` && (y = a)),
          (v = Be(0, 1, n) * o));
      }
      let b;
      (_
        ? ((this.delayState.value = l[0]), (b = this.delayState))
        : (b = y.next(v)),
        i && !_ && (b.value = i(b.value)));
      let { done: x } = b;
      !_ &&
        s !== null &&
        (x =
          this.playbackSpeed >= 0
            ? this.currentTime >= r
            : this.currentTime <= 0);
      let S =
        this.holdTime === null &&
        (this.state === `finished` || (this.state === `running` && x));
      return (
        S && p !== tr && (b.value = ur(l, this.options, h, this.speed)),
        m && m(b.value),
        S && this.finish(),
        b
      );
    }
    then(e, t) {
      return this.finished.then(e, t);
    }
    get duration() {
      return Ze(this.calculatedDuration);
    }
    get iterationDuration() {
      let { delay: e = 0 } = this.options || {};
      return this.duration + Ze(e);
    }
    get time() {
      return Ze(this.currentTime);
    }
    set time(e) {
      ((e = Xe(e)),
        (this.currentTime = e),
        this.startTime === null ||
        this.holdTime !== null ||
        this.playbackSpeed === 0
          ? (this.holdTime = e)
          : this.driver &&
            (this.startTime = this.driver.now() - e / this.playbackSpeed),
        this.driver
          ? this.driver.start(!1)
          : ((this.startTime = 0),
            (this.state = `paused`),
            (this.holdTime = e),
            this.tick(e)));
    }
    getGeneratorVelocity() {
      let e = this.currentTime;
      return e <= 0
        ? this.options.velocity || 0
        : this.generator.velocity
          ? this.generator.velocity(e)
          : er(
              (e) => this.generator.next(e).value,
              e,
              this.generator.next(e).value,
            );
    }
    get speed() {
      return this.playbackSpeed;
    }
    set speed(e) {
      let t = this.playbackSpeed !== e;
      (t && this.driver && this.updateTime(At.now()),
        (this.playbackSpeed = e),
        t && this.driver && (this.time = Ze(this.currentTime)));
    }
    play() {
      if (this.isStopped) return;
      let { driver: e = Rn, startTime: t } = this.options;
      ((this.driver ||= e((e) => this.tick(e))), this.options.onPlay?.());
      let n = this.driver.now();
      (this.state === `finished`
        ? (this.updateFinished(), (this.startTime = n))
        : this.holdTime === null
          ? (this.startTime ||= t ?? n)
          : (this.startTime = n - this.holdTime),
        this.state === `finished` &&
          this.speed < 0 &&
          (this.startTime += this.calculatedDuration),
        (this.holdTime = null),
        (this.state = `running`),
        this.driver.start());
    }
    pause() {
      ((this.state = `paused`),
        this.updateTime(At.now()),
        (this.holdTime = this.currentTime));
    }
    complete() {
      (this.state !== `running` && this.play(),
        (this.state = `finished`),
        (this.holdTime = null));
    }
    finish() {
      (this.notifyFinished(),
        this.teardown(),
        (this.state = `finished`),
        this.options.onComplete?.());
    }
    cancel() {
      ((this.holdTime = null),
        (this.startTime = 0),
        this.tick(0),
        this.teardown(),
        this.options.onCancel?.());
    }
    teardown() {
      ((this.state = `idle`),
        this.stopDriver(),
        (this.startTime = this.holdTime = null));
    }
    stopDriver() {
      this.driver &&= (this.driver.stop(), void 0);
    }
    sample(e) {
      return ((this.startTime = 0), this.tick(e, !0));
    }
    attachTimeline(e) {
      return (
        this.options.allowFlatten &&
          ((this.options.type = `keyframes`),
          (this.options.ease = `linear`),
          this.initAnimation()),
        this.driver?.stop(),
        e.observe(this)
      );
    }
  };
function gr(e) {
  for (let t = 1; t < e.length; t++) e[t] ?? (e[t] = e[t - 1]);
}
var _r = (e) => (e * 180) / Math.PI,
  vr = (e) => br(_r(Math.atan2(e[1], e[0]))),
  yr = {
    x: 4,
    y: 5,
    translateX: 4,
    translateY: 5,
    scaleX: 0,
    scaleY: 3,
    scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
    rotate: vr,
    rotateZ: vr,
    skewX: (e) => _r(Math.atan(e[1])),
    skewY: (e) => _r(Math.atan(e[2])),
    skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2,
  },
  br = (e) => ((e %= 360), e < 0 && (e += 360), e),
  xr = vr,
  Sr = (e) => Math.sqrt(e[0] * e[0] + e[1] * e[1]),
  Cr = (e) => Math.sqrt(e[4] * e[4] + e[5] * e[5]),
  wr = {
    x: 12,
    y: 13,
    z: 14,
    translateX: 12,
    translateY: 13,
    translateZ: 14,
    scaleX: Sr,
    scaleY: Cr,
    scale: (e) => (Sr(e) + Cr(e)) / 2,
    rotateX: (e) => br(_r(Math.atan2(e[6], e[5]))),
    rotateY: (e) => br(_r(Math.atan2(-e[2], e[0]))),
    rotateZ: xr,
    rotate: xr,
    skewX: (e) => _r(Math.atan(e[4])),
    skewY: (e) => _r(Math.atan(e[1])),
    skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2,
  };
function Tr(e) {
  return +!!e.includes(`scale`);
}
function Er(e, t) {
  if (!e || e === `none`) return Tr(t);
  let n = e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u),
    r,
    i;
  if (n) ((r = wr), (i = n));
  else {
    let t = e.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    ((r = yr), (i = t));
  }
  if (!i) return Tr(t);
  let a = r[t],
    o = i[1].split(`,`).map(Or);
  return typeof a == `function` ? a(o) : o[a];
}
var Dr = (e, t) => {
  let { transform: n = `none` } = getComputedStyle(e);
  return Er(n, t);
};
function Or(e) {
  return parseFloat(e.trim());
}
var kr = [
    `transformPerspective`,
    `x`,
    `y`,
    `z`,
    `translateX`,
    `translateY`,
    `translateZ`,
    `scale`,
    `scaleX`,
    `scaleY`,
    `rotate`,
    `rotateX`,
    `rotateY`,
    `rotateZ`,
    `skew`,
    `skewX`,
    `skewY`,
  ],
  Ar = new Set([...kr, `pathRotation`]),
  jr = (e) => e === Lt || e === P,
  Mr = new Set([`x`, `y`, `z`]),
  Nr = kr.filter((e) => !Mr.has(e));
function Pr(e) {
  let t = [];
  return (
    Nr.forEach((n) => {
      let r = e.getValue(n);
      r !== void 0 && (t.push([n, r.get()]), r.set(+!!n.startsWith(`scale`)));
    }),
    t
  );
}
var Fr = {
  width: (
    { x: e },
    { paddingLeft: t = `0`, paddingRight: n = `0`, boxSizing: r },
  ) => {
    let i = e.max - e.min;
    return r === `border-box` ? i : i - parseFloat(t) - parseFloat(n);
  },
  height: (
    { y: e },
    { paddingTop: t = `0`, paddingBottom: n = `0`, boxSizing: r },
  ) => {
    let i = e.max - e.min;
    return r === `border-box` ? i : i - parseFloat(t) - parseFloat(n);
  },
  top: (e, { top: t }) => parseFloat(t),
  left: (e, { left: t }) => parseFloat(t),
  bottom: ({ y: e }, { top: t }) => parseFloat(t) + (e.max - e.min),
  right: ({ x: e }, { left: t }) => parseFloat(t) + (e.max - e.min),
  x: (e, { transform: t }) => Er(t, `x`),
  y: (e, { transform: t }) => Er(t, `y`),
};
((Fr.translateX = Fr.x), (Fr.translateY = Fr.y));
var Ir = new Set(),
  Lr = !1,
  Rr = !1,
  zr = !1;
function Br() {
  if (Rr) {
    let e = Array.from(Ir).filter((e) => e.needsMeasurement),
      t = new Set(e.map((e) => e.element)),
      n = new Map();
    (t.forEach((e) => {
      let t = Pr(e);
      t.length && (n.set(e, t), e.render());
    }),
      e.forEach((e) => e.measureInitialState()),
      t.forEach((e) => {
        e.render();
        let t = n.get(e);
        t &&
          t.forEach(([t, n]) => {
            e.getValue(t)?.set(n);
          });
      }),
      e.forEach((e) => e.measureEndState()),
      e.forEach((e) => {
        e.suspendedScrollY !== void 0 && window.scrollTo(0, e.suspendedScrollY);
      }));
  }
  ((Rr = !1), (Lr = !1), Ir.forEach((e) => e.complete(zr)), Ir.clear());
}
function Vr() {
  Ir.forEach((e) => {
    (e.readKeyframes(), e.needsMeasurement && (Rr = !0));
  });
}
function Hr() {
  ((zr = !0), Vr(), Br(), (zr = !1));
}
var Ur = class {
    constructor(e, t, n, r, i, a = !1) {
      ((this.state = `pending`),
        (this.isAsync = !1),
        (this.needsMeasurement = !1),
        (this.unresolvedKeyframes = [...e]),
        (this.onComplete = t),
        (this.name = n),
        (this.motionValue = r),
        (this.element = i),
        (this.isAsync = a));
    }
    scheduleResolve() {
      ((this.state = `scheduled`),
        this.isAsync
          ? (Ir.add(this),
            Lr || ((Lr = !0), M.read(Vr), M.resolveKeyframes(Br)))
          : (this.readKeyframes(), this.complete()));
    }
    readKeyframes() {
      let {
        unresolvedKeyframes: e,
        name: t,
        element: n,
        motionValue: r,
      } = this;
      if (e[0] === null) {
        let i = r?.get(),
          a = e[e.length - 1];
        if (i !== void 0) e[0] = i;
        else if (n && t) {
          let r = n.readValue(t, a);
          r != null && (e[0] = r);
        }
        (e[0] === void 0 && (e[0] = a), r && i === void 0 && r.set(e[0]));
      }
      gr(e);
    }
    setFinalKeyframe() {}
    measureInitialState() {}
    renderEndStyles() {}
    measureEndState() {}
    complete(e = !1) {
      ((this.state = `complete`),
        this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, e),
        Ir.delete(this));
    }
    cancel() {
      this.state === `scheduled` && (Ir.delete(this), (this.state = `pending`));
    }
    resume() {
      this.state === `pending` && this.scheduleResolve();
    }
  },
  Wr = (e) => e.startsWith(`--`);
function Gr(e, t, n) {
  Wr(t) ? e.style.setProperty(t, n) : (e.style[t] = n);
}
var Kr = {};
function qr(e, t) {
  let n = Ge(e);
  return () => Kr[t] ?? n();
}
var Jr = qr(() => window.ScrollTimeline !== void 0, `scrollTimeline`),
  Yr = qr(() => {
    try {
      document
        .createElement(`div`)
        .animate({ opacity: 0 }, { easing: `linear(0, 1)` });
    } catch {
      return !1;
    }
    return !0;
  }, `linearEasing`),
  Xr = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`,
  Zr = {
    linear: `linear`,
    ease: `ease`,
    easeIn: `ease-in`,
    easeOut: `ease-out`,
    easeInOut: `ease-in-out`,
    circIn: Xr([0, 0.65, 0.55, 1]),
    circOut: Xr([0.55, 0, 1, 0.45]),
    backIn: Xr([0.31, 0.01, 0.66, -0.59]),
    backOut: Xr([0.33, 1.53, 0.69, 0.99]),
  };
function Qr(e, t) {
  if (e)
    return typeof e == `function`
      ? Yr()
        ? zn(e, t)
        : `ease-out`
      : _t(e)
        ? Xr(e)
        : Array.isArray(e)
          ? e.map((e) => Qr(e, t) || Zr.easeOut)
          : Zr[e];
}
function $r(
  e,
  t,
  n,
  {
    delay: r = 0,
    duration: i = 300,
    repeat: a = 0,
    repeatType: o = `loop`,
    ease: s = `easeOut`,
    times: c,
  } = {},
  l = void 0,
) {
  let u = { [t]: n };
  c && (u.offset = c);
  let d = Qr(s, i);
  Array.isArray(d) && (u.easing = d);
  let f = {
    delay: r,
    duration: i,
    easing: Array.isArray(d) ? `linear` : d,
    fill: `both`,
    iterations: a + 1,
    direction: o === `reverse` ? `alternate` : `normal`,
  };
  return (l && (f.pseudoElement = l), e.animate(u, f));
}
function ei(e) {
  return typeof e == `function` && `applyToOptions` in e;
}
function ti({ type: e, ...t }) {
  return ei(e) && Yr()
    ? e.applyToOptions(t)
    : ((t.duration ??= 300), (t.ease ??= `easeOut`), t);
}
var ni = class extends pr {
    constructor(e) {
      if (
        (super(),
        (this.finishedTime = null),
        (this.isStopped = !1),
        (this.manualStartTime = null),
        !e)
      )
        return;
      let {
        element: t,
        name: n,
        keyframes: r,
        pseudoElement: i,
        allowFlatten: a = !1,
        finalKeyframe: o,
        onComplete: s,
      } = e;
      ((this.isPseudoElement = !!i),
        (this.allowFlatten = a),
        (this.options = e),
        e.type);
      let c = ti(e);
      ((this.animation = $r(t, n, r, c, i)),
        c.autoplay === !1 && this.animation.pause(),
        (this.animation.onfinish = () => {
          if (((this.finishedTime = this.time), !i)) {
            let e = ur(r, this.options, o, this.speed);
            (this.updateMotionValue && this.updateMotionValue(e),
              Gr(t, n, e),
              this.animation.cancel());
          }
          (s?.(), this.notifyFinished());
        }));
    }
    play() {
      this.isStopped ||
        ((this.manualStartTime = null),
        this.animation.play(),
        this.state === `finished` && this.updateFinished());
    }
    pause() {
      this.animation.pause();
    }
    complete() {
      this.animation.finish?.();
    }
    cancel() {
      try {
        this.animation.cancel();
      } catch {}
    }
    stop() {
      if (this.isStopped) return;
      this.isStopped = !0;
      let { state: e } = this;
      e !== `idle` &&
        e !== `finished` &&
        (this.updateMotionValue
          ? this.updateMotionValue()
          : this.commitStyles(),
        this.isPseudoElement || this.cancel());
    }
    commitStyles() {
      let e = this.options?.element;
      !this.isPseudoElement &&
        e?.isConnected &&
        this.animation.commitStyles?.();
    }
    get duration() {
      let e = this.animation.effect?.getComputedTiming?.().duration || 0;
      return Ze(Number(e));
    }
    get iterationDuration() {
      let { delay: e = 0 } = this.options || {};
      return this.duration + Ze(e);
    }
    get time() {
      return Ze(Number(this.animation.currentTime) || 0);
    }
    set time(e) {
      let t = this.finishedTime !== null;
      ((this.manualStartTime = null),
        (this.finishedTime = null),
        (this.animation.currentTime = Xe(e)),
        t && this.animation.pause());
    }
    get speed() {
      return this.animation.playbackRate;
    }
    set speed(e) {
      (e < 0 && (this.finishedTime = null), (this.animation.playbackRate = e));
    }
    get state() {
      return this.finishedTime === null ? this.animation.playState : `finished`;
    }
    get startTime() {
      return this.manualStartTime ?? Number(this.animation.startTime);
    }
    set startTime(e) {
      this.manualStartTime = this.animation.startTime = e;
    }
    attachTimeline({ timeline: e, rangeStart: t, rangeEnd: n, observe: r }) {
      return (
        this.allowFlatten &&
          this.animation.effect?.updateTiming({ easing: `linear` }),
        (this.animation.onfinish = null),
        e && Jr()
          ? ((this.animation.timeline = e),
            t && (this.animation.rangeStart = t),
            n && (this.animation.rangeEnd = n),
            Ke)
          : r(this)
      );
    }
  },
  ri = { anticipate: lt, backInOut: ct, circInOut: ft };
function ii(e) {
  return e in ri;
}
function ai(e) {
  typeof e.ease == `string` && ii(e.ease) && (e.ease = ri[e.ease]);
}
var oi = 10,
  si = class extends ni {
    constructor(e) {
      (ai(e),
        fr(e),
        super(e),
        e.startTime !== void 0 &&
          e.autoplay !== !1 &&
          (this.startTime = e.startTime),
        (this.options = e));
    }
    updateMotionValue(e) {
      let {
        motionValue: t,
        onUpdate: n,
        onComplete: r,
        element: i,
        ...a
      } = this.options;
      if (!t) return;
      if (e !== void 0) {
        t.set(e);
        return;
      }
      let o = new hr({ ...a, autoplay: !1 }),
        s = Math.max(oi, At.now() - this.startTime),
        c = Be(0, oi, s - oi),
        l = o.sample(s).value,
        { name: u } = this.options;
      (i && u && Gr(i, u, l),
        t.setWithVelocity(o.sample(Math.max(0, s - c)).value, l, c),
        o.stop());
    }
  },
  ci = (e, t) =>
    t !== `zIndex` &&
    !!(
      typeof e == `number` ||
      Array.isArray(e) ||
      (typeof e == `string` &&
        (bn.test(e) || e === `0`) &&
        !e.startsWith(`url(`))
    );
function li(e) {
  let t = e[0];
  if (e.length === 1) return !0;
  for (let n = 0; n < e.length; n++) if (e[n] !== t) return !0;
}
function ui(e, t, n, r) {
  let i = e[0];
  if (i === null) return !1;
  if (t === `display` || t === `visibility`) return !0;
  let a = e[e.length - 1],
    o = ci(i, t),
    s = ci(a, t);
  return (
    `${t}${i}${a}${o ? a : i}`,
    !o || !s ? !1 : li(e) || ((n === `spring` || ei(n)) && r)
  );
}
function di(e) {
  ((e.duration = 0), (e.type = `keyframes`));
}
var fi = new Set([
    `opacity`,
    `clipPath`,
    `filter`,
    `transform`,
    `backgroundColor`,
  ]),
  pi = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function mi(e) {
  for (let t = 0; t < e.length; t++)
    if (typeof e[t] == `string` && pi.test(e[t])) return !0;
  return !1;
}
var hi = new Set([
    `color`,
    `backgroundColor`,
    `outlineColor`,
    `fill`,
    `stroke`,
    `borderColor`,
    `borderTopColor`,
    `borderRightColor`,
    `borderBottomColor`,
    `borderLeftColor`,
  ]),
  gi = Ge(() => Object.hasOwnProperty.call(Element.prototype, `animate`));
function _i(e) {
  let {
      motionValue: t,
      name: n,
      repeatDelay: r,
      repeatType: i,
      damping: a,
      type: o,
      keyframes: s,
    } = e,
    c = t?.owner?.current;
  if (!(c instanceof HTMLElement) && !(c instanceof SVGElement)) return !1;
  let { onUpdate: l, transformTemplate: u } = t.owner.getProps();
  return (
    gi() &&
    n &&
    (fi.has(n) || (hi.has(n) && mi(s))) &&
    (n !== `transform` || !u) &&
    !l &&
    !r &&
    i !== `mirror` &&
    a !== 0 &&
    o !== `inertia`
  );
}
var vi = 40,
  yi = class extends pr {
    constructor({
      autoplay: e = !0,
      delay: t = 0,
      type: n = `keyframes`,
      repeat: r = 0,
      repeatDelay: i = 0,
      repeatType: a = `loop`,
      keyframes: o,
      name: s,
      motionValue: c,
      element: l,
      ...u
    }) {
      (super(),
        (this.stop = () => {
          (this._animation && (this._animation.stop(), this.stopTimeline?.()),
            this.keyframeResolver?.cancel());
        }),
        (this.createdAt = At.now()));
      let d = {
          autoplay: e,
          delay: t,
          type: n,
          repeat: r,
          repeatDelay: i,
          repeatType: a,
          name: s,
          motionValue: c,
          element: l,
          ...u,
        },
        f = l?.KeyframeResolver || Ur;
      ((this.keyframeResolver = new f(
        o,
        (e, t, n) => this.onKeyframesResolved(e, t, d, !n),
        s,
        c,
        l,
      )),
        this.keyframeResolver?.scheduleResolve());
    }
    onKeyframesResolved(e, t, n, r) {
      this.keyframeResolver = void 0;
      let {
        name: i,
        type: a,
        velocity: o,
        delay: s,
        isHandoff: c,
        onUpdate: l,
      } = n;
      this.resolvedAt = At.now();
      let u = !0;
      ui(e, i, a, o) ||
        ((u = !1),
        (Ve.instantAnimations || !s) && l?.(ur(e, n, t)),
        (e[0] = e[e.length - 1]),
        di(n),
        (n.repeat = 0));
      let d = {
          startTime: r
            ? this.resolvedAt && this.resolvedAt - this.createdAt > vi
              ? this.resolvedAt
              : this.createdAt
            : void 0,
          finalKeyframe: t,
          ...n,
          keyframes: e,
        },
        f = u && !c && _i(d),
        p = d.motionValue?.owner?.current,
        m;
      if (f)
        try {
          m = new si({ ...d, element: p });
        } catch {
          m = new hr(d);
        }
      else m = new hr(d);
      (m.finished
        .then(() => {
          this.notifyFinished();
        })
        .catch(Ke),
        (this.pendingTimeline &&=
          ((this.stopTimeline = m.attachTimeline(this.pendingTimeline)),
          void 0)),
        (this._animation = m));
    }
    get finished() {
      return this._animation ? this.animation.finished : this._finished;
    }
    then(e, t) {
      return this.finished.finally(e).then(() => {});
    }
    get animation() {
      return (
        this._animation || (this.keyframeResolver?.resume(), Hr()),
        this._animation
      );
    }
    get duration() {
      return this.animation.duration;
    }
    get iterationDuration() {
      return this.animation.iterationDuration;
    }
    get time() {
      return this.animation.time;
    }
    set time(e) {
      this.animation.time = e;
    }
    get speed() {
      return this.animation.speed;
    }
    get state() {
      return this.animation.state;
    }
    set speed(e) {
      this.animation.speed = e;
    }
    get startTime() {
      return this.animation.startTime;
    }
    attachTimeline(e) {
      return (
        this._animation
          ? (this.stopTimeline = this.animation.attachTimeline(e))
          : (this.pendingTimeline = e),
        () => this.stop()
      );
    }
    play() {
      this.animation.play();
    }
    pause() {
      this.animation.pause();
    }
    complete() {
      this.animation.complete();
    }
    cancel() {
      (this._animation && this.animation.cancel(),
        this.keyframeResolver?.cancel());
    }
  };
function bi(e, t, n, r = 0, i = 1) {
  let a = Array.from(e)
      .sort((e, t) => e.sortNodePosition(t))
      .indexOf(t),
    o = e.size,
    s = (o - 1) * r;
  return typeof n == `function` ? n(a, o) : i === 1 ? a * r : s - a * r;
}
var xi = 30,
  Si = (e) => !isNaN(parseFloat(e)),
  Ci = { current: void 0 },
  wi = class {
    constructor(e, t = {}) {
      ((this.canTrackVelocity = null),
        (this.events = {}),
        (this.updateAndNotify = (e) => {
          let t = At.now();
          if (
            (this.updatedAt !== t && this.setPrevFrameValue(),
            (this.prev = this.current),
            this.setCurrent(e),
            this.current !== this.prev &&
              (this.events.change?.notify(this.current), this.dependents))
          )
            for (let e of this.dependents) e.dirty();
        }),
        (this.hasAnimated = !1),
        this.setCurrent(e),
        (this.owner = t.owner));
    }
    setCurrent(e) {
      ((this.current = e),
        (this.updatedAt = At.now()),
        this.canTrackVelocity === null &&
          e !== void 0 &&
          (this.canTrackVelocity = Si(this.current)));
    }
    setPrevFrameValue(e = this.current) {
      ((this.prevFrameValue = e), (this.prevUpdatedAt = this.updatedAt));
    }
    onChange(e) {
      return this.on(`change`, e);
    }
    on(e, t) {
      this.events[e] || (this.events[e] = new Ye());
      let n = this.events[e].add(t);
      return e === `change`
        ? () => {
            (n(),
              M.read(() => {
                this.events.change.getSize() || this.stop();
              }));
          }
        : n;
    }
    clearListeners() {
      for (let e in this.events) this.events[e].clear();
    }
    attach(e, t) {
      ((this.passiveEffect = e), (this.stopPassiveEffect = t));
    }
    set(e) {
      this.passiveEffect
        ? this.passiveEffect(e, this.updateAndNotify)
        : this.updateAndNotify(e);
    }
    setWithVelocity(e, t, n) {
      (this.set(t),
        (this.prev = void 0),
        (this.prevFrameValue = e),
        (this.prevUpdatedAt = this.updatedAt - n));
    }
    jump(e, t = !0) {
      (this.updateAndNotify(e),
        (this.prev = e),
        (this.prevUpdatedAt = this.prevFrameValue = void 0),
        t && this.stop(),
        this.stopPassiveEffect && this.stopPassiveEffect());
    }
    dirty() {
      this.events.change?.notify(this.current);
    }
    addDependent(e) {
      ((this.dependents ||= new Set()), this.dependents.add(e));
    }
    removeDependent(e) {
      this.dependents && this.dependents.delete(e);
    }
    get() {
      return (Ci.current && Ci.current.push(this), this.current);
    }
    getPrevious() {
      return this.prev;
    }
    getVelocity() {
      let e = At.now();
      if (
        !this.canTrackVelocity ||
        this.prevFrameValue === void 0 ||
        e - this.updatedAt > xi
      )
        return 0;
      let t = Math.min(this.updatedAt - this.prevUpdatedAt, xi);
      return Qe(parseFloat(this.current) - parseFloat(this.prevFrameValue), t);
    }
    start(e) {
      return (
        this.stop(),
        new Promise((t) => {
          ((this.hasAnimated = !0),
            (this.animation = e(t)),
            this.events.animationStart && this.events.animationStart.notify());
        }).then(() => {
          (this.events.animationComplete &&
            this.events.animationComplete.notify(),
            this.clearAnimation());
        })
      );
    }
    stop() {
      (this.animation &&
        (this.animation.stop(),
        this.events.animationCancel && this.events.animationCancel.notify()),
        this.clearAnimation());
    }
    isAnimating() {
      return !!this.animation;
    }
    clearAnimation() {
      delete this.animation;
    }
    destroy() {
      (this.dependents?.clear(),
        this.events.destroy?.notify(),
        this.clearListeners(),
        this.stop(),
        this.stopPassiveEffect && this.stopPassiveEffect());
    }
  };
function Ti(e, t) {
  return new wi(e, t);
}
function Ei(e, t) {
  if (e?.inherit && t) {
    let { inherit: n, ...r } = e;
    return { ...t, ...r };
  }
  return e;
}
function Di(e, t) {
  let n = e?.[t] ?? e?.default ?? e;
  return n === e ? n : Ei(n, e);
}
var Oi = { type: `spring`, stiffness: 500, damping: 25, restSpeed: 10 },
  ki = (e) => ({
    type: `spring`,
    stiffness: 550,
    damping: e === 0 ? 2 * Math.sqrt(550) : 30,
    restSpeed: 10,
  }),
  Ai = { type: `keyframes`, duration: 0.8 },
  ji = { type: `keyframes`, ease: [0.25, 0.1, 0.35, 1], duration: 0.3 },
  Mi = (e, { keyframes: t }) =>
    t.length > 2
      ? Ai
      : Ar.has(e)
        ? e.startsWith(`scale`)
          ? ki(t[1])
          : Oi
        : ji,
  Ni = new Set([
    `when`,
    `delay`,
    `delayChildren`,
    `staggerChildren`,
    `staggerDirection`,
    `repeat`,
    `repeatType`,
    `repeatDelay`,
    `from`,
    `elapsed`,
  ]);
function Pi(e) {
  for (let t in e) if (!Ni.has(t)) return !0;
  return !1;
}
var Fi =
    (e, t, n, r = {}, i, a) =>
    (o) => {
      let s = Di(r, e) || {},
        c = s.delay || r.delay || 0,
        { elapsed: l = 0 } = r;
      l -= Xe(c);
      let u = {
        keyframes: Array.isArray(n) ? n : [null, n],
        ease: `easeOut`,
        velocity: t.getVelocity(),
        ...s,
        delay: -l,
        onUpdate: (e) => {
          (t.set(e), s.onUpdate && s.onUpdate(e));
        },
        onComplete: () => {
          (o(), s.onComplete && s.onComplete());
        },
        name: e,
        motionValue: t,
        element: a ? void 0 : i,
      };
      (Pi(s) || Object.assign(u, Mi(e, u)),
        (u.duration &&= Xe(u.duration)),
        (u.repeatDelay &&= Xe(u.repeatDelay)),
        u.from !== void 0 && (u.keyframes[0] = u.from));
      let d = !1;
      if (
        ((u.type === !1 || (u.duration === 0 && !u.repeatDelay)) &&
          (di(u), u.delay === 0 && (d = !0)),
        (Ve.instantAnimations ||
          Ve.skipAnimations ||
          i?.shouldSkipAnimations ||
          s.skipAnimations) &&
          ((d = !0), di(u), (u.delay = 0)),
        (u.allowFlatten = !s.type && !s.ease),
        d && !a && t.get() !== void 0)
      ) {
        let e = ur(u.keyframes, s);
        if (e !== void 0) {
          M.update(() => {
            (u.onUpdate(e), u.onComplete());
          });
          return;
        }
      }
      return s.isSync ? new hr(u) : new yi(u);
    },
  Ii = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function Li(e) {
  let t = Ii.exec(e);
  if (!t) return [,];
  let [, n, r, i] = t;
  return [`--${n ?? r}`, i];
}
function Ri(e, t, n = 1) {
  `${e}`;
  let [r, i] = Li(e);
  if (!r) return;
  let a = window.getComputedStyle(t).getPropertyValue(r);
  if (a) {
    let e = a.trim();
    return He(e) ? parseFloat(e) : e;
  }
  return Pt(i) ? Ri(i, t, n + 1) : i;
}
function zi(e) {
  let t = [{}, {}];
  return (
    e?.values.forEach((e, n) => {
      ((t[0][n] = e.get()), (t[1][n] = e.getVelocity()));
    }),
    t
  );
}
function Bi(e, t, n, r) {
  if (typeof t == `function`) {
    let [i, a] = zi(r);
    t = t(n === void 0 ? e.custom : n, i, a);
  }
  if (
    (typeof t == `string` && (t = e.variants && e.variants[t]),
    typeof t == `function`)
  ) {
    let [i, a] = zi(r);
    t = t(n === void 0 ? e.custom : n, i, a);
  }
  return t;
}
function Vi(e, t, n) {
  let r = e.getProps();
  return Bi(r, t, n === void 0 ? r.custom : n, e);
}
var Hi = new Set([`width`, `height`, `top`, `left`, `right`, `bottom`, ...kr]),
  Ui = (e) => Array.isArray(e);
function Wi(e, t, n) {
  e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, Ti(n));
}
function Gi(e) {
  return Ui(e) ? e[e.length - 1] || 0 : e;
}
function Ki(e, t) {
  let { transitionEnd: n = {}, transition: r = {}, ...i } = Vi(e, t) || {};
  i = { ...i, ...n };
  for (let t in i) Wi(e, t, Gi(i[t]));
}
var qi = (e) => !!(e && e.getVelocity);
function Ji(e) {
  return !!(qi(e) && e.add);
}
function Yi(e, t) {
  let n = e.getValue(`willChange`);
  if (Ji(n)) return n.add(t);
  if (!n && Ve.WillChange) {
    let n = new Ve.WillChange(`auto`);
    (e.addValue(`willChange`, n), n.add(t));
  }
}
function Xi(e) {
  return e.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`);
}
var Zi = `data-` + Xi(`framerAppearId`);
function Qi(e) {
  return e.props[Zi];
}
function $i({ protectedKeys: e, needsAnimating: t }, n) {
  let r = e.hasOwnProperty(n) && t[n] !== !0;
  return ((t[n] = !1), r);
}
function ea(e, t, { delay: n = 0, transitionOverride: r, type: i } = {}) {
  let { transition: a, transitionEnd: o, ...s } = t,
    c = e.getDefaultTransition();
  a = a ? Ei(a, c) : c;
  let l = a?.reduceMotion,
    u = a?.skipAnimations;
  r && (a = r);
  let d = [],
    f = i && e.animationState && e.animationState.getState()[i],
    p = a?.path;
  p && p.animateVisualElement(e, s, a, n, d);
  for (let t in s) {
    let r = e.getValue(t, e.latestValues[t] ?? null),
      i = s[t];
    if (i === void 0 || (f && $i(f, t))) continue;
    let o = { delay: n, ...Di(a || {}, t) };
    u && (o.skipAnimations = !0);
    let c = r.get();
    if (
      c !== void 0 &&
      !r.isAnimating() &&
      !Array.isArray(i) &&
      i === c &&
      !o.velocity
    ) {
      M.update(() => r.set(i));
      continue;
    }
    let p = !1;
    if (window.MotionHandoffAnimation) {
      let n = Qi(e);
      if (n) {
        let e = window.MotionHandoffAnimation(n, t, M);
        e !== null && ((o.startTime = e), (p = !0));
      }
    }
    Yi(e, t);
    let m = l ?? e.shouldReduceMotion;
    r.start(Fi(t, r, i, m && Hi.has(t) ? { type: !1 } : o, e, p));
    let h = r.animation;
    h && d.push(h);
  }
  if (o) {
    let t = () =>
      M.update(() => {
        o && Ki(e, o);
      });
    d.length ? Promise.all(d).then(t) : t();
  }
  return d;
}
function ta(e, t, n = {}) {
  let r = Vi(e, t, n.type === `exit` ? e.presenceContext?.custom : void 0),
    { transition: i = e.getDefaultTransition() || {} } = r || {};
  n.transitionOverride && (i = n.transitionOverride);
  let a = r ? () => Promise.all(ea(e, r, n)) : () => Promise.resolve(),
    o =
      e.variantChildren && e.variantChildren.size
        ? (r = 0) => {
            let {
              delayChildren: a = 0,
              staggerChildren: o,
              staggerDirection: s,
            } = i;
            return na(e, t, r, a, o, s, n);
          }
        : () => Promise.resolve(),
    { when: s } = i;
  if (s) {
    let [e, t] = s === `beforeChildren` ? [a, o] : [o, a];
    return e().then(() => t());
  }
  return Promise.all([a(), o(n.delay)]);
}
function na(e, t, n = 0, r = 0, i = 0, a = 1, o) {
  let s = [];
  for (let c of e.variantChildren)
    (c.notify(`AnimationStart`, t),
      s.push(
        ta(c, t, {
          ...o,
          delay:
            n +
            (typeof r == `function` ? 0 : r) +
            bi(e.variantChildren, c, r, i, a),
        }).then(() => c.notify(`AnimationComplete`, t)),
      ));
  return Promise.all(s);
}
function ra(e, t, n = {}) {
  e.notify(`AnimationStart`, t);
  let r;
  if (Array.isArray(t)) {
    let i = t.map((t) => ta(e, t, n));
    r = Promise.all(i);
  } else if (typeof t == `string`) r = ta(e, t, n);
  else {
    let i = typeof t == `function` ? Vi(e, t, n.custom) : t;
    r = Promise.all(ea(e, i, n));
  }
  return r.then(() => {
    e.notify(`AnimationComplete`, t);
  });
}
var ia = { test: (e) => e === `auto`, parse: (e) => e },
  aa = (e) => (t) => t.test(e),
  oa = [Lt, P, Qt, N, en, $t, ia],
  L = (e) => oa.find(aa(e));
function R(e) {
  return typeof e == `number`
    ? e === 0
    : e === null || e === `none` || e === `0` || We(e);
}
var sa = new Set([`brightness`, `contrast`, `saturate`, `opacity`]);
function ca(e) {
  let [t, n] = e.slice(0, -1).split(`(`);
  if (t === `drop-shadow`) return e;
  let [r] = n.match(Vt) || [];
  if (!r) return e;
  let i = n.replace(r, ``),
    a = +!!sa.has(t);
  return (r !== n && (a *= 100), t + `(` + a + i + `)`);
}
var la = /\b([a-z-]*)\(.*?\)/gu,
  ua = {
    ...bn,
    getAnimatableNone: (e) => {
      let t = e.match(la);
      return t ? t.map(ca).join(` `) : e;
    },
  },
  da = {
    ...bn,
    getAnimatableNone: (e) => {
      let t = bn.parse(e);
      return bn.createTransformer(e)(
        t.map((e) =>
          typeof e == `number`
            ? 0
            : typeof e == `object`
              ? { ...e, alpha: 1 }
              : e,
        ),
      );
    },
  },
  fa = { ...Lt, transform: Math.round },
  pa = {
    borderWidth: P,
    borderTopWidth: P,
    borderRightWidth: P,
    borderBottomWidth: P,
    borderLeftWidth: P,
    borderRadius: P,
    borderTopLeftRadius: P,
    borderTopRightRadius: P,
    borderBottomRightRadius: P,
    borderBottomLeftRadius: P,
    width: P,
    maxWidth: P,
    height: P,
    maxHeight: P,
    top: P,
    right: P,
    bottom: P,
    left: P,
    inset: P,
    insetBlock: P,
    insetBlockStart: P,
    insetBlockEnd: P,
    insetInline: P,
    insetInlineStart: P,
    insetInlineEnd: P,
    padding: P,
    paddingTop: P,
    paddingRight: P,
    paddingBottom: P,
    paddingLeft: P,
    paddingBlock: P,
    paddingBlockStart: P,
    paddingBlockEnd: P,
    paddingInline: P,
    paddingInlineStart: P,
    paddingInlineEnd: P,
    margin: P,
    marginTop: P,
    marginRight: P,
    marginBottom: P,
    marginLeft: P,
    marginBlock: P,
    marginBlockStart: P,
    marginBlockEnd: P,
    marginInline: P,
    marginInlineStart: P,
    marginInlineEnd: P,
    fontSize: P,
    backgroundPositionX: P,
    backgroundPositionY: P,
    rotate: N,
    pathRotation: N,
    rotateX: N,
    rotateY: N,
    rotateZ: N,
    scale: zt,
    scaleX: zt,
    scaleY: zt,
    scaleZ: zt,
    skew: N,
    skewX: N,
    skewY: N,
    distance: P,
    translateX: P,
    translateY: P,
    translateZ: P,
    x: P,
    y: P,
    z: P,
    perspective: P,
    transformPerspective: P,
    opacity: Rt,
    originX: tn,
    originY: tn,
    originZ: P,
    zIndex: fa,
    fillOpacity: Rt,
    strokeOpacity: Rt,
    numOctaves: fa,
  },
  ma = {
    ...pa,
    color: rn,
    backgroundColor: rn,
    outlineColor: rn,
    fill: rn,
    stroke: rn,
    borderColor: rn,
    borderTopColor: rn,
    borderRightColor: rn,
    borderBottomColor: rn,
    borderLeftColor: rn,
    filter: ua,
    WebkitFilter: ua,
    mask: da,
    WebkitMask: da,
  },
  ha = (e) => ma[e],
  ga = new Set([ua, da]);
function _a(e, t) {
  let n = ha(e);
  return (
    ga.has(n) || (n = bn),
    n.getAnimatableNone ? n.getAnimatableNone(t) : void 0
  );
}
var va = new Set([`auto`, `none`, `0`]);
function ya(e, t, n) {
  let r = 0,
    i;
  for (; r < e.length && !i;) {
    let t = e[r];
    (typeof t == `string` && !va.has(t) && pn(t).values.length && (i = e[r]),
      r++);
  }
  if (i && n) for (let r of t) e[r] = _a(n, i);
}
var ba = class extends Ur {
    constructor(e, t, n, r, i) {
      super(e, t, n, r, i, !0);
    }
    readKeyframes() {
      let { unresolvedKeyframes: e, element: t, name: n } = this;
      if (!t || !t.current) return;
      super.readKeyframes();
      for (let n = 0; n < e.length; n++) {
        let r = e[n];
        if (typeof r == `string` && ((r = r.trim()), Pt(r))) {
          let i = Ri(r, t.current);
          (i !== void 0 && (e[n] = i),
            n === e.length - 1 && (this.finalKeyframe = r));
        }
      }
      if ((this.resolveNoneKeyframes(), !Hi.has(n) || e.length !== 2)) return;
      let [r, i] = e,
        a = L(r),
        o = L(i);
      if (It(r) !== It(i) && Fr[n]) this.needsMeasurement = !0;
      else if (a !== o) {
        if (jr(a) && jr(o))
          for (let t = 0; t < e.length; t++) {
            let n = e[t];
            typeof n == `string` && (e[t] = parseFloat(n));
          }
        else Fr[n] && (this.needsMeasurement = !0);
      }
    }
    resolveNoneKeyframes() {
      let { unresolvedKeyframes: e, name: t } = this,
        n = [];
      for (let t = 0; t < e.length; t++)
        (e[t] === null || R(e[t])) && n.push(t);
      n.length && ya(e, n, t);
    }
    measureInitialState() {
      let { element: e, unresolvedKeyframes: t, name: n } = this;
      if (!e || !e.current) return;
      (n === `height` && (this.suspendedScrollY = window.pageYOffset),
        (this.measuredOrigin = Fr[n](
          e.measureViewportBox(),
          window.getComputedStyle(e.current),
        )),
        (t[0] = this.measuredOrigin));
      let r = t[t.length - 1];
      r !== void 0 && e.getValue(n, r).jump(r, !1);
    }
    measureEndState() {
      let { element: e, name: t, unresolvedKeyframes: n } = this;
      if (!e || !e.current) return;
      let r = e.getValue(t);
      r && r.jump(this.measuredOrigin, !1);
      let i = n.length - 1,
        a = n[i];
      ((n[i] = Fr[t](
        e.measureViewportBox(),
        window.getComputedStyle(e.current),
      )),
        a !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = a),
        this.removedTransforms?.length &&
          this.removedTransforms.forEach(([t, n]) => {
            e.getValue(t).set(n);
          }),
        this.resolveNoneKeyframes());
    }
  },
  xa = [
    `borderTopLeftRadius`,
    `borderTopRightRadius`,
    `borderBottomRightRadius`,
    `borderBottomLeftRadius`,
  ];
function Sa(e, t, n) {
  if (e == null) return [];
  if (e instanceof EventTarget) return [e];
  if (typeof e == `string`) {
    let r = document;
    t && (r = t.current);
    let i = n?.[e] ?? r.querySelectorAll(e);
    return i ? Array.from(i) : [];
  }
  return Array.from(e).filter((e) => e != null);
}
var Ca = (e, t) => (t && typeof e == `number` ? t.transform(e) : e);
function wa(e) {
  return Ue(e) && `offsetHeight` in e && !(`ownerSVGElement` in e);
}
var { schedule: Ta, cancel: Ea } = wt(queueMicrotask, !1),
  z = { x: !1, y: !1 };
function Da() {
  return z.x || z.y;
}
function Oa(e) {
  return e === `x` || e === `y`
    ? z[e]
      ? null
      : ((z[e] = !0),
        () => {
          z[e] = !1;
        })
    : z.x || z.y
      ? null
      : ((z.x = z.y = !0),
        () => {
          z.x = z.y = !1;
        });
}
function ka(e, t) {
  let n = Sa(e),
    r = new AbortController();
  return [n, { passive: !0, ...t, signal: r.signal }, () => r.abort()];
}
function Aa(e) {
  return !(e.pointerType === `touch` || Da());
}
function ja(e, t, n = {}) {
  let [r, i, a] = ka(e, n);
  return (
    r.forEach((e) => {
      let n = !1,
        r = !1,
        a,
        o = () => {
          e.removeEventListener(`pointerleave`, u);
        },
        s = (e) => {
          ((a &&= (a(e), void 0)), o());
        },
        c = (e) => {
          ((n = !1),
            window.removeEventListener(`pointerup`, c),
            window.removeEventListener(`pointercancel`, c),
            r && ((r = !1), s(e)));
        },
        l = () => {
          ((n = !0),
            window.addEventListener(`pointerup`, c, i),
            window.addEventListener(`pointercancel`, c, i));
        },
        u = (e) => {
          e.pointerType !== `touch` && (n ? (r = !0) : s(e));
        };
      (e.addEventListener(
        `pointerenter`,
        (n) => {
          if (!Aa(n)) return;
          r = !1;
          let o = t(e, n);
          typeof o == `function` &&
            ((a = o), e.addEventListener(`pointerleave`, u, i));
        },
        i,
      ),
        e.addEventListener(`pointerdown`, l, i));
    }),
    a
  );
}
var Ma = (e, t) => (t ? e === t || Ma(e, t.parentElement) : !1),
  Na = (e) =>
    e.pointerType === `mouse`
      ? typeof e.button != `number` || e.button <= 0
      : e.isPrimary !== !1,
  Pa = new Set([`BUTTON`, `INPUT`, `SELECT`, `TEXTAREA`, `A`]);
function Fa(e) {
  return Pa.has(e.tagName) || e.isContentEditable === !0;
}
var Ia = new Set([`INPUT`, `SELECT`, `TEXTAREA`]);
function La(e) {
  return Ia.has(e.tagName) || e.isContentEditable === !0;
}
var Ra = new WeakSet();
function za(e) {
  return (t) => {
    t.key === `Enter` && e(t);
  };
}
function Ba(e, t) {
  e.dispatchEvent(
    new PointerEvent(`pointer` + t, { isPrimary: !0, bubbles: !0 }),
  );
}
var Va = (e, t) => {
  let n = e.currentTarget;
  if (!n) return;
  let r = za(() => {
    if (Ra.has(n)) return;
    Ba(n, `down`);
    let e = za(() => {
      Ba(n, `up`);
    });
    (n.addEventListener(`keyup`, e, t),
      n.addEventListener(`blur`, () => Ba(n, `cancel`), t));
  });
  (n.addEventListener(`keydown`, r, t),
    n.addEventListener(`blur`, () => n.removeEventListener(`keydown`, r), t));
};
function Ha(e) {
  return Na(e) && !Da();
}
var Ua = new WeakSet();
function Wa(e, t, n = {}) {
  let [r, i, a] = ka(e, n),
    o = (e) => {
      let r = e.currentTarget;
      if (!Ha(e) || Ua.has(e)) return;
      (Ra.add(r), n.stopPropagation && Ua.add(e));
      let a = t(r, e),
        o = { ...i, capture: !0 },
        s = (e, t) => {
          (window.removeEventListener(`pointerup`, c, o),
            window.removeEventListener(`pointercancel`, l, o),
            Ra.has(r) && Ra.delete(r),
            Ha(e) && typeof a == `function` && a(e, { success: t }));
        },
        c = (e) => {
          s(
            e,
            r === window ||
              r === document ||
              n.useGlobalTarget ||
              Ma(r, e.target),
          );
        },
        l = (e) => {
          s(e, !1);
        };
      (window.addEventListener(`pointerup`, c, o),
        window.addEventListener(`pointercancel`, l, o));
    };
  return (
    r.forEach((e) => {
      ((n.useGlobalTarget ? window : e).addEventListener(`pointerdown`, o, i),
        wa(e) &&
          (e.addEventListener(`focus`, (e) => Va(e, i)),
          !Fa(e) && !e.hasAttribute(`tabindex`) && (e.tabIndex = 0)));
    }),
    a
  );
}
function Ga(e) {
  return Ue(e) && `ownerSVGElement` in e;
}
var Ka = new WeakMap(),
  qa,
  Ja = (e, t, n) => (r, i) =>
    i && i[0]
      ? i[0][e + `Size`]
      : Ga(r) && `getBBox` in r
        ? r.getBBox()[t]
        : r[n],
  Ya = Ja(`inline`, `width`, `offsetWidth`),
  Xa = Ja(`block`, `height`, `offsetHeight`);
function Za({ target: e, borderBoxSize: t }) {
  Ka.get(e)?.forEach((n) => {
    n(e, {
      get width() {
        return Ya(e, t);
      },
      get height() {
        return Xa(e, t);
      },
    });
  });
}
function Qa(e) {
  e.forEach(Za);
}
function $a() {
  typeof ResizeObserver < `u` && (qa = new ResizeObserver(Qa));
}
function eo(e, t) {
  qa || $a();
  let n = Sa(e);
  return (
    n.forEach((e) => {
      let n = Ka.get(e);
      (n || ((n = new Set()), Ka.set(e, n)), n.add(t), qa?.observe(e));
    }),
    () => {
      n.forEach((e) => {
        let n = Ka.get(e);
        (n?.delete(t), n?.size || qa?.unobserve(e));
      });
    }
  );
}
var to = new Set(),
  no;
function ro() {
  ((no = () => {
    let e = {
      get width() {
        return window.innerWidth;
      },
      get height() {
        return window.innerHeight;
      },
    };
    to.forEach((t) => t(e));
  }),
    window.addEventListener(`resize`, no));
}
function io(e) {
  return (
    to.add(e),
    no || ro(),
    () => {
      (to.delete(e),
        !to.size &&
          typeof no == `function` &&
          (window.removeEventListener(`resize`, no), (no = void 0)));
    }
  );
}
function ao(e, t) {
  return typeof e == `function` ? io(e) : eo(e, t);
}
var oo = { value: null, addProjectionMetrics: null };
function so(e) {
  return Ga(e) && e.tagName === `svg`;
}
var co = [...oa, rn, bn],
  lo = (e) => co.find(aa(e)),
  uo = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 }),
  fo = () => ({ x: uo(), y: uo() }),
  po = () => ({ min: 0, max: 0 }),
  mo = () => ({ x: po(), y: po() }),
  ho = new WeakMap();
function go(e) {
  return typeof e == `object` && !!e && typeof e.start == `function`;
}
function _o(e) {
  return typeof e == `string` || Array.isArray(e);
}
var vo = [
    `animate`,
    `whileInView`,
    `whileFocus`,
    `whileHover`,
    `whileTap`,
    `whileDrag`,
    `exit`,
  ],
  yo = [`initial`, ...vo];
function bo(e) {
  return go(e.animate) || yo.some((t) => _o(e[t]));
}
function xo(e) {
  return !!(bo(e) || e.variants);
}
function So(e, t, n) {
  for (let r in t) {
    let i = t[r],
      a = n[r];
    if (qi(i)) e.addValue(r, i);
    else if (qi(a)) e.addValue(r, Ti(i, { owner: e }));
    else if (a !== i) {
      if (e.hasValue(r)) {
        let t = e.getValue(r);
        t.liveStyle === !0 ? t.jump(i) : t.hasAnimated || t.set(i);
      } else {
        let t = e.getStaticValue(r);
        e.addValue(r, Ti(t === void 0 ? i : t, { owner: e }));
      }
    }
  }
  for (let r in n) t[r] === void 0 && e.removeValue(r);
  return t;
}
var Co = { current: null },
  wo = { current: !1 },
  To = typeof window < `u`;
function Eo() {
  if (((wo.current = !0), To)) {
    if (window.matchMedia) {
      let e = window.matchMedia(`(prefers-reduced-motion)`),
        t = () => (Co.current = e.matches);
      (e.addEventListener(`change`, t), t());
    } else Co.current = !1;
  }
}
var Do = [
    `AnimationStart`,
    `AnimationComplete`,
    `Update`,
    `BeforeLayoutMeasure`,
    `LayoutMeasure`,
    `LayoutAnimationStart`,
    `LayoutAnimationComplete`,
  ],
  Oo = {};
function ko(e) {
  Oo = e;
}
function Ao() {
  return Oo;
}
var jo = class {
    scrapeMotionValuesFromProps(e, t, n) {
      return {};
    }
    constructor(
      {
        parent: e,
        props: t,
        presenceContext: n,
        reducedMotionConfig: r,
        skipAnimations: i,
        blockInitialAnimation: a,
        visualState: o,
      },
      s = {},
    ) {
      ((this.current = null),
        (this.children = new Set()),
        (this.isVariantNode = !1),
        (this.isControllingVariants = !1),
        (this.shouldReduceMotion = null),
        (this.shouldSkipAnimations = !1),
        (this.values = new Map()),
        (this.KeyframeResolver = Ur),
        (this.features = {}),
        (this.valueSubscriptions = new Map()),
        (this.prevMotionValues = {}),
        (this.hasBeenMounted = !1),
        (this.events = {}),
        (this.propEventSubscriptions = {}),
        (this.notifyUpdate = () => this.notify(`Update`, this.latestValues)),
        (this.render = () => {
          this.current &&
            (this.triggerBuild(),
            this.renderInstance(
              this.current,
              this.renderState,
              this.props.style,
              this.projection,
            ));
        }),
        (this.renderScheduledAt = 0),
        (this.scheduleRender = () => {
          let e = At.now();
          this.renderScheduledAt < e &&
            ((this.renderScheduledAt = e), M.render(this.render, !1, !0));
        }));
      let { latestValues: c, renderState: l } = o;
      ((this.latestValues = c),
        (this.baseTarget = { ...c }),
        (this.initialValues = t.initial ? { ...c } : {}),
        (this.renderState = l),
        (this.parent = e),
        (this.props = t),
        (this.presenceContext = n),
        (this.depth = e ? e.depth + 1 : 0),
        (this.reducedMotionConfig = r),
        (this.skipAnimationsConfig = i),
        (this.options = s),
        (this.blockInitialAnimation = !!a),
        (this.isControllingVariants = bo(t)),
        (this.isVariantNode = xo(t)),
        this.isVariantNode && (this.variantChildren = new Set()),
        (this.manuallyAnimateOnMount = !!(e && e.current)));
      let { willChange: u, ...d } = this.scrapeMotionValuesFromProps(
        t,
        {},
        this,
      );
      for (let e in d) {
        let t = d[e];
        c[e] !== void 0 && qi(t) && t.set(c[e]);
      }
    }
    mount(e) {
      if (this.hasBeenMounted)
        for (let e in this.initialValues)
          (this.values.get(e)?.jump(this.initialValues[e]),
            (this.latestValues[e] = this.initialValues[e]));
      ((this.current = e),
        ho.set(e, this),
        this.projection &&
          !this.projection.instance &&
          this.projection.mount(e),
        this.parent &&
          this.isVariantNode &&
          !this.isControllingVariants &&
          (this.removeFromVariantTree = this.parent.addVariantChild(this)),
        this.values.forEach((e, t) => this.bindToMotionValue(t, e)),
        this.reducedMotionConfig === `never`
          ? (this.shouldReduceMotion = !1)
          : this.reducedMotionConfig === `always`
            ? (this.shouldReduceMotion = !0)
            : (wo.current || Eo(), (this.shouldReduceMotion = Co.current)),
        (this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1),
        this.parent?.addChild(this),
        this.update(this.props, this.presenceContext),
        (this.hasBeenMounted = !0));
    }
    unmount() {
      (this.projection && this.projection.unmount(),
        Tt(this.notifyUpdate),
        Tt(this.render),
        this.valueSubscriptions.forEach((e) => e()),
        this.valueSubscriptions.clear(),
        this.removeFromVariantTree && this.removeFromVariantTree(),
        this.parent?.removeChild(this));
      for (let e in this.events) this.events[e].clear();
      for (let e in this.features) {
        let t = this.features[e];
        t && (t.unmount(), (t.isMounted = !1));
      }
      this.current = null;
    }
    addChild(e) {
      (this.children.add(e),
        (this.enteringChildren ??= new Set()),
        this.enteringChildren.add(e));
    }
    removeChild(e) {
      (this.children.delete(e),
        this.enteringChildren && this.enteringChildren.delete(e));
    }
    bindToMotionValue(e, t) {
      if (
        (this.valueSubscriptions.has(e) && this.valueSubscriptions.get(e)(),
        t.accelerate && fi.has(e) && this.current instanceof HTMLElement)
      ) {
        let {
            factory: n,
            keyframes: r,
            times: i,
            ease: a,
            duration: o,
          } = t.accelerate,
          s = new ni({
            element: this.current,
            name: e,
            keyframes: r,
            times: i,
            ease: a,
            duration: Xe(o),
          }),
          c = n(s);
        this.valueSubscriptions.set(e, () => {
          (c(), s.cancel());
        });
        return;
      }
      let n = Ar.has(e);
      n && this.onBindTransform && this.onBindTransform();
      let r = t.on(`change`, (t) => {
          ((this.latestValues[e] = t),
            this.props.onUpdate && M.preRender(this.notifyUpdate),
            n && this.projection && (this.projection.isTransformDirty = !0),
            this.scheduleRender());
        }),
        i;
      (typeof window < `u` &&
        window.MotionCheckAppearSync &&
        (i = window.MotionCheckAppearSync(this, e, t)),
        this.valueSubscriptions.set(e, () => {
          (r(), i && i());
        }));
    }
    sortNodePosition(e) {
      return !this.current ||
        !this.sortInstanceNodePosition ||
        this.type !== e.type
        ? 0
        : this.sortInstanceNodePosition(this.current, e.current);
    }
    updateFeatures() {
      let e = `animation`;
      for (e in Oo) {
        let t = Oo[e];
        if (!t) continue;
        let { isEnabled: n, Feature: r } = t;
        if (
          (!this.features[e] &&
            r &&
            n(this.props) &&
            (this.features[e] = new r(this)),
          this.features[e])
        ) {
          let t = this.features[e];
          t.isMounted ? t.update() : (t.mount(), (t.isMounted = !0));
        }
      }
    }
    triggerBuild() {
      this.build(this.renderState, this.latestValues, this.props);
    }
    measureViewportBox() {
      return this.current
        ? this.measureInstanceViewportBox(this.current, this.props)
        : mo();
    }
    getStaticValue(e) {
      return this.latestValues[e];
    }
    setStaticValue(e, t) {
      this.latestValues[e] = t;
    }
    update(e, t) {
      ((e.transformTemplate || this.props.transformTemplate) &&
        this.scheduleRender(),
        (this.prevProps = this.props),
        (this.props = e),
        (this.prevPresenceContext = this.presenceContext),
        (this.presenceContext = t));
      for (let t = 0; t < Do.length; t++) {
        let n = Do[t];
        this.propEventSubscriptions[n] &&
          (this.propEventSubscriptions[n](),
          delete this.propEventSubscriptions[n]);
        let r = e[`on` + n];
        r && (this.propEventSubscriptions[n] = this.on(n, r));
      }
      ((this.prevMotionValues = So(
        this,
        this.scrapeMotionValuesFromProps(e, this.prevProps || {}, this),
        this.prevMotionValues,
      )),
        this.handleChildMotionValue && this.handleChildMotionValue());
    }
    getProps() {
      return this.props;
    }
    getVariant(e) {
      return this.props.variants ? this.props.variants[e] : void 0;
    }
    getDefaultTransition() {
      return this.props.transition;
    }
    getTransformPagePoint() {
      return this.props.transformPagePoint;
    }
    getClosestVariantNode() {
      return this.isVariantNode
        ? this
        : this.parent
          ? this.parent.getClosestVariantNode()
          : void 0;
    }
    addVariantChild(e) {
      let t = this.getClosestVariantNode();
      if (t)
        return (
          t.variantChildren && t.variantChildren.add(e),
          () => t.variantChildren.delete(e)
        );
    }
    addValue(e, t) {
      let n = this.values.get(e);
      t !== n &&
        (n && this.removeValue(e),
        this.bindToMotionValue(e, t),
        this.values.set(e, t),
        (this.latestValues[e] = t.get()));
    }
    removeValue(e) {
      this.values.delete(e);
      let t = this.valueSubscriptions.get(e);
      (t && (t(), this.valueSubscriptions.delete(e)),
        delete this.latestValues[e],
        this.removeValueFromRenderState(e, this.renderState));
    }
    hasValue(e) {
      return this.values.has(e);
    }
    getValue(e, t) {
      if (this.props.values && this.props.values[e])
        return this.props.values[e];
      let n = this.values.get(e);
      return (
        n === void 0 &&
          t !== void 0 &&
          ((n = Ti(t === null ? void 0 : t, { owner: this })),
          this.addValue(e, n)),
        n
      );
    }
    readValue(e, t) {
      let n =
        this.latestValues[e] !== void 0 || !this.current
          ? this.latestValues[e]
          : (this.getBaseTargetFromProps(this.props, e) ??
            this.readValueFromInstance(this.current, e, this.options));
      return (
        n != null &&
          (typeof n == `string` && (He(n) || We(n))
            ? (n = parseFloat(n))
            : !lo(n) && bn.test(t) && (n = _a(e, t)),
          this.setBaseTarget(e, qi(n) ? n.get() : n)),
        qi(n) ? n.get() : n
      );
    }
    setBaseTarget(e, t) {
      this.baseTarget[e] = t;
    }
    getBaseTarget(e) {
      let { initial: t } = this.props,
        n;
      if (typeof t == `string` || typeof t == `object`) {
        let r = Bi(this.props, t, this.presenceContext?.custom);
        r && (n = r[e]);
      }
      if (t && n !== void 0) return n;
      let r = this.getBaseTargetFromProps(this.props, e);
      return r !== void 0 && !qi(r)
        ? r
        : this.initialValues[e] !== void 0 && n === void 0
          ? void 0
          : this.baseTarget[e];
    }
    on(e, t) {
      return (
        this.events[e] || (this.events[e] = new Ye()),
        this.events[e].add(t)
      );
    }
    notify(e, ...t) {
      this.events[e] && this.events[e].notify(...t);
    }
    scheduleRenderMicrotask() {
      Ta.render(this.render);
    }
  },
  Mo = class extends jo {
    constructor() {
      (super(...arguments), (this.KeyframeResolver = ba));
    }
    sortInstanceNodePosition(e, t) {
      return e.compareDocumentPosition(t) & 2 ? 1 : -1;
    }
    getBaseTargetFromProps(e, t) {
      let n = e.style;
      return n ? n[t] : void 0;
    }
    removeValueFromRenderState(e, { vars: t, style: n }) {
      (delete t[e], delete n[e]);
    }
    handleChildMotionValue() {
      this.childSubscription &&
        (this.childSubscription(), delete this.childSubscription);
      let { children: e } = this.props;
      qi(e) &&
        (this.childSubscription = e.on(`change`, (e) => {
          this.current && (this.current.textContent = `${e}`);
        }));
    }
  },
  No = class {
    constructor(e) {
      ((this.isMounted = !1), (this.node = e));
    }
    update() {}
  };
function Po({ top: e, left: t, right: n, bottom: r }) {
  return { x: { min: t, max: n }, y: { min: e, max: r } };
}
function Fo({ x: e, y: t }) {
  return { top: t.min, right: e.max, bottom: t.max, left: e.min };
}
function Io(e, t) {
  if (!t) return e;
  let n = t({ x: e.left, y: e.top }),
    r = t({ x: e.right, y: e.bottom });
  return { top: n.y, left: n.x, bottom: r.y, right: r.x };
}
function Lo(e) {
  return e === void 0 || e === 1;
}
function Ro({ scale: e, scaleX: t, scaleY: n }) {
  return !Lo(e) || !Lo(t) || !Lo(n);
}
function zo(e) {
  return (
    Ro(e) ||
    Bo(e) ||
    e.z ||
    e.rotate ||
    e.rotateX ||
    e.rotateY ||
    e.skewX ||
    e.skewY
  );
}
function Bo(e) {
  return Vo(e.x) || Vo(e.y);
}
function Vo(e) {
  return e && e !== `0%`;
}
function Ho(e, t, n) {
  return n + t * (e - n);
}
function Uo(e, t, n, r, i) {
  return (i !== void 0 && (e = Ho(e, i, r)), Ho(e, n, r) + t);
}
function B(e, t = 0, n = 1, r, i) {
  ((e.min = Uo(e.min, t, n, r, i)), (e.max = Uo(e.max, t, n, r, i)));
}
function V(e, { x: t, y: n }) {
  (B(e.x, t.translate, t.scale, t.originPoint),
    B(e.y, n.translate, n.scale, n.originPoint));
}
var Wo = 0.999999999999,
  Go = 1.0000000000001;
function Ko(e, t, n, r = !1) {
  let i = n.length;
  if (!i) return;
  t.x = t.y = 1;
  let a, o;
  for (let s = 0; s < i; s++) {
    ((a = n[s]), (o = a.projectionDelta));
    let { visualElement: i } = a.options;
    (i && i.props.style && i.props.style.display === `contents`) ||
      (r &&
        a.options.layoutScroll &&
        a.scroll &&
        a !== a.root &&
        (qo(e.x, -a.scroll.offset.x), qo(e.y, -a.scroll.offset.y)),
      o && ((t.x *= o.x.scale), (t.y *= o.y.scale), V(e, o)),
      r && zo(a.latestValues) && Xo(e, a.latestValues, a.layout?.layoutBox));
  }
  (t.x < Go && t.x > Wo && (t.x = 1), t.y < Go && t.y > Wo && (t.y = 1));
}
function qo(e, t) {
  ((e.min += t), (e.max += t));
}
function Jo(e, t, n, r, i = 0.5) {
  B(e, t, n, F(e.min, e.max, i), r);
}
function Yo(e, t) {
  return typeof e == `string` ? (parseFloat(e) / 100) * (t.max - t.min) : e;
}
function Xo(e, t, n) {
  let r = n ?? e;
  (Jo(e.x, Yo(t.x, r.x), t.scaleX, t.scale, t.originX),
    Jo(e.y, Yo(t.y, r.y), t.scaleY, t.scale, t.originY));
}
function Zo(e, t) {
  return Po(Io(e.getBoundingClientRect(), t));
}
function Qo(e, t, n) {
  let r = Zo(e, n),
    { scroll: i } = t;
  return (i && (qo(r.x, i.offset.x), qo(r.y, i.offset.y)), r);
}
var $o = {
    x: `translateX`,
    y: `translateY`,
    z: `translateZ`,
    transformPerspective: `perspective`,
  },
  es = kr.length;
function ts(e, t, n) {
  let r = ``,
    i = !0;
  for (let a = 0; a < es; a++) {
    let o = kr[a],
      s = e[o];
    if (s === void 0) continue;
    let c = !0;
    if (typeof s == `number`) c = s === +!!o.startsWith(`scale`);
    else {
      let e = parseFloat(s);
      c = o.startsWith(`scale`) ? e === 1 : e === 0;
    }
    if (!c || n) {
      let e = Ca(s, pa[o]);
      if (!c) {
        i = !1;
        let t = $o[o] || o;
        r += `${t}(${e}) `;
      }
      n && (t[o] = e);
    }
  }
  let a = e.pathRotation;
  return (
    a && ((i = !1), (r += `rotate(${Ca(a, pa.pathRotation)}) `)),
    (r = r.trim()),
    n ? (r = n(t, i ? `` : r)) : i && (r = `none`),
    r
  );
}
function ns(e, t, n) {
  let { style: r, vars: i, transformOrigin: a } = e,
    o = !1,
    s = !1;
  for (let e in t) {
    let n = t[e];
    if (Ar.has(e)) o = !0;
    else if (Mt(e)) i[e] = n;
    else {
      let t = Ca(n, pa[e]);
      e.startsWith(`origin`) ? ((s = !0), (a[e] = t)) : (r[e] = t);
    }
  }
  if (
    (t.transform ||
      (o || n
        ? (r.transform = ts(t, e.transform, n))
        : (r.transform &&= `none`)),
    s)
  ) {
    let { originX: e = `50%`, originY: t = `50%`, originZ: n = 0 } = a;
    r.transformOrigin = `${e} ${t} ${n}`;
  }
}
function rs(e, { style: t, vars: n }, r, i) {
  let a = e.style,
    o;
  for (o in t) a[o] = t[o];
  for (o in (i?.applyProjectionStyles(a, r), n)) a.setProperty(o, n[o]);
}
function is(e, t) {
  return t.max === t.min ? 0 : (e / (t.max - t.min)) * 100;
}
var as = {
    correct: (e, t) => {
      if (!t.target) return e;
      if (typeof e == `string`) {
        if (P.test(e)) e = parseFloat(e);
        else return e;
      }
      return `${is(e, t.target.x)}% ${is(e, t.target.y)}%`;
    },
  },
  os = {
    correct: (e, { treeScale: t, projectionDelta: n }) => {
      let r = e,
        i = bn.parse(e);
      if (i.length > 5) return r;
      let a = bn.createTransformer(e),
        o = typeof i[0] == `number` ? 0 : 1,
        s = n.x.scale * t.x,
        c = n.y.scale * t.y;
      ((i[0 + o] /= s), (i[1 + o] /= c));
      let l = F(s, c, 0.5);
      return (
        typeof i[2 + o] == `number` && (i[2 + o] /= l),
        typeof i[3 + o] == `number` && (i[3 + o] /= l),
        a(i)
      );
    },
  },
  ss = {
    borderRadius: { ...as, applyTo: [...xa] },
    borderTopLeftRadius: as,
    borderTopRightRadius: as,
    borderBottomLeftRadius: as,
    borderBottomRightRadius: as,
    boxShadow: os,
  };
function cs(e, { layout: t, layoutId: n }) {
  return (
    Ar.has(e) ||
    e.startsWith(`origin`) ||
    ((t || n !== void 0) && (!!ss[e] || e === `opacity`))
  );
}
function ls(e, t, n) {
  let r = e.style,
    i = t?.style,
    a = {};
  if (!r) return a;
  for (let t in r)
    (qi(r[t]) ||
      (i && qi(i[t])) ||
      cs(t, e) ||
      n?.getValue(t)?.liveStyle !== void 0) &&
      (a[t] = r[t]);
  return a;
}
function us(e) {
  return window.getComputedStyle(e);
}
var ds = class extends Mo {
    constructor() {
      (super(...arguments), (this.type = `html`), (this.renderInstance = rs));
    }
    mount(e) {
      (e.style, super.mount(e));
    }
    readValueFromInstance(e, t) {
      if (Ar.has(t)) return this.projection?.isProjecting ? Tr(t) : Dr(e, t);
      {
        let n = us(e),
          r = (Mt(t) ? n.getPropertyValue(t) : n[t]) || 0;
        return typeof r == `string` ? r.trim() : r;
      }
    }
    measureInstanceViewportBox(e, { transformPagePoint: t }) {
      return Zo(e, t);
    }
    build(e, t, n) {
      ns(e, t, n.transformTemplate);
    }
    scrapeMotionValuesFromProps(e, t, n) {
      return ls(e, t, n);
    }
  },
  fs = { offset: `stroke-dashoffset`, array: `stroke-dasharray` },
  ps = { offset: `strokeDashoffset`, array: `strokeDasharray` };
function ms(e, t, n = 1, r = 0, i = !0) {
  e.pathLength = 1;
  let a = i ? fs : ps;
  ((e[a.offset] = `${-r}`), (e[a.array] = `${t} ${n}`));
}
var hs = [`offsetDistance`, `offsetPath`, `offsetRotate`, `offsetAnchor`];
function gs(
  e,
  {
    attrX: t,
    attrY: n,
    attrScale: r,
    pathLength: i,
    pathSpacing: a = 1,
    pathOffset: o = 0,
    ...s
  },
  c,
  l,
  u,
) {
  if ((ns(e, s, l), c)) {
    e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
    return;
  }
  ((e.attrs = e.style), (e.style = {}));
  let { attrs: d, style: f } = e;
  (d.transform && ((f.transform = d.transform), delete d.transform),
    (f.transform || d.transformOrigin) &&
      ((f.transformOrigin = d.transformOrigin ?? `50% 50%`),
      delete d.transformOrigin),
    f.transform &&
      ((f.transformBox = u?.transformBox ?? `fill-box`),
      delete d.transformBox));
  for (let e of hs) d[e] !== void 0 && ((f[e] = d[e]), delete d[e]);
  (t !== void 0 && (d.x = t),
    n !== void 0 && (d.y = n),
    r !== void 0 && (d.scale = r),
    i !== void 0 && ms(d, i, a, o, !1));
}
var _s = new Set([
    `baseFrequency`,
    `diffuseConstant`,
    `kernelMatrix`,
    `kernelUnitLength`,
    `keySplines`,
    `keyTimes`,
    `limitingConeAngle`,
    `markerHeight`,
    `markerWidth`,
    `numOctaves`,
    `targetX`,
    `targetY`,
    `surfaceScale`,
    `specularConstant`,
    `specularExponent`,
    `stdDeviation`,
    `tableValues`,
    `viewBox`,
    `gradientTransform`,
    `pathLength`,
    `startOffset`,
    `textLength`,
    `lengthAdjust`,
  ]),
  vs = (e) => typeof e == `string` && e.toLowerCase() === `svg`;
function ys(e, t, n, r) {
  rs(e, t, void 0, r);
  for (let n in t.attrs) e.setAttribute(_s.has(n) ? n : Xi(n), t.attrs[n]);
}
function bs(e, t, n) {
  let r = ls(e, t, n);
  for (let n in e)
    if (qi(e[n]) || qi(t[n])) {
      let t =
        kr.indexOf(n) === -1
          ? n
          : `attr` + n.charAt(0).toUpperCase() + n.substring(1);
      r[t] = e[n];
    }
  return r;
}
var xs = class extends Mo {
    constructor() {
      (super(...arguments),
        (this.type = `svg`),
        (this.isSVGTag = !1),
        (this.measureInstanceViewportBox = mo));
    }
    getBaseTargetFromProps(e, t) {
      return e[t];
    }
    readValueFromInstance(e, t) {
      if (Ar.has(t)) {
        let e = ha(t);
        return (e && e.default) || 0;
      }
      return ((t = _s.has(t) ? t : Xi(t)), e.getAttribute(t));
    }
    scrapeMotionValuesFromProps(e, t, n) {
      return bs(e, t, n);
    }
    build(e, t, n) {
      gs(e, t, this.isSVGTag, n.transformTemplate, n.style);
    }
    renderInstance(e, t, n, r) {
      ys(e, t, n, r);
    }
    mount(e) {
      ((this.isSVGTag = vs(e.tagName)), super.mount(e));
    }
  },
  Ss = yo.length;
function Cs(e) {
  if (!e) return;
  if (!e.isControllingVariants) {
    let t = (e.parent && Cs(e.parent)) || {};
    return (e.props.initial !== void 0 && (t.initial = e.props.initial), t);
  }
  let t = {};
  for (let n = 0; n < Ss; n++) {
    let r = yo[n],
      i = e.props[r];
    (_o(i) || i === !1) && (t[r] = i);
  }
  return t;
}
function ws(e, t) {
  if (!Array.isArray(t)) return !1;
  let n = t.length;
  if (n !== e.length) return !1;
  for (let r = 0; r < n; r++) if (t[r] !== e[r]) return !1;
  return !0;
}
var Ts = [...vo].reverse(),
  Es = vo.length;
function Ds(e) {
  return (t) =>
    Promise.all(t.map(({ animation: t, options: n }) => ra(e, t, n)));
}
function Os(e) {
  let t = Ds(e),
    n = js(),
    r = !0,
    i = !1,
    a = (t) => (n, r) => {
      let i = Vi(e, r, t === `exit` ? e.presenceContext?.custom : void 0);
      if (i) {
        let { transition: e, transitionEnd: t, ...r } = i;
        n = { ...n, ...r, ...t };
      }
      return n;
    };
  function o(n) {
    t = n(e);
  }
  function s(o) {
    let { props: s } = e,
      c = Cs(e.parent) || {},
      l = [],
      u = new Set(),
      d = {},
      f = 1 / 0;
    for (let t = 0; t < Es; t++) {
      let p = Ts[t],
        m = n[p],
        h = s[p] === void 0 ? c[p] : s[p],
        g = _o(h),
        _ = p === o ? m.isActive : null;
      _ === !1 && (f = t);
      let v = h === c[p] && h !== s[p] && g;
      if (
        (v && (r || i) && e.manuallyAnimateOnMount && (v = !1),
        (m.protectedKeys = { ...d }),
        (!m.isActive && _ === null) ||
          (!h && !m.prevProp) ||
          go(h) ||
          typeof h == `boolean`)
      )
        continue;
      if (p === `exit` && m.isActive && _ !== !0) {
        m.prevResolvedValues && (d = { ...d, ...m.prevResolvedValues });
        continue;
      }
      let y = ks(m.prevProp, h),
        b = y || (p === o && m.isActive && !v && g) || (t > f && g),
        x = !1,
        S = Array.isArray(h) ? h : [h],
        ee = S.reduce(a(p), {});
      _ === !1 && (ee = {});
      let { prevResolvedValues: C = {} } = m,
        w = { ...C, ...ee },
        te = (t) => {
          ((b = !0),
            u.has(t) && ((x = !0), u.delete(t)),
            (m.needsAnimating[t] = !0));
          let n = e.getValue(t);
          n && (n.liveStyle = !1);
        };
      for (let e in w) {
        let t = ee[e],
          n = C[e];
        if (d.hasOwnProperty(e)) continue;
        let r = !1;
        ((r = Ui(t) && Ui(n) ? !ws(t, n) || y : t !== n),
          r
            ? t == null
              ? u.add(e)
              : te(e)
            : t !== void 0 && u.has(e)
              ? te(e)
              : (m.protectedKeys[e] = !0));
      }
      ((m.prevProp = h),
        (m.prevResolvedValues = ee),
        m.isActive && (d = { ...d, ...ee }),
        (r || i) && e.blockInitialAnimation && (b = !1));
      let T = v && y;
      b &&
        (!T || x) &&
        l.push(
          ...S.map((t) => {
            let n = { type: p };
            if (
              typeof t == `string` &&
              (r || i) &&
              !T &&
              e.manuallyAnimateOnMount &&
              e.parent
            ) {
              let { parent: r } = e,
                i = Vi(r, t);
              if (r.enteringChildren && i) {
                let { delayChildren: t } = i.transition || {};
                n.delay = bi(r.enteringChildren, e, t);
              }
            }
            return { animation: t, options: n };
          }),
        );
    }
    if (u.size) {
      let t = {};
      if (typeof s.initial != `boolean`) {
        let n = Vi(e, Array.isArray(s.initial) ? s.initial[0] : s.initial);
        n && n.transition && (t.transition = n.transition);
      }
      (u.forEach((n) => {
        let r = e.getBaseTarget(n),
          i = e.getValue(n);
        (i && (i.liveStyle = !0), (t[n] = r ?? null));
      }),
        l.push({ animation: t }));
    }
    let p = !!l.length;
    return (
      r &&
        (s.initial === !1 || s.initial === s.animate) &&
        !e.manuallyAnimateOnMount &&
        (p = !1),
      (r = !1),
      (i = !1),
      p ? t(l) : Promise.resolve()
    );
  }
  function c(t, r) {
    if (n[t].isActive === r) return Promise.resolve();
    (e.variantChildren?.forEach((e) => e.animationState?.setActive(t, r)),
      (n[t].isActive = r));
    let i = s(t);
    for (let e in n) n[e].protectedKeys = {};
    return i;
  }
  return {
    animateChanges: s,
    setActive: c,
    setAnimateFunction: o,
    getState: () => n,
    reset: () => {
      ((n = js()), (i = !0));
    },
  };
}
function ks(e, t) {
  return typeof t == `string` ? t !== e : Array.isArray(t) ? !ws(t, e) : !1;
}
function As(e = !1) {
  return {
    isActive: e,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {},
  };
}
function js() {
  return {
    animate: As(!0),
    whileInView: As(),
    whileHover: As(),
    whileTap: As(),
    whileDrag: As(),
    whileFocus: As(),
    exit: As(),
  };
}
function Ms(e, t) {
  ((e.min = t.min), (e.max = t.max));
}
function Ns(e, t) {
  (Ms(e.x, t.x), Ms(e.y, t.y));
}
function Ps(e, t) {
  ((e.translate = t.translate),
    (e.scale = t.scale),
    (e.originPoint = t.originPoint),
    (e.origin = t.origin));
}
var Fs = 0.9999,
  Is = 1.0001,
  Ls = -0.01,
  Rs = 0.01;
function zs(e) {
  return e.max - e.min;
}
function Bs(e, t, n) {
  return Math.abs(e - t) <= n;
}
function Vs(e, t, n, r = 0.5) {
  ((e.origin = r),
    (e.originPoint = F(t.min, t.max, e.origin)),
    (e.scale = zs(n) / zs(t)),
    (e.translate = F(n.min, n.max, e.origin) - e.originPoint),
    ((e.scale >= Fs && e.scale <= Is) || isNaN(e.scale)) && (e.scale = 1),
    ((e.translate >= Ls && e.translate <= Rs) || isNaN(e.translate)) &&
      (e.translate = 0));
}
function Hs(e, t, n, r) {
  (Vs(e.x, t.x, n.x, r ? r.originX : void 0),
    Vs(e.y, t.y, n.y, r ? r.originY : void 0));
}
function Us(e, t, n, r = 0) {
  ((e.min = (r ? F(n.min, n.max, r) : n.min) + t.min), (e.max = e.min + zs(t)));
}
function Ws(e, t, n, r) {
  (Us(e.x, t.x, n.x, r?.x), Us(e.y, t.y, n.y, r?.y));
}
function Gs(e, t, n, r = 0) {
  let i = r ? F(n.min, n.max, r) : n.min;
  ((e.min = t.min - i), (e.max = e.min + zs(t)));
}
function Ks(e, t, n, r) {
  (Gs(e.x, t.x, n.x, r?.x), Gs(e.y, t.y, n.y, r?.y));
}
function qs(e, t, n, r, i) {
  return (
    (e -= t),
    (e = Ho(e, 1 / n, r)),
    i !== void 0 && (e = Ho(e, 1 / i, r)),
    e
  );
}
function Js(e, t = 0, n = 1, r = 0.5, i, a = e, o = e) {
  if (
    (Qt.test(t) &&
      ((t = parseFloat(t)), (t = F(o.min, o.max, t / 100) - o.min)),
    typeof t != `number`)
  )
    return;
  let s = F(a.min, a.max, r);
  (e === a && (s -= t),
    (e.min = qs(e.min, t, n, s, i)),
    (e.max = qs(e.max, t, n, s, i)));
}
function Ys(e, t, [n, r, i], a, o) {
  Js(e, t[n], t[r], t[i], t.scale, a, o);
}
var Xs = [`x`, `scaleX`, `originX`],
  Zs = [`y`, `scaleY`, `originY`];
function Qs(e, t, n, r) {
  (Ys(e.x, t, Xs, n ? n.x : void 0, r ? r.x : void 0),
    Ys(e.y, t, Zs, n ? n.y : void 0, r ? r.y : void 0));
}
function $s(e) {
  return e.translate === 0 && e.scale === 1;
}
function ec(e) {
  return $s(e.x) && $s(e.y);
}
function tc(e, t) {
  return e.min === t.min && e.max === t.max;
}
function nc(e, t) {
  return tc(e.x, t.x) && tc(e.y, t.y);
}
function rc(e, t) {
  return (
    Math.round(e.min) === Math.round(t.min) &&
    Math.round(e.max) === Math.round(t.max)
  );
}
function ic(e, t) {
  return rc(e.x, t.x) && rc(e.y, t.y);
}
function ac(e) {
  return zs(e.x) / zs(e.y);
}
function oc(e, t) {
  return (
    e.translate === t.translate &&
    e.scale === t.scale &&
    e.originPoint === t.originPoint
  );
}
function sc(e) {
  return [e(`x`), e(`y`)];
}
function cc(e, t, n) {
  let r = ``,
    i = e.x.translate / t.x,
    a = e.y.translate / t.y,
    o = n?.z || 0;
  if (
    ((i || a || o) && (r = `translate3d(${i}px, ${a}px, ${o}px) `),
    (t.x !== 1 || t.y !== 1) && (r += `scale(${1 / t.x}, ${1 / t.y}) `),
    n)
  ) {
    let {
      transformPerspective: e,
      rotate: t,
      pathRotation: i,
      rotateX: a,
      rotateY: o,
      skewX: s,
      skewY: c,
    } = n;
    (e && (r = `perspective(${e}px) ${r}`),
      t && (r += `rotate(${t}deg) `),
      i && (r += `rotate(${i}deg) `),
      a && (r += `rotateX(${a}deg) `),
      o && (r += `rotateY(${o}deg) `),
      s && (r += `skewX(${s}deg) `),
      c && (r += `skewY(${c}deg) `));
  }
  let s = e.x.scale * t.x,
    c = e.y.scale * t.y;
  return ((s !== 1 || c !== 1) && (r += `scale(${s}, ${c})`), r || `none`);
}
var lc = xa.length,
  uc = (e) => (typeof e == `string` ? parseFloat(e) : e),
  dc = (e) => typeof e == `number` || P.test(e);
function fc(e, t, n, r, i, a) {
  i
    ? ((e.opacity = F(0, n.opacity ?? 1, mc(r))),
      (e.opacityExit = F(t.opacity ?? 1, 0, hc(r))))
    : a && (e.opacity = F(t.opacity ?? 1, n.opacity ?? 1, r));
  for (let i = 0; i < lc; i++) {
    let a = xa[i],
      o = pc(t, a),
      s = pc(n, a);
    (o !== void 0 || s !== void 0) &&
      ((o ||= 0),
      (s ||= 0),
      o === 0 || s === 0 || dc(o) === dc(s)
        ? ((e[a] = Math.max(F(uc(o), uc(s), r), 0)),
          (Qt.test(s) || Qt.test(o)) && (e[a] += `%`))
        : (e[a] = s));
  }
  (t.rotate || n.rotate) && (e.rotate = F(t.rotate || 0, n.rotate || 0, r));
}
function pc(e, t) {
  return e[t] === void 0 ? e.borderRadius : e[t];
}
var mc = gc(0, 0.5, dt),
  hc = gc(0.5, 0.95, Ke);
function gc(e, t, n) {
  return (r) => (r < e ? 0 : r > t ? 1 : n(Je(e, t, r)));
}
function _c(e, t, n) {
  let r = qi(e) ? e : Ti(e);
  return (r.start(Fi(``, r, t, n)), r.animation);
}
function vc(e, t, n, r = { passive: !0 }) {
  return (e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r));
}
var yc = (e, t) => e.depth - t.depth,
  bc = class {
    constructor() {
      ((this.children = []), (this.isDirty = !1));
    }
    add(e) {
      (Re(this.children, e), (this.isDirty = !0));
    }
    remove(e) {
      (ze(this.children, e), (this.isDirty = !0));
    }
    forEach(e) {
      (this.isDirty && this.children.sort(yc),
        (this.isDirty = !1),
        this.children.forEach(e));
    }
  };
function xc(e, t) {
  let n = At.now(),
    r = ({ timestamp: i }) => {
      let a = i - n;
      a >= t && (Tt(r), e(a - t));
    };
  return (M.setup(r, !0), () => Tt(r));
}
function Sc(e) {
  return qi(e) ? e.get() : e;
}
var Cc = class {
    constructor() {
      this.members = [];
    }
    add(e) {
      Re(this.members, e);
      for (let t = this.members.length - 1; t >= 0; t--) {
        let n = this.members[t];
        if (n === e || n === this.lead || n === this.prevLead) continue;
        let r = n.instance;
        (r && r.isConnected !== !1) ||
          n.snapshot ||
          (ze(this.members, n), n.unmount());
      }
      e.scheduleRender();
    }
    remove(e) {
      if (
        (ze(this.members, e),
        e === this.prevLead && (this.prevLead = void 0),
        e === this.lead)
      ) {
        let e = this.members[this.members.length - 1];
        e && this.promote(e);
      }
    }
    relegate(e) {
      for (let t = this.members.indexOf(e) - 1; t >= 0; t--) {
        let e = this.members[t];
        if (e.isPresent !== !1 && e.instance?.isConnected !== !1)
          return (this.promote(e), !0);
      }
      return !1;
    }
    promote(e, t) {
      let n = this.lead;
      if (e !== n && ((this.prevLead = n), (this.lead = e), e.show(), n)) {
        (n.updateSnapshot(), e.scheduleRender());
        let { layoutDependency: r } = n.options,
          { layoutDependency: i } = e.options;
        ((r === void 0 || r !== i) &&
          ((e.resumeFrom = n),
          t && (n.preserveOpacity = !0),
          n.snapshot &&
            ((e.snapshot = n.snapshot),
            (e.snapshot.latestValues = n.animationValues || n.latestValues)),
          e.root?.isUpdating && (e.isLayoutDirty = !0)),
          e.options.crossfade === !1 && n.hide());
      }
    }
    exitAnimationComplete() {
      this.members.forEach((e) => {
        (e.options.onExitComplete?.(),
          e.resumingFrom?.options.onExitComplete?.());
      });
    }
    scheduleRender() {
      this.members.forEach((e) => e.instance && e.scheduleRender(!1));
    }
    removeLeadSnapshot() {
      this.lead?.snapshot && (this.lead.snapshot = void 0);
    }
  },
  wc = { hasAnimatedSinceResize: !0, hasEverUpdated: !1 },
  Tc = { nodes: 0, calculatedTargetDeltas: 0, calculatedProjections: 0 },
  Ec = [``, `X`, `Y`, `Z`],
  Dc = 1e3,
  Oc = 0;
function kc(e, t, n, r) {
  let { latestValues: i } = t;
  i[e] && ((n[e] = i[e]), t.setStaticValue(e, 0), r && (r[e] = 0));
}
function Ac(e) {
  if (((e.hasCheckedOptimisedAppear = !0), e.root === e)) return;
  let { visualElement: t } = e.options;
  if (!t) return;
  let n = Qi(t);
  if (window.MotionHasOptimisedAnimation(n, `transform`)) {
    let { layout: t, layoutId: r } = e.options;
    window.MotionCancelOptimisedAnimation(n, `transform`, M, !(t || r));
  }
  let { parent: r } = e;
  r && !r.hasCheckedOptimisedAppear && Ac(r);
}
function jc({
  attachResizeListener: e,
  defaultParent: t,
  measureScroll: n,
  checkIsScrollRoot: r,
  resetTransform: i,
}) {
  return class {
    constructor(e = {}, n = t?.()) {
      ((this.id = Oc++),
        (this.animationId = 0),
        (this.animationCommitId = 0),
        (this.children = new Set()),
        (this.options = {}),
        (this.isTreeAnimating = !1),
        (this.isAnimationBlocked = !1),
        (this.isLayoutDirty = !1),
        (this.isProjectionDirty = !1),
        (this.isSharedProjectionDirty = !1),
        (this.isTransformDirty = !1),
        (this.updateManuallyBlocked = !1),
        (this.updateBlockedByResize = !1),
        (this.isUpdating = !1),
        (this.isSVG = !1),
        (this.needsReset = !1),
        (this.shouldResetTransform = !1),
        (this.hasCheckedOptimisedAppear = !1),
        (this.treeScale = { x: 1, y: 1 }),
        (this.eventHandlers = new Map()),
        (this.hasTreeAnimated = !1),
        (this.layoutVersion = 0),
        (this.updateScheduled = !1),
        (this.scheduleUpdate = () => this.update()),
        (this.projectionUpdateScheduled = !1),
        (this.checkUpdateFailed = () => {
          this.isUpdating && ((this.isUpdating = !1), this.clearAllSnapshots());
        }),
        (this.updateProjection = () => {
          ((this.projectionUpdateScheduled = !1),
            oo.value &&
              (Tc.nodes =
                Tc.calculatedTargetDeltas =
                Tc.calculatedProjections =
                  0),
            this.nodes.forEach(Pc),
            this.nodes.forEach(Uc),
            this.nodes.forEach(Wc),
            this.nodes.forEach(Fc),
            oo.addProjectionMetrics && oo.addProjectionMetrics(Tc));
        }),
        (this.resolvedRelativeTargetAt = 0),
        (this.linkedParentVersion = 0),
        (this.hasProjected = !1),
        (this.isVisible = !0),
        (this.animationProgress = 0),
        (this.sharedNodes = new Map()),
        (this.latestValues = e),
        (this.root = n ? n.root || n : this),
        (this.path = n ? [...n.path, n] : []),
        (this.parent = n),
        (this.depth = n ? n.depth + 1 : 0));
      for (let e = 0; e < this.path.length; e++)
        this.path[e].shouldResetTransform = !0;
      this.root === this && (this.nodes = new bc());
    }
    addEventListener(e, t) {
      return (
        this.eventHandlers.has(e) || this.eventHandlers.set(e, new Ye()),
        this.eventHandlers.get(e).add(t)
      );
    }
    notifyListeners(e, ...t) {
      let n = this.eventHandlers.get(e);
      n && n.notify(...t);
    }
    hasListeners(e) {
      return this.eventHandlers.has(e);
    }
    mount(t) {
      if (this.instance) return;
      ((this.isSVG = Ga(t) && !so(t)), (this.instance = t));
      let { layoutId: n, layout: r, visualElement: i } = this.options;
      if (
        (i && !i.current && i.mount(t),
        this.root.nodes.add(this),
        this.parent && this.parent.children.add(this),
        this.root.hasTreeAnimated && (r || n) && (this.isLayoutDirty = !0),
        e)
      ) {
        let n,
          r = 0,
          i = () => (this.root.updateBlockedByResize = !1);
        (M.read(() => {
          r = window.innerWidth;
        }),
          e(t, () => {
            let e = window.innerWidth;
            e !== r &&
              ((r = e),
              (this.root.updateBlockedByResize = !0),
              n && n(),
              (n = xc(i, 250)),
              wc.hasAnimatedSinceResize &&
                ((wc.hasAnimatedSinceResize = !1), this.nodes.forEach(Hc)));
          }));
      }
      (n && this.root.registerSharedNode(n, this),
        this.options.animate !== !1 &&
          i &&
          (n || r) &&
          this.addEventListener(
            `didUpdate`,
            ({
              delta: e,
              hasLayoutChanged: t,
              hasRelativeLayoutChanged: n,
              layout: r,
            }) => {
              if (this.isTreeAnimationBlocked()) {
                ((this.target = void 0), (this.relativeTarget = void 0));
                return;
              }
              let a = this.options.transition || i.getDefaultTransition() || Zc,
                { onLayoutAnimationStart: o, onLayoutAnimationComplete: s } =
                  i.getProps(),
                c = !this.targetLayout || !ic(this.targetLayout, r),
                l = !t && n;
              if (
                this.options.layoutRoot ||
                this.resumeFrom ||
                l ||
                (t && (c || !this.currentAnimation))
              ) {
                this.resumeFrom &&
                  ((this.resumingFrom = this.resumeFrom),
                  (this.resumingFrom.resumingFrom = void 0));
                let t = { ...Di(a, `layout`), onPlay: o, onComplete: s };
                ((i.shouldReduceMotion || this.options.layoutRoot) &&
                  ((t.delay = 0), (t.type = !1)),
                  this.startAnimation(t),
                  this.setAnimationOrigin(e, l, t.path));
              } else
                (t || Hc(this),
                  this.isLead() &&
                    this.options.onExitComplete &&
                    this.options.onExitComplete());
              this.targetLayout = r;
            },
          ));
    }
    unmount() {
      (this.options.layoutId && this.willUpdate(),
        this.root.nodes.remove(this));
      let e = this.getStack();
      (e && e.remove(this),
        this.parent && this.parent.children.delete(this),
        (this.instance = void 0),
        this.eventHandlers.clear(),
        Tt(this.updateProjection));
    }
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return (
        this.isAnimationBlocked ||
        (this.parent && this.parent.isTreeAnimationBlocked()) ||
        !1
      );
    }
    startUpdate() {
      this.isUpdateBlocked() ||
        ((this.isUpdating = !0),
        this.nodes && this.nodes.forEach(Gc),
        this.animationId++);
    }
    getTransformTemplate() {
      let { visualElement: e } = this.options;
      return e && e.getProps().transformTemplate;
    }
    willUpdate(e = !0) {
      if (((this.root.hasTreeAnimated = !0), this.root.isUpdateBlocked())) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (
        (window.MotionCancelOptimisedAnimation &&
          !this.hasCheckedOptimisedAppear &&
          Ac(this),
        !this.root.isUpdating && this.root.startUpdate(),
        this.isLayoutDirty)
      )
        return;
      this.isLayoutDirty = !0;
      for (let e = 0; e < this.path.length; e++) {
        let t = this.path[e];
        ((t.shouldResetTransform = !0),
          (typeof t.latestValues.x == `string` ||
            typeof t.latestValues.y == `string`) &&
            (t.isLayoutDirty = !0),
          t.updateScroll(`snapshot`),
          t.options.layoutRoot && t.willUpdate(!1));
      }
      let { layoutId: t, layout: n } = this.options;
      if (t === void 0 && !n) return;
      let r = this.getTransformTemplate();
      ((this.prevTransformTemplateValue = r
        ? r(this.latestValues, ``)
        : void 0),
        this.updateSnapshot(),
        e && this.notifyListeners(`willUpdate`));
    }
    update() {
      if (((this.updateScheduled = !1), this.isUpdateBlocked())) {
        let e = this.updateBlockedByResize;
        (this.unblockUpdate(),
          (this.updateBlockedByResize = !1),
          this.clearAllSnapshots(),
          e && this.nodes.forEach(Rc),
          this.nodes.forEach(Lc));
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(zc);
        return;
      }
      ((this.animationCommitId = this.animationId),
        this.isUpdating
          ? ((this.isUpdating = !1),
            this.nodes.forEach(Bc),
            this.nodes.forEach(Vc),
            this.nodes.forEach(Mc),
            this.nodes.forEach(Nc))
          : this.nodes.forEach(zc),
        this.clearAllSnapshots());
      let e = At.now();
      ((Et.delta = Be(0, 1e3 / 60, e - Et.timestamp)),
        (Et.timestamp = e),
        (Et.isProcessing = !0),
        Dt.update.process(Et),
        Dt.preRender.process(Et),
        Dt.render.process(Et),
        (Et.isProcessing = !1));
    }
    didUpdate() {
      this.updateScheduled ||
        ((this.updateScheduled = !0), Ta.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      (this.nodes.forEach(Ic), this.sharedNodes.forEach(Kc));
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled ||
        ((this.projectionUpdateScheduled = !0),
        M.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      M.postRender(() => {
        this.isLayoutDirty
          ? this.root.didUpdate()
          : this.root.checkUpdateFailed();
      });
    }
    updateSnapshot() {
      !this.snapshot &&
        this.instance &&
        ((this.snapshot = this.measure()),
        this.snapshot &&
          !zs(this.snapshot.measuredBox.x) &&
          !zs(this.snapshot.measuredBox.y) &&
          (this.snapshot = void 0));
    }
    updateLayout() {
      if (
        !this.instance ||
        (this.updateScroll(),
        !(this.options.alwaysMeasureLayout && this.isLead()) &&
          !this.isLayoutDirty)
      )
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let e = 0; e < this.path.length; e++) this.path[e].updateScroll();
      let e = this.layout;
      ((this.layout = this.measure(!1)),
        this.layoutVersion++,
        (this.layoutCorrected ||= mo()),
        (this.isLayoutDirty = !1),
        (this.projectionDelta = void 0),
        this.notifyListeners(`measure`, this.layout.layoutBox));
      let { visualElement: t } = this.options;
      t &&
        t.notify(
          `LayoutMeasure`,
          this.layout.layoutBox,
          e ? e.layoutBox : void 0,
        );
    }
    updateScroll(e = `measure`) {
      let t = !!(this.options.layoutScroll && this.instance);
      if (
        (this.scroll &&
          this.scroll.animationId === this.root.animationId &&
          this.scroll.phase === e &&
          (t = !1),
        t && this.instance)
      ) {
        let t = r(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: e,
          isRoot: t,
          offset: n(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : t,
        };
      }
    }
    resetTransform() {
      if (!i) return;
      let e =
          this.isLayoutDirty ||
          this.shouldResetTransform ||
          this.options.alwaysMeasureLayout,
        t = this.projectionDelta && !ec(this.projectionDelta),
        n = this.getTransformTemplate(),
        r = n ? n(this.latestValues, ``) : void 0,
        a = r !== this.prevTransformTemplateValue;
      e &&
        this.instance &&
        (t || zo(this.latestValues) || a) &&
        (i(this.instance, r),
        (this.shouldResetTransform = !1),
        this.scheduleRender());
    }
    measure(e = !0) {
      let t = this.measurePageBox(),
        n = this.removeElementScroll(t);
      return (
        e && (n = this.removeTransform(n)),
        tl(n),
        {
          animationId: this.root.animationId,
          measuredBox: t,
          layoutBox: n,
          latestValues: {},
          source: this.id,
        }
      );
    }
    measurePageBox() {
      let { visualElement: e } = this.options;
      if (!e) return mo();
      let t = e.measureViewportBox();
      if (!(this.scroll?.wasRoot || this.path.some(rl))) {
        let { scroll: e } = this.root;
        e && (qo(t.x, e.offset.x), qo(t.y, e.offset.y));
      }
      return t;
    }
    removeElementScroll(e) {
      let t = mo();
      if ((Ns(t, e), this.scroll?.wasRoot)) return t;
      for (let n = 0; n < this.path.length; n++) {
        let r = this.path[n],
          { scroll: i, options: a } = r;
        r !== this.root &&
          i &&
          a.layoutScroll &&
          (i.wasRoot && Ns(t, e), qo(t.x, i.offset.x), qo(t.y, i.offset.y));
      }
      return t;
    }
    applyTransform(e, t = !1, n) {
      let r = n || mo();
      Ns(r, e);
      for (let e = 0; e < this.path.length; e++) {
        let n = this.path[e];
        (!t &&
          n.options.layoutScroll &&
          n.scroll &&
          n !== n.root &&
          (qo(r.x, -n.scroll.offset.x), qo(r.y, -n.scroll.offset.y)),
          zo(n.latestValues) && Xo(r, n.latestValues, n.layout?.layoutBox));
      }
      return (
        zo(this.latestValues) &&
          Xo(r, this.latestValues, this.layout?.layoutBox),
        r
      );
    }
    removeTransform(e) {
      let t = mo();
      Ns(t, e);
      for (let e = 0; e < this.path.length; e++) {
        let n = this.path[e];
        if (!zo(n.latestValues)) continue;
        let r;
        (n.instance &&
          (Ro(n.latestValues) && n.updateSnapshot(),
          (r = mo()),
          Ns(r, n.measurePageBox())),
          Qs(t, n.latestValues, n.snapshot?.layoutBox, r));
      }
      return (zo(this.latestValues) && Qs(t, this.latestValues), t);
    }
    setTargetDelta(e) {
      ((this.targetDelta = e),
        this.root.scheduleUpdateProjection(),
        (this.isProjectionDirty = !0));
    }
    setOptions(e) {
      this.options = {
        ...this.options,
        ...e,
        crossfade: e.crossfade === void 0 || e.crossfade,
      };
    }
    clearMeasurements() {
      ((this.scroll = void 0),
        (this.layout = void 0),
        (this.snapshot = void 0),
        (this.prevTransformTemplateValue = void 0),
        (this.targetDelta = void 0),
        (this.target = void 0),
        (this.isLayoutDirty = !1));
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent &&
        this.relativeParent.resolvedRelativeTargetAt !== Et.timestamp &&
        this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(e = !1) {
      let t = this.getLead();
      ((this.isProjectionDirty ||= t.isProjectionDirty),
        (this.isTransformDirty ||= t.isTransformDirty),
        (this.isSharedProjectionDirty ||= t.isSharedProjectionDirty));
      let n = !!this.resumingFrom || this !== t;
      if (!(
        e ||
        (n && this.isSharedProjectionDirty) ||
        this.isProjectionDirty ||
        this.parent?.isProjectionDirty ||
        this.attemptToResolveRelativeTarget ||
        this.root.updateBlockedByResize
      ))
        return;
      let { layout: r, layoutId: i } = this.options;
      if (!this.layout || !(r || i)) return;
      this.resolvedRelativeTargetAt = Et.timestamp;
      let a = this.getClosestProjectingParent();
      (a &&
        this.linkedParentVersion !== a.layoutVersion &&
        !a.options.layoutRoot &&
        this.removeRelativeTarget(),
        !this.targetDelta &&
          !this.relativeTarget &&
          (this.options.layoutAnchor !== !1 && a && a.layout
            ? this.createRelativeTarget(
                a,
                this.layout.layoutBox,
                a.layout.layoutBox,
              )
            : this.removeRelativeTarget()),
        (this.relativeTarget || this.targetDelta) &&
          (this.target ||
            ((this.target = mo()), (this.targetWithTransforms = mo())),
          this.relativeTarget &&
          this.relativeTargetOrigin &&
          this.relativeParent &&
          this.relativeParent.target
            ? (this.forceRelativeParentToResolveTarget(),
              Ws(
                this.target,
                this.relativeTarget,
                this.relativeParent.target,
                this.options.layoutAnchor || void 0,
              ))
            : this.targetDelta
              ? (this.resumingFrom
                  ? this.applyTransform(this.layout.layoutBox, !1, this.target)
                  : Ns(this.target, this.layout.layoutBox),
                V(this.target, this.targetDelta))
              : Ns(this.target, this.layout.layoutBox),
          this.attemptToResolveRelativeTarget &&
            ((this.attemptToResolveRelativeTarget = !1),
            this.options.layoutAnchor !== !1 &&
            a &&
            !!a.resumingFrom == !!this.resumingFrom &&
            !a.options.layoutScroll &&
            a.target &&
            this.animationProgress !== 1
              ? this.createRelativeTarget(a, this.target, a.target)
              : (this.relativeParent = this.relativeTarget = void 0)),
          oo.value && Tc.calculatedTargetDeltas++));
    }
    getClosestProjectingParent() {
      if (!(
        !this.parent ||
        Ro(this.parent.latestValues) ||
        Bo(this.parent.latestValues)
      ))
        return this.parent.isProjecting()
          ? this.parent
          : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!(
        (this.relativeTarget || this.targetDelta || this.options.layoutRoot) &&
        this.layout
      );
    }
    createRelativeTarget(e, t, n) {
      ((this.relativeParent = e),
        (this.linkedParentVersion = e.layoutVersion),
        this.forceRelativeParentToResolveTarget(),
        (this.relativeTarget = mo()),
        (this.relativeTargetOrigin = mo()),
        Ks(
          this.relativeTargetOrigin,
          t,
          n,
          this.options.layoutAnchor || void 0,
        ),
        Ns(this.relativeTarget, this.relativeTargetOrigin));
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      let e = this.getLead(),
        t = !!this.resumingFrom || this !== e,
        n = !0;
      if (
        ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (n = !1),
        t &&
          (this.isSharedProjectionDirty || this.isTransformDirty) &&
          (n = !1),
        this.resolvedRelativeTargetAt === Et.timestamp && (n = !1),
        n)
      )
        return;
      let { layout: r, layoutId: i } = this.options;
      if (
        ((this.isTreeAnimating = !!(
          (this.parent && this.parent.isTreeAnimating) ||
          this.currentAnimation ||
          this.pendingAnimation
        )),
        this.isTreeAnimating ||
          (this.targetDelta = this.relativeTarget = void 0),
        !this.layout || !(r || i))
      )
        return;
      Ns(this.layoutCorrected, this.layout.layoutBox);
      let a = this.treeScale.x,
        o = this.treeScale.y;
      (Ko(this.layoutCorrected, this.treeScale, this.path, t),
        e.layout &&
          !e.target &&
          (this.treeScale.x !== 1 || this.treeScale.y !== 1) &&
          ((e.target = e.layout.layoutBox), (e.targetWithTransforms = mo())));
      let { target: s } = e;
      s
        ? (!this.projectionDelta || !this.prevProjectionDelta
            ? this.createProjectionDeltas()
            : (Ps(this.prevProjectionDelta.x, this.projectionDelta.x),
              Ps(this.prevProjectionDelta.y, this.projectionDelta.y)),
          Hs(this.projectionDelta, this.layoutCorrected, s, this.latestValues),
          (this.treeScale.x === a &&
            this.treeScale.y === o &&
            oc(this.projectionDelta.x, this.prevProjectionDelta.x) &&
            oc(this.projectionDelta.y, this.prevProjectionDelta.y)) ||
            ((this.hasProjected = !0),
            this.scheduleRender(),
            this.notifyListeners(`projectionUpdate`, s)),
          oo.value && Tc.calculatedProjections++)
        : this.prevProjectionDelta &&
          (this.createProjectionDeltas(), this.scheduleRender());
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(e = !0) {
      if ((this.options.visualElement?.scheduleRender(), e)) {
        let e = this.getStack();
        e && e.scheduleRender();
      }
      this.resumingFrom &&
        !this.resumingFrom.instance &&
        (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      ((this.prevProjectionDelta = fo()),
        (this.projectionDelta = fo()),
        (this.projectionDeltaWithTransform = fo()));
    }
    setAnimationOrigin(e, t = !1, n) {
      let r = this.snapshot,
        i = r ? r.latestValues : {},
        a = { ...this.latestValues },
        o = fo();
      ((this.relativeParent && this.relativeParent.options.layoutRoot) ||
        (this.relativeTarget = this.relativeTargetOrigin = void 0),
        (this.attemptToResolveRelativeTarget = !t));
      let s = mo(),
        c =
          (r ? r.source : void 0) !==
          (this.layout ? this.layout.source : void 0),
        l = this.getStack(),
        u = !l || l.members.length <= 1,
        d = !(!c || u || this.options.crossfade !== !0 || this.path.some(Xc));
      this.animationProgress = 0;
      let f,
        p = n?.interpolateProjection(e);
      ((this.mixTargetDelta = (t) => {
        let n = t / 1e3,
          r = p?.(n);
        (r
          ? ((o.x.translate = r.x),
            (o.x.scale = F(e.x.scale, 1, n)),
            (o.x.origin = e.x.origin),
            (o.x.originPoint = e.x.originPoint),
            (o.y.translate = r.y),
            (o.y.scale = F(e.y.scale, 1, n)),
            (o.y.origin = e.y.origin),
            (o.y.originPoint = e.y.originPoint))
          : (qc(o.x, e.x, n), qc(o.y, e.y, n)),
          this.setTargetDelta(o),
          this.relativeTarget &&
            this.relativeTargetOrigin &&
            this.layout &&
            this.relativeParent &&
            this.relativeParent.layout &&
            (Ks(
              s,
              this.layout.layoutBox,
              this.relativeParent.layout.layoutBox,
              this.options.layoutAnchor || void 0,
            ),
            Yc(this.relativeTarget, this.relativeTargetOrigin, s, n),
            f && nc(this.relativeTarget, f) && (this.isProjectionDirty = !1),
            (f ||= mo()),
            Ns(f, this.relativeTarget)),
          c &&
            ((this.animationValues = a), fc(a, i, this.latestValues, n, d, u)),
          r &&
            r.rotate !== void 0 &&
            ((this.animationValues ||= a),
            (this.animationValues.pathRotation = r.rotate)),
          this.root.scheduleUpdateProjection(),
          this.scheduleRender(),
          (this.animationProgress = n));
      }),
        this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0));
    }
    startAnimation(e) {
      (this.notifyListeners(`animationStart`),
        this.currentAnimation?.stop(),
        this.resumingFrom?.currentAnimation?.stop(),
        (this.pendingAnimation &&= (Tt(this.pendingAnimation), void 0)),
        (this.pendingAnimation = M.update(() => {
          ((wc.hasAnimatedSinceResize = !0),
            (this.motionValue ||= Ti(0)),
            this.motionValue.jump(0, !1),
            (this.currentAnimation = _c(this.motionValue, [0, 1e3], {
              ...e,
              velocity: 0,
              isSync: !0,
              onUpdate: (t) => {
                (this.mixTargetDelta(t), e.onUpdate && e.onUpdate(t));
              },
              onComplete: () => {
                (e.onComplete && e.onComplete(), this.completeAnimation());
              },
            })),
            this.resumingFrom &&
              (this.resumingFrom.currentAnimation = this.currentAnimation),
            (this.pendingAnimation = void 0));
        })));
    }
    completeAnimation() {
      this.resumingFrom &&
        ((this.resumingFrom.currentAnimation = void 0),
        (this.resumingFrom.preserveOpacity = void 0));
      let e = this.getStack();
      (e && e.exitAnimationComplete(),
        (this.resumingFrom =
          this.currentAnimation =
          this.animationValues =
            void 0),
        this.notifyListeners(`animationComplete`));
    }
    finishAnimation() {
      (this.currentAnimation &&
        (this.mixTargetDelta && this.mixTargetDelta(Dc),
        this.currentAnimation.stop()),
        this.completeAnimation());
    }
    applyTransformsToTarget() {
      let e = this.getLead(),
        { targetWithTransforms: t, target: n, layout: r, latestValues: i } = e;
      if (t && n && r) {
        if (
          this !== e &&
          this.layout &&
          r &&
          nl(this.options.animationType, this.layout.layoutBox, r.layoutBox)
        ) {
          n = this.target || mo();
          let t = zs(this.layout.layoutBox.x);
          ((n.x.min = e.target.x.min), (n.x.max = n.x.min + t));
          let r = zs(this.layout.layoutBox.y);
          ((n.y.min = e.target.y.min), (n.y.max = n.y.min + r));
        }
        (Ns(t, n),
          Xo(t, i),
          Hs(this.projectionDeltaWithTransform, this.layoutCorrected, t, i));
      }
    }
    registerSharedNode(e, t) {
      (this.sharedNodes.has(e) || this.sharedNodes.set(e, new Cc()),
        this.sharedNodes.get(e).add(t));
      let n = t.options.initialPromotionConfig;
      t.promote({
        transition: n ? n.transition : void 0,
        preserveFollowOpacity:
          n && n.shouldPreserveFollowOpacity
            ? n.shouldPreserveFollowOpacity(t)
            : void 0,
      });
    }
    isLead() {
      let e = this.getStack();
      return !e || e.lead === this;
    }
    getLead() {
      let { layoutId: e } = this.options;
      return (e && this.getStack()?.lead) || this;
    }
    getPrevLead() {
      let { layoutId: e } = this.options;
      return e ? this.getStack()?.prevLead : void 0;
    }
    getStack() {
      let { layoutId: e } = this.options;
      if (e) return this.root.sharedNodes.get(e);
    }
    promote({ needsReset: e, transition: t, preserveFollowOpacity: n } = {}) {
      let r = this.getStack();
      (r && r.promote(this, n),
        e && ((this.projectionDelta = void 0), (this.needsReset = !0)),
        t && this.setOptions({ transition: t }));
    }
    relegate() {
      let e = this.getStack();
      return e ? e.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      let { visualElement: e } = this.options;
      if (!e) return;
      let t = !1,
        { latestValues: n } = e;
      if (
        ((n.z ||
          n.rotate ||
          n.rotateX ||
          n.rotateY ||
          n.rotateZ ||
          n.skewX ||
          n.skewY) &&
          (t = !0),
        !t)
      )
        return;
      let r = {};
      n.z && kc(`z`, e, r, this.animationValues);
      for (let t = 0; t < Ec.length; t++)
        (kc(`rotate${Ec[t]}`, e, r, this.animationValues),
          kc(`skew${Ec[t]}`, e, r, this.animationValues));
      e.render();
      for (let t in r)
        (e.setStaticValue(t, r[t]),
          this.animationValues && (this.animationValues[t] = r[t]));
      e.scheduleRender();
    }
    applyProjectionStyles(e, t) {
      if (!this.instance || this.isSVG) return;
      if (!this.isVisible) {
        e.visibility = `hidden`;
        return;
      }
      let n = this.getTransformTemplate();
      if (this.needsReset) {
        ((this.needsReset = !1),
          (e.visibility = ``),
          (e.opacity = ``),
          (e.pointerEvents = Sc(t?.pointerEvents) || ``),
          (e.transform = n ? n(this.latestValues, ``) : `none`));
        return;
      }
      let r = this.getLead();
      if (!this.projectionDelta || !this.layout || !r.target) {
        (this.options.layoutId &&
          ((e.opacity =
            this.latestValues.opacity === void 0
              ? 1
              : this.latestValues.opacity),
          (e.pointerEvents = Sc(t?.pointerEvents) || ``)),
          this.hasProjected &&
            !zo(this.latestValues) &&
            ((e.transform = n ? n({}, ``) : `none`), (this.hasProjected = !1)));
        return;
      }
      e.visibility = ``;
      let i = r.animationValues || r.latestValues;
      this.applyTransformsToTarget();
      let a = cc(this.projectionDeltaWithTransform, this.treeScale, i);
      (n && (a = n(i, a)), (e.transform = a));
      let { x: o, y: s } = this.projectionDelta;
      ((e.transformOrigin = `${o.origin * 100}% ${s.origin * 100}% 0`),
        (e.opacity = r.animationValues
          ? r === this
            ? (i.opacity ?? this.latestValues.opacity ?? 1)
            : this.preserveOpacity
              ? this.latestValues.opacity
              : i.opacityExit
          : r === this
            ? i.opacity === void 0
              ? ``
              : i.opacity
            : i.opacityExit === void 0
              ? 0
              : i.opacityExit));
      for (let t in ss) {
        if (i[t] === void 0) continue;
        let { correct: n, applyTo: o, isCSSVariable: s } = ss[t],
          c = a === `none` ? i[t] : n(i[t], r);
        if (o) {
          let t = o.length;
          for (let n = 0; n < t; n++) e[o[n]] = c;
        } else
          s ? (this.options.visualElement.renderState.vars[t] = c) : (e[t] = c);
      }
      this.options.layoutId &&
        (e.pointerEvents = r === this ? Sc(t?.pointerEvents) || `` : `none`);
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    resetTree() {
      (this.root.nodes.forEach((e) => e.currentAnimation?.stop()),
        this.root.nodes.forEach(Lc),
        this.root.sharedNodes.clear());
    }
  };
}
function Mc(e) {
  e.updateLayout();
}
function Nc(e) {
  let t = e.resumeFrom?.snapshot || e.snapshot;
  if (e.isLead() && e.layout && t && e.hasListeners(`didUpdate`)) {
    let { layoutBox: n, measuredBox: r } = e.layout,
      { animationType: i } = e.options,
      a = t.source !== e.layout.source;
    if (i === `size`)
      sc((e) => {
        let r = a ? t.measuredBox[e] : t.layoutBox[e],
          i = zs(r);
        ((r.min = n[e].min), (r.max = r.min + i));
      });
    else if (i === `x` || i === `y`) {
      let e = i === `x` ? `y` : `x`;
      Ms(a ? t.measuredBox[e] : t.layoutBox[e], n[e]);
    } else
      nl(i, t.layoutBox, n) &&
        sc((r) => {
          let i = a ? t.measuredBox[r] : t.layoutBox[r],
            o = zs(n[r]);
          ((i.max = i.min + o),
            e.relativeTarget &&
              !e.currentAnimation &&
              ((e.isProjectionDirty = !0),
              (e.relativeTarget[r].max = e.relativeTarget[r].min + o)));
        });
    let o = fo();
    Hs(o, n, t.layoutBox);
    let s = fo();
    a ? Hs(s, e.applyTransform(r, !0), t.measuredBox) : Hs(s, n, t.layoutBox);
    let c = !ec(o),
      l = !1;
    if (!e.resumeFrom) {
      let r = e.getClosestProjectingParent();
      if (r && !r.resumeFrom) {
        let { snapshot: i, layout: a } = r;
        if (i && a) {
          let o = e.options.layoutAnchor || void 0,
            s = mo();
          Ks(s, t.layoutBox, i.layoutBox, o);
          let c = mo();
          (Ks(c, n, a.layoutBox, o),
            ic(s, c) || (l = !0),
            r.options.layoutRoot &&
              ((e.relativeTarget = c),
              (e.relativeTargetOrigin = s),
              (e.relativeParent = r)));
        }
      }
    }
    e.notifyListeners(`didUpdate`, {
      layout: n,
      snapshot: t,
      delta: s,
      layoutDelta: o,
      hasLayoutChanged: c,
      hasRelativeLayoutChanged: l,
    });
  } else if (e.isLead()) {
    let { onExitComplete: t } = e.options;
    t && t();
  }
  e.options.transition = void 0;
}
function Pc(e) {
  (oo.value && Tc.nodes++,
    e.parent &&
      (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty),
      (e.isSharedProjectionDirty ||= !!(
        e.isProjectionDirty ||
        e.parent.isProjectionDirty ||
        e.parent.isSharedProjectionDirty
      )),
      (e.isTransformDirty ||= e.parent.isTransformDirty)));
}
function Fc(e) {
  e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1;
}
function Ic(e) {
  e.clearSnapshot();
}
function Lc(e) {
  e.clearMeasurements();
}
function Rc(e) {
  ((e.isLayoutDirty = !0), e.updateLayout());
}
function zc(e) {
  e.isLayoutDirty = !1;
}
function Bc(e) {
  e.isAnimationBlocked &&
    e.layout &&
    !e.isLayoutDirty &&
    ((e.snapshot = e.layout), (e.isLayoutDirty = !0));
}
function Vc(e) {
  let { visualElement: t } = e.options;
  (t && t.getProps().onBeforeLayoutMeasure && t.notify(`BeforeLayoutMeasure`),
    e.resetTransform());
}
function Hc(e) {
  (e.finishAnimation(),
    (e.targetDelta = e.relativeTarget = e.target = void 0),
    (e.isProjectionDirty = !0));
}
function Uc(e) {
  e.resolveTargetDelta();
}
function Wc(e) {
  e.calcProjection();
}
function Gc(e) {
  e.resetSkewAndRotation();
}
function Kc(e) {
  e.removeLeadSnapshot();
}
function qc(e, t, n) {
  ((e.translate = F(t.translate, 0, n)),
    (e.scale = F(t.scale, 1, n)),
    (e.origin = t.origin),
    (e.originPoint = t.originPoint));
}
function Jc(e, t, n, r) {
  ((e.min = F(t.min, n.min, r)), (e.max = F(t.max, n.max, r)));
}
function Yc(e, t, n, r) {
  (Jc(e.x, t.x, n.x, r), Jc(e.y, t.y, n.y, r));
}
function Xc(e) {
  return e.animationValues && e.animationValues.opacityExit !== void 0;
}
var Zc = { duration: 0.45, ease: [0.4, 0, 0.1, 1] },
  Qc = (e) =>
    typeof navigator < `u` &&
    navigator.userAgent &&
    navigator.userAgent.toLowerCase().includes(e),
  $c = Qc(`applewebkit/`) && !Qc(`chrome/`) ? Math.round : Ke;
function el(e) {
  ((e.min = $c(e.min)), (e.max = $c(e.max)));
}
function tl(e) {
  (el(e.x), el(e.y));
}
function nl(e, t, n) {
  return (
    e === `position` || (e === `preserve-aspect` && !Bs(ac(t), ac(n), 0.2))
  );
}
function rl(e) {
  return e !== e.root && e.scroll?.wasRoot;
}
var il = jc({
    attachResizeListener: (e, t) => vc(e, `resize`, t),
    measureScroll: () => ({
      x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
      y: document.documentElement.scrollTop || document.body?.scrollTop || 0,
    }),
    checkIsScrollRoot: () => !0,
  }),
  al = { current: void 0 },
  ol = jc({
    measureScroll: (e) => ({ x: e.scrollLeft, y: e.scrollTop }),
    defaultParent: () => {
      if (!al.current) {
        let e = new il({});
        (e.mount(window), e.setOptions({ layoutScroll: !0 }), (al.current = e));
      }
      return al.current;
    },
    resetTransform: (e, t) => {
      e.style.transform = t === void 0 ? `none` : t;
    },
    checkIsScrollRoot: (e) => window.getComputedStyle(e).position === `fixed`,
  }),
  sl = (0, T.createContext)({
    transformPagePoint: (e) => e,
    isStatic: !1,
    reducedMotion: `never`,
  });
function cl(e, t) {
  if (typeof e == `function`) return e(t);
  e != null && (e.current = t);
}
function ll(...e) {
  return (t) => {
    let n = !1,
      r = e.map((e) => {
        let r = cl(e, t);
        return (!n && typeof r == `function` && (n = !0), r);
      });
    if (n)
      return () => {
        for (let t = 0; t < r.length; t++) {
          let n = r[t];
          typeof n == `function` ? n() : cl(e[t], null);
        }
      };
  };
}
function ul(...e) {
  return T.useCallback(ll(...e), e);
}
var dl = class extends T.Component {
  getSnapshotBeforeUpdate(e) {
    let t = this.props.childRef.current;
    if (
      wa(t) &&
      e.isPresent &&
      !this.props.isPresent &&
      this.props.pop !== !1
    ) {
      let e = t.offsetParent,
        n = (wa(e) && e.offsetWidth) || 0,
        r = (wa(e) && e.offsetHeight) || 0,
        i = getComputedStyle(t),
        a = this.props.sizeRef.current;
      ((a.height = parseFloat(i.height)),
        (a.width = parseFloat(i.width)),
        (a.top = t.offsetTop),
        (a.left = t.offsetLeft),
        (a.right = n - a.width - a.left),
        (a.bottom = r - a.height - a.top),
        (a.direction = i.direction));
    }
    return null;
  }
  componentDidUpdate() {}
  render() {
    return this.props.children;
  }
};
function fl({
  children: e,
  isPresent: t,
  anchorX: n,
  anchorY: r,
  root: i,
  pop: a,
}) {
  let o = (0, T.useId)(),
    s = (0, T.useRef)(null),
    c = (0, T.useRef)({
      width: 0,
      height: 0,
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      direction: `ltr`,
    }),
    { nonce: l } = (0, T.useContext)(sl),
    u = ul(s, a === !1 ? void 0 : (e.props?.ref ?? e?.ref));
  return (
    (0, T.useInsertionEffect)(() => {
      let {
        width: e,
        height: u,
        top: d,
        left: f,
        right: p,
        bottom: m,
        direction: h,
      } = c.current;
      if (t || a === !1 || !s.current || !e || !u) return;
      let g = h === `rtl`,
        _ =
          n === `left`
            ? g
              ? `right: ${p}`
              : `left: ${f}`
            : g
              ? `left: ${f}`
              : `right: ${p}`,
        v = r === `bottom` ? `bottom: ${m}` : `top: ${d}`;
      s.current.dataset.motionPopId = o;
      let y = document.createElement(`style`);
      l && (y.nonce = l);
      let b = i ?? document.head;
      return (
        b.appendChild(y),
        y.sheet &&
          y.sheet.insertRule(`
          [data-motion-pop-id="${o}"] {
            position: absolute !important;
            width: ${e}px !important;
            height: ${u}px !important;
            ${_}px !important;
            ${v}px !important;
          }
        `),
        () => {
          (s.current?.removeAttribute(`data-motion-pop-id`),
            b.contains(y) && b.removeChild(y));
        }
      );
    }, [t]),
    (0, A.jsx)(dl, {
      isPresent: t,
      childRef: s,
      sizeRef: c,
      pop: a,
      children: a === !1 ? e : T.cloneElement(e, { ref: u }),
    })
  );
}
var pl = ({
  children: e,
  initial: t,
  isPresent: n,
  onExitComplete: r,
  custom: i,
  presenceAffectsLayout: a,
  mode: o,
  anchorX: s,
  anchorY: c,
  root: l,
}) => {
  let u = Fe(ml),
    d = (0, T.useId)(),
    f = (0, T.useRef)(n),
    p = (0, T.useRef)(r);
  Ie(() => {
    ((f.current = n), (p.current = r));
  });
  let m = !0,
    h = (0, T.useMemo)(
      () => (
        (m = !1),
        {
          id: d,
          initial: t,
          isPresent: n,
          custom: i,
          onExitComplete: (e) => {
            u.set(e, !0);
            for (let e of u.values()) if (!e) return;
            r && r();
          },
          register: (e) => (
            u.set(e, !1),
            () => {
              (u.delete(e), !f.current && !u.size && p.current?.());
            }
          ),
        }
      ),
      [n, u, r],
    );
  return (
    a && m && (h = { ...h }),
    (0, T.useMemo)(() => {
      u.forEach((e, t) => u.set(t, !1));
    }, [n]),
    T.useEffect(() => {
      !n && !u.size && r && r();
    }, [n]),
    (e = (0, A.jsx)(fl, {
      pop: o === `popLayout`,
      isPresent: n,
      anchorX: s,
      anchorY: c,
      root: l,
      children: e,
    })),
    (0, A.jsx)(Le.Provider, { value: h, children: e })
  );
};
function ml() {
  return new Map();
}
function hl(e = !0) {
  let t = (0, T.useContext)(Le);
  if (t === null) return [!0, null];
  let { isPresent: n, onExitComplete: r, register: i } = t,
    a = (0, T.useId)();
  (0, T.useEffect)(() => {
    if (e) return i(a);
  }, [e]);
  let o = (0, T.useCallback)(() => e && r && r(a), [a, r, e]);
  return !n && r ? [!1, o] : [!0];
}
var gl = (e) => e.key || ``;
function _l(e) {
  let t = [];
  return (
    T.Children.forEach(e, (e) => {
      (0, T.isValidElement)(e) && t.push(e);
    }),
    t
  );
}
var vl = ({
    children: e,
    custom: t,
    initial: n = !0,
    onExitComplete: r,
    presenceAffectsLayout: i = !0,
    mode: a = `sync`,
    propagate: o = !1,
    anchorX: s = `left`,
    anchorY: c = `top`,
    root: l,
  }) => {
    let [u, d] = hl(o),
      f = (0, T.useMemo)(() => _l(e), [e]),
      p = o && !u ? [] : f.map(gl),
      m = (0, T.useRef)(!0),
      h = (0, T.useRef)(f),
      g = Fe(() => new Map()),
      _ = (0, T.useRef)(new Set()),
      [v, y] = (0, T.useState)(f),
      [b, x] = (0, T.useState)(f);
    Ie(() => {
      ((m.current = !1), (h.current = f));
      for (let e = 0; e < b.length; e++) {
        let t = gl(b[e]);
        p.includes(t)
          ? (g.delete(t), _.current.delete(t))
          : g.get(t) !== !0 && g.set(t, !1);
      }
    }, [b, p.length, p.join(`-`)]);
    let S = [];
    if (f !== v) {
      let e = [...f];
      for (let t = 0; t < b.length; t++) {
        let n = b[t],
          r = gl(n);
        p.includes(r) || (e.splice(t, 0, n), S.push(n));
      }
      return (a === `wait` && S.length && (e = S), x(_l(e)), y(f), null);
    }
    let { forceRender: ee } = (0, T.useContext)(Pe);
    return (0, A.jsx)(A.Fragment, {
      children: b.map((e) => {
        let v = gl(e),
          y = o && !u ? !1 : f === b || p.includes(v);
        return (0, A.jsx)(
          pl,
          {
            isPresent: y,
            initial: !m.current || n ? void 0 : !1,
            custom: t,
            presenceAffectsLayout: i,
            mode: a,
            root: l,
            onExitComplete: y
              ? void 0
              : () => {
                  if (_.current.has(v)) return;
                  if (g.has(v)) (_.current.add(v), g.set(v, !0));
                  else return;
                  let e = !0;
                  (g.forEach((t) => {
                    t || (e = !1);
                  }),
                    e && (ee?.(), x(h.current), o && d?.(), r && r()));
                },
            anchorX: s,
            anchorY: c,
            children: e,
          },
          v,
        );
      }),
    });
  },
  yl = (0, T.createContext)({ strict: !1 }),
  H = {
    animation: [
      `animate`,
      `variants`,
      `whileHover`,
      `whileTap`,
      `exit`,
      `whileInView`,
      `whileFocus`,
      `whileDrag`,
    ],
    exit: [`exit`],
    drag: [`drag`, `dragControls`],
    focus: [`whileFocus`],
    hover: [`whileHover`, `onHoverStart`, `onHoverEnd`],
    tap: [`whileTap`, `onTap`, `onTapStart`, `onTapCancel`],
    pan: [`onPan`, `onPanStart`, `onPanSessionStart`, `onPanEnd`],
    inView: [`whileInView`, `onViewportEnter`, `onViewportLeave`],
    layout: [`layout`, `layoutId`],
  },
  bl = !1;
function xl() {
  if (bl) return;
  let e = {};
  for (let t in H) e[t] = { isEnabled: (e) => H[t].some((t) => !!e[t]) };
  (ko(e), (bl = !0));
}
function Sl() {
  return (xl(), Ao());
}
function Cl(e) {
  let t = Sl();
  for (let n in e) t[n] = { ...t[n], ...e[n] };
  ko(t);
}
var wl = new Set(
  `animate.exit.variants.initial.style.values.variants.transition.transformTemplate.custom.inherit.onBeforeLayoutMeasure.onAnimationStart.onAnimationComplete.onUpdate.onDragStart.onDrag.onDragEnd.onMeasureDragConstraints.onDirectionLock.onDragTransitionEnd._dragX._dragY.onHoverStart.onHoverEnd.onViewportEnter.onViewportLeave.globalTapTarget.propagate.ignoreStrict.viewport`.split(
    `.`,
  ),
);
function Tl(e) {
  return (
    e.startsWith(`while`) ||
    (e.startsWith(`drag`) && e !== `draggable`) ||
    e.startsWith(`layout`) ||
    e.startsWith(`onTap`) ||
    e.startsWith(`onPan`) ||
    e.startsWith(`onLayout`) ||
    wl.has(e)
  );
}
var El = c({ default: () => Dl }),
  Dl,
  Ol = o(() => {
    throw (
      (Dl = {}),
      Error(
        `Could not resolve "@emotion/is-prop-valid" imported by "framer-motion". Is it installed?`,
      )
    );
  }),
  kl = (e) => !Tl(e);
function Al(e) {
  typeof e == `function` && (kl = (t) => (t.startsWith(`on`) ? !Tl(t) : e(t)));
}
try {
  Al((Ol(), f(El)).default);
} catch {}
function jl(e, t, n) {
  let r = {};
  for (let i in e)
    (i === `values` && typeof e.values == `object`) ||
      qi(e[i]) ||
      ((kl(i) ||
        (n === !0 && Tl(i)) ||
        (!t && !Tl(i)) ||
        (e.draggable && i.startsWith(`onDrag`))) &&
        (r[i] = e[i]));
  return r;
}
var Ml = (0, T.createContext)({});
function Nl(e, t) {
  if (bo(e)) {
    let { initial: t, animate: n } = e;
    return {
      initial: t === !1 || _o(t) ? t : void 0,
      animate: _o(n) ? n : void 0,
    };
  }
  return e.inherit === !1 ? {} : t;
}
function Pl(e) {
  let { initial: t, animate: n } = Nl(e, (0, T.useContext)(Ml));
  return (0, T.useMemo)(() => ({ initial: t, animate: n }), [Fl(t), Fl(n)]);
}
function Fl(e) {
  return Array.isArray(e) ? e.join(` `) : e;
}
var Il = () => ({ style: {}, transform: {}, transformOrigin: {}, vars: {} });
function Ll(e, t, n) {
  for (let r in t) !qi(t[r]) && !cs(r, n) && (e[r] = t[r]);
}
function Rl({ transformTemplate: e }, t) {
  return (0, T.useMemo)(() => {
    let n = Il();
    return (ns(n, t, e), Object.assign({}, n.vars, n.style));
  }, [t]);
}
function zl(e, t) {
  let n = e.style || {},
    r = {};
  return (Ll(r, n, e), Object.assign(r, Rl(e, t)), r);
}
function Bl(e, t) {
  let n = {},
    r = zl(e, t);
  return (
    e.drag &&
      e.dragListener !== !1 &&
      ((n.draggable = !1),
      (r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = `none`),
      (r.touchAction =
        e.drag === !0 ? `none` : `pan-${e.drag === `x` ? `y` : `x`}`)),
    e.tabIndex === void 0 &&
      (e.onTap || e.onTapStart || e.whileTap) &&
      (n.tabIndex = 0),
    (n.style = r),
    n
  );
}
var Vl = () => ({ ...Il(), attrs: {} });
function Hl(e, t, n, r) {
  let i = (0, T.useMemo)(() => {
    let n = Vl();
    return (
      gs(n, t, vs(r), e.transformTemplate, e.style),
      { ...n.attrs, style: { ...n.style } }
    );
  }, [t]);
  if (e.style) {
    let t = {};
    (Ll(t, e.style, e), (i.style = { ...t, ...i.style }));
  }
  return i;
}
var Ul = [
  `animate`,
  `circle`,
  `defs`,
  `desc`,
  `ellipse`,
  `g`,
  `image`,
  `line`,
  `filter`,
  `marker`,
  `mask`,
  `metadata`,
  `path`,
  `pattern`,
  `polygon`,
  `polyline`,
  `rect`,
  `stop`,
  `switch`,
  `symbol`,
  `svg`,
  `text`,
  `tspan`,
  `use`,
  `view`,
];
function Wl(e) {
  return typeof e != `string` || e.includes(`-`)
    ? !1
    : !!(Ul.indexOf(e) > -1 || /[A-Z]/u.test(e));
}
function Gl(e, t, n, { latestValues: r }, i, a = !1, o) {
  let s = ((o ?? Wl(e)) ? Hl : Bl)(t, r, i, e),
    c = jl(t, typeof e == `string`, a),
    l = e === T.Fragment ? {} : { ...c, ...s, ref: n },
    { children: u } = t,
    d = (0, T.useMemo)(() => (qi(u) ? u.get() : u), [u]);
  return (0, T.createElement)(e, { ...l, children: d });
}
function Kl({ scrapeMotionValuesFromProps: e, createRenderState: t }, n, r, i) {
  return { latestValues: ql(n, r, i, e), renderState: t() };
}
function ql(e, t, n, r) {
  let i = {},
    a = r(e, {});
  for (let e in a) i[e] = Sc(a[e]);
  let { initial: o, animate: s } = e,
    c = bo(e),
    l = xo(e);
  t &&
    l &&
    !c &&
    e.inherit !== !1 &&
    (o === void 0 && (o = t.initial), s === void 0 && (s = t.animate));
  let u = n ? n.initial === !1 : !1;
  u ||= o === !1;
  let d = u ? s : o;
  if (d && typeof d != `boolean` && !go(d)) {
    let t = Array.isArray(d) ? d : [d];
    for (let n = 0; n < t.length; n++) {
      let r = Bi(e, t[n]);
      if (r) {
        let { transitionEnd: e, transition: t, ...n } = r;
        for (let e in n) {
          let t = n[e];
          if (Array.isArray(t)) {
            let e = u ? t.length - 1 : 0;
            t = t[e];
          }
          t !== null && (i[e] = t);
        }
        for (let t in e) i[t] = e[t];
      }
    }
  }
  return i;
}
var Jl = (e) => (t, n) => {
    let r = (0, T.useContext)(Ml),
      i = (0, T.useContext)(Le),
      a = () => Kl(e, t, r, i);
    return n ? a() : Fe(a);
  },
  Yl = Jl({ scrapeMotionValuesFromProps: ls, createRenderState: Il }),
  Xl = Jl({ scrapeMotionValuesFromProps: bs, createRenderState: Vl }),
  Zl = Symbol.for(`motionComponentSymbol`);
function Ql(e, t, n) {
  let r = (0, T.useRef)(n);
  (0, T.useInsertionEffect)(() => {
    r.current = n;
  });
  let i = (0, T.useRef)(null);
  return (0, T.useCallback)(
    (n) => {
      (n && e.onMount?.(n), t && (n ? t.mount(n) : t.unmount()));
      let a = r.current;
      if (typeof a == `function`) {
        if (n) {
          let e = a(n);
          typeof e == `function` && (i.current = e);
        } else i.current ? (i.current(), (i.current = null)) : a(n);
      } else a && (a.current = n);
    },
    [t],
  );
}
var $l = (0, T.createContext)({});
function eu(e) {
  return (
    e &&
    typeof e == `object` &&
    Object.prototype.hasOwnProperty.call(e, `current`)
  );
}
function tu(e, t, n, r, i, a) {
  let { visualElement: o } = (0, T.useContext)(Ml),
    s = (0, T.useContext)(yl),
    c = (0, T.useContext)(Le),
    l = (0, T.useContext)(sl),
    u = l.reducedMotion,
    d = l.skipAnimations,
    f = (0, T.useRef)(null),
    p = (0, T.useRef)(!1);
  ((r ||= s.renderer),
    !f.current &&
      r &&
      ((f.current = r(e, {
        visualState: t,
        parent: o,
        props: n,
        presenceContext: c,
        blockInitialAnimation: c ? c.initial === !1 : !1,
        reducedMotionConfig: u,
        skipAnimations: d,
        isSVG: a,
      })),
      p.current && f.current && (f.current.manuallyAnimateOnMount = !0)));
  let m = f.current,
    h = (0, T.useContext)($l);
  m &&
    !m.projection &&
    i &&
    (m.type === `html` || m.type === `svg`) &&
    nu(f.current, n, i, h);
  let g = (0, T.useRef)(!1);
  (0, T.useInsertionEffect)(() => {
    m && g.current && m.update(n, c);
  });
  let _ = n[Zi],
    v = (0, T.useRef)(
      !!_ &&
        typeof window < `u` &&
        !window.MotionHandoffIsComplete?.(_) &&
        window.MotionHasOptimisedAnimation?.(_),
    );
  return (
    Ie(() => {
      ((p.current = !0),
        m &&
          ((g.current = !0),
          (window.MotionIsMounted = !0),
          m.updateFeatures(),
          m.scheduleRenderMicrotask(),
          v.current && m.animationState && m.animationState.animateChanges()));
    }),
    (0, T.useEffect)(() => {
      m &&
        (!v.current && m.animationState && m.animationState.animateChanges(),
        (v.current &&=
          (queueMicrotask(() => {
            window.MotionHandoffMarkAsComplete?.(_);
          }),
          !1)),
        (m.enteringChildren = void 0));
    }),
    m
  );
}
function nu(e, t, n, r) {
  let {
    layoutId: i,
    layout: a,
    drag: o,
    dragConstraints: s,
    layoutScroll: c,
    layoutRoot: l,
    layoutAnchor: u,
    layoutCrossfade: d,
  } = t;
  ((e.projection = new n(
    e.latestValues,
    t[`data-framer-portal-id`] ? void 0 : ru(e.parent),
  )),
    e.projection.setOptions({
      layoutId: i,
      layout: a,
      alwaysMeasureLayout: !!o || (s && eu(s)),
      visualElement: e,
      animationType: typeof a == `string` ? a : `both`,
      initialPromotionConfig: r,
      crossfade: d,
      layoutScroll: c,
      layoutRoot: l,
      layoutAnchor: u,
    }));
}
function ru(e) {
  if (e) return e.options.allowProjection === !1 ? ru(e.parent) : e.projection;
}
function iu(e, { forwardMotionProps: t = !1, type: n } = {}, r, i) {
  r && Cl(r);
  let a = n ? n === `svg` : Wl(e),
    o = a ? Xl : Yl;
  function s(n, s) {
    let c,
      l = { ...(0, T.useContext)(sl), ...n, layoutId: au(n) },
      { isStatic: u } = l,
      d = Pl(n),
      f = o(n, u);
    if (!u && typeof window < `u`) {
      ou(l, r);
      let t = U(l);
      ((c = t.MeasureLayout),
        (d.visualElement = tu(e, f, l, i, t.ProjectionNode, a)));
    }
    return (0, A.jsxs)(Ml.Provider, {
      value: d,
      children: [
        c && d.visualElement
          ? (0, A.jsx)(c, { visualElement: d.visualElement, ...l })
          : null,
        Gl(e, n, Ql(f, d.visualElement, s), f, u, t, a),
      ],
    });
  }
  s.displayName = `motion.${typeof e == `string` ? e : `create(${e.displayName ?? e.name ?? ``})`}`;
  let c = (0, T.forwardRef)(s);
  return ((c[Zl] = e), c);
}
function au({ layoutId: e }) {
  let t = (0, T.useContext)(Pe).id;
  return t && e !== void 0 ? t + `-` + e : e;
}
function ou(e, t) {
  (0, T.useContext)(yl).strict;
}
function U(e) {
  let { drag: t, layout: n } = Sl();
  if (!t && !n) return {};
  let r = { ...t, ...n };
  return {
    MeasureLayout:
      t?.isEnabled(e) || n?.isEnabled(e) ? r.MeasureLayout : void 0,
    ProjectionNode: r.ProjectionNode,
  };
}
function su(e, t) {
  if (typeof Proxy > `u`) return iu;
  let n = new Map(),
    r = (n, r) => iu(n, r, e, t);
  return new Proxy((e, t) => r(e, t), {
    get: (i, a) =>
      a === `create`
        ? r
        : (n.has(a) || n.set(a, iu(a, void 0, e, t)), n.get(a)),
  });
}
var cu = (e, t) =>
    (t.isSVG ?? Wl(e))
      ? new xs(t)
      : new ds(t, { allowProjection: e !== T.Fragment }),
  lu = class extends No {
    constructor(e) {
      (super(e), (e.animationState ||= Os(e)));
    }
    updateAnimationControlsSubscription() {
      let { animate: e } = this.node.getProps();
      go(e) && (this.unmountControls = e.subscribe(this.node));
    }
    mount() {
      this.updateAnimationControlsSubscription();
    }
    update() {
      let { animate: e } = this.node.getProps(),
        { animate: t } = this.node.prevProps || {};
      e !== t && this.updateAnimationControlsSubscription();
    }
    unmount() {
      (this.node.animationState.reset(), this.unmountControls?.());
    }
  },
  uu = 0,
  du = {
    animation: { Feature: lu },
    exit: {
      Feature: class extends No {
        constructor() {
          (super(...arguments), (this.id = uu++), (this.isExitComplete = !1));
        }
        update() {
          if (!this.node.presenceContext) return;
          let { isPresent: e, onExitComplete: t } = this.node.presenceContext,
            { isPresent: n } = this.node.prevPresenceContext || {};
          if (!this.node.animationState || e === n) return;
          if (e && n === !1) {
            if (this.isExitComplete) {
              let { initial: e, custom: t } = this.node.getProps();
              if (
                typeof e == `string` ||
                (typeof e == `object` && e && !Array.isArray(e))
              ) {
                let n = Vi(this.node, e, t);
                if (n) {
                  let { transition: e, transitionEnd: t, ...r } = n;
                  for (let e in r) this.node.getValue(e)?.jump(r[e]);
                }
              }
              (this.node.animationState.reset(),
                this.node.animationState.animateChanges());
            } else this.node.animationState.setActive(`exit`, !1);
            this.isExitComplete = !1;
            return;
          }
          let r = this.node.animationState.setActive(`exit`, !e);
          t &&
            !e &&
            r.then(() => {
              ((this.isExitComplete = !0), t(this.id));
            });
        }
        mount() {
          let { register: e, onExitComplete: t } =
            this.node.presenceContext || {};
          (t && t(this.id), e && (this.unmount = e(this.id)));
        }
        unmount() {}
      },
    },
  };
function fu(e) {
  return { point: { x: e.pageX, y: e.pageY } };
}
var pu = (e) => (t) => Na(t) && e(t, fu(t));
function mu(e, t, n, r) {
  return vc(e, t, pu(n), r);
}
var hu = ({ current: e }) => (e ? e.ownerDocument.defaultView : null),
  gu = (e, t) => Math.abs(e - t);
function _u(e, t) {
  let n = gu(e.x, t.x),
    r = gu(e.y, t.y);
  return Math.sqrt(n ** 2 + r ** 2);
}
var vu = new Set([`auto`, `scroll`]),
  yu = class {
    constructor(
      e,
      t,
      {
        transformPagePoint: n,
        contextWindow: r = window,
        dragSnapToOrigin: i = !1,
        distanceThreshold: a = 3,
        element: o,
      } = {},
    ) {
      if (
        ((this.startEvent = null),
        (this.lastMoveEvent = null),
        (this.lastMoveEventInfo = null),
        (this.lastRawMoveEventInfo = null),
        (this.handlers = {}),
        (this.contextWindow = window),
        (this.scrollPositions = new Map()),
        (this.removeScrollListeners = null),
        (this.onElementScroll = (e) => {
          this.handleScroll(e.target);
        }),
        (this.onWindowScroll = () => {
          this.handleScroll(window);
        }),
        (this.updatePoint = () => {
          if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
          this.lastRawMoveEventInfo &&
            (this.lastMoveEventInfo = bu(
              this.lastRawMoveEventInfo,
              this.transformPagePoint,
            ));
          let e = W(this.lastMoveEventInfo, this.history),
            t = this.startEvent !== null,
            n = _u(e.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
          if (!t && !n) return;
          let { point: r } = e,
            { timestamp: i } = Et;
          this.history.push({ ...r, timestamp: i });
          let { onStart: a, onMove: o } = this.handlers;
          (t ||
            (a && a(this.lastMoveEvent, e),
            (this.startEvent = this.lastMoveEvent)),
            o && o(this.lastMoveEvent, e));
        }),
        (this.handlePointerMove = (e, t) => {
          ((this.lastMoveEvent = e),
            (this.lastRawMoveEventInfo = t),
            (this.lastMoveEventInfo = bu(t, this.transformPagePoint)),
            M.update(this.updatePoint, !0));
        }),
        (this.handlePointerUp = (e, t) => {
          this.end();
          let { onEnd: n, onSessionEnd: r, resumeAnimation: i } = this.handlers;
          if (
            ((this.dragSnapToOrigin || !this.startEvent) && i && i(),
            !(this.lastMoveEvent && this.lastMoveEventInfo))
          )
            return;
          let a = W(
            e.type === `pointercancel`
              ? this.lastMoveEventInfo
              : bu(t, this.transformPagePoint),
            this.history,
          );
          (this.startEvent && n && n(e, a), r && r(e, a));
        }),
        !Na(e))
      )
        return;
      ((this.dragSnapToOrigin = i),
        (this.handlers = t),
        (this.transformPagePoint = n),
        (this.distanceThreshold = a),
        (this.contextWindow = r || window));
      let s = bu(fu(e), this.transformPagePoint),
        { point: c } = s,
        { timestamp: l } = Et;
      this.history = [{ ...c, timestamp: l }];
      let { onSessionStart: u } = t;
      u && u(e, W(s, this.history));
      let d = { passive: !0, capture: !0 };
      ((this.removeListeners = qe(
        mu(this.contextWindow, `pointermove`, this.handlePointerMove, d),
        mu(this.contextWindow, `pointerup`, this.handlePointerUp, d),
        mu(this.contextWindow, `pointercancel`, this.handlePointerUp, d),
      )),
        o && this.startScrollTracking(o));
    }
    startScrollTracking(e) {
      let t = e.parentElement;
      for (; t;) {
        let e = getComputedStyle(t);
        ((vu.has(e.overflowX) || vu.has(e.overflowY)) &&
          this.scrollPositions.set(t, { x: t.scrollLeft, y: t.scrollTop }),
          (t = t.parentElement));
      }
      (this.scrollPositions.set(window, {
        x: window.scrollX,
        y: window.scrollY,
      }),
        window.addEventListener(`scroll`, this.onElementScroll, {
          capture: !0,
        }),
        window.addEventListener(`scroll`, this.onWindowScroll),
        (this.removeScrollListeners = () => {
          (window.removeEventListener(`scroll`, this.onElementScroll, {
            capture: !0,
          }),
            window.removeEventListener(`scroll`, this.onWindowScroll));
        }));
    }
    handleScroll(e) {
      let t = this.scrollPositions.get(e);
      if (!t) return;
      let n = e === window,
        r = n
          ? { x: window.scrollX, y: window.scrollY }
          : { x: e.scrollLeft, y: e.scrollTop },
        i = { x: r.x - t.x, y: r.y - t.y };
      (i.x !== 0 || i.y !== 0) &&
        (n
          ? this.lastMoveEventInfo &&
            ((this.lastMoveEventInfo.point.x += i.x),
            (this.lastMoveEventInfo.point.y += i.y))
          : this.history.length > 0 &&
            ((this.history[0].x -= i.x), (this.history[0].y -= i.y)),
        this.scrollPositions.set(e, r),
        M.update(this.updatePoint, !0));
    }
    updateHandlers(e) {
      this.handlers = e;
    }
    end() {
      (this.removeListeners && this.removeListeners(),
        this.removeScrollListeners && this.removeScrollListeners(),
        this.scrollPositions.clear(),
        Tt(this.updatePoint));
    }
  };
function bu(e, t) {
  return t ? { point: t(e.point) } : e;
}
function xu(e, t) {
  return { x: e.x - t.x, y: e.y - t.y };
}
function W({ point: e }, t) {
  return {
    point: e,
    delta: xu(e, Cu(t)),
    offset: xu(e, Su(t)),
    velocity: wu(t, 0.1),
  };
}
function Su(e) {
  return e[0];
}
function Cu(e) {
  return e[e.length - 1];
}
function wu(e, t) {
  if (e.length < 2) return { x: 0, y: 0 };
  let n = e.length - 1,
    r = null,
    i = Cu(e);
  for (; n >= 0 && ((r = e[n]), !(i.timestamp - r.timestamp > Xe(t)));) n--;
  if (!r) return { x: 0, y: 0 };
  r === e[0] &&
    e.length > 2 &&
    i.timestamp - r.timestamp > Xe(t) * 2 &&
    (r = e[1]);
  let a = Ze(i.timestamp - r.timestamp);
  if (a === 0) return { x: 0, y: 0 };
  let o = { x: (i.x - r.x) / a, y: (i.y - r.y) / a };
  return (o.x === 1 / 0 && (o.x = 0), o.y === 1 / 0 && (o.y = 0), o);
}
function Tu(e, { min: t, max: n }, r) {
  return (
    t !== void 0 && e < t
      ? (e = r ? F(t, e, r.min) : Math.max(e, t))
      : n !== void 0 && e > n && (e = r ? F(n, e, r.max) : Math.min(e, n)),
    e
  );
}
function Eu(e, t, n) {
  return {
    min: t === void 0 ? void 0 : e.min + t,
    max: n === void 0 ? void 0 : e.max + n - (e.max - e.min),
  };
}
function Du(e, { top: t, left: n, bottom: r, right: i }) {
  return { x: Eu(e.x, n, i), y: Eu(e.y, t, r) };
}
function Ou(e, t) {
  let n = t.min - e.min,
    r = t.max - e.max;
  return (
    t.max - t.min < e.max - e.min && ([n, r] = [r, n]),
    { min: n, max: r }
  );
}
function ku(e, t) {
  return { x: Ou(e.x, t.x), y: Ou(e.y, t.y) };
}
function Au(e, t) {
  let n = 0.5,
    r = zs(e),
    i = zs(t);
  return (
    i > r
      ? (n = Je(t.min, t.max - r, e.min))
      : r > i && (n = Je(e.min, e.max - i, t.min)),
    Be(0, 1, n)
  );
}
function ju(e, t) {
  let n = {};
  return (
    t.min !== void 0 && (n.min = t.min - e.min),
    t.max !== void 0 && (n.max = t.max - e.min),
    n
  );
}
var Mu = 0.35;
function Nu(e = Mu) {
  return (
    e === !1 ? (e = 0) : e === !0 && (e = Mu),
    { x: Pu(e, `left`, `right`), y: Pu(e, `top`, `bottom`) }
  );
}
function Pu(e, t, n) {
  return { min: Fu(e, t), max: Fu(e, n) };
}
function Fu(e, t) {
  return typeof e == `number` ? e : e[t] || 0;
}
var Iu = new WeakMap(),
  Lu = class {
    constructor(e) {
      ((this.openDragLock = null),
        (this.isDragging = !1),
        (this.currentDirection = null),
        (this.originPoint = { x: 0, y: 0 }),
        (this.constraints = !1),
        (this.hasMutatedConstraints = !1),
        (this.elastic = mo()),
        (this.latestPointerEvent = null),
        (this.latestPanInfo = null),
        (this.visualElement = e));
    }
    start(e, { snapToCursor: t = !1, distanceThreshold: n } = {}) {
      let { presenceContext: r } = this.visualElement;
      if (r && r.isPresent === !1) return;
      let i = (e) => {
          (t && this.snapToCursor(fu(e).point), this.stopAnimation());
        },
        a = (e, t) => {
          let { drag: n, dragPropagation: r, onDragStart: i } = this.getProps();
          if (
            n &&
            !r &&
            (this.openDragLock && this.openDragLock(),
            (this.openDragLock = Oa(n)),
            !this.openDragLock)
          )
            return;
          ((this.latestPointerEvent = e),
            (this.latestPanInfo = t),
            (this.isDragging = !0),
            (this.currentDirection = null),
            this.resolveConstraints(),
            this.visualElement.projection &&
              ((this.visualElement.projection.isAnimationBlocked = !0),
              (this.visualElement.projection.target = void 0)),
            sc((e) => {
              let t = this.getAxisMotionValue(e).get() || 0;
              if (Qt.test(t)) {
                let { projection: n } = this.visualElement;
                if (n && n.layout) {
                  let r = n.layout.layoutBox[e];
                  r && (t = zs(r) * (parseFloat(t) / 100));
                }
              }
              this.originPoint[e] = t;
            }),
            i && M.update(() => i(e, t), !1, !0),
            Yi(this.visualElement, `transform`));
          let { animationState: a } = this.visualElement;
          a && a.setActive(`whileDrag`, !0);
        },
        o = (e, t) => {
          ((this.latestPointerEvent = e), (this.latestPanInfo = t));
          let {
            dragPropagation: n,
            dragDirectionLock: r,
            onDirectionLock: i,
            onDrag: a,
          } = this.getProps();
          if (!n && !this.openDragLock) return;
          let { offset: o } = t;
          r && this.currentDirection === null
            ? ((this.currentDirection = Vu(o)),
              this.currentDirection !== null && i && i(this.currentDirection))
            : (this.updateAxis(`x`, t.point, o),
              this.updateAxis(`y`, t.point, o),
              this.visualElement.render(),
              a && M.update(() => a(e, t), !1, !0));
        },
        s = (e, t) => {
          ((this.latestPointerEvent = e),
            (this.latestPanInfo = t),
            this.stop(e, t),
            (this.latestPointerEvent = null),
            (this.latestPanInfo = null));
        },
        c = () => {
          let { dragSnapToOrigin: e } = this.getProps();
          (e || this.constraints) && this.startAnimation({ x: 0, y: 0 });
        },
        { dragSnapToOrigin: l } = this.getProps();
      this.panSession = new yu(
        e,
        {
          onSessionStart: i,
          onStart: a,
          onMove: o,
          onSessionEnd: s,
          resumeAnimation: c,
        },
        {
          transformPagePoint: this.visualElement.getTransformPagePoint(),
          dragSnapToOrigin: l,
          distanceThreshold: n,
          contextWindow: hu(this.visualElement),
          element: this.visualElement.current,
        },
      );
    }
    stop(e, t) {
      let n = e || this.latestPointerEvent,
        r = t || this.latestPanInfo,
        i = this.isDragging;
      if ((this.cancel(), !i || !r || !n)) return;
      let { velocity: a } = r;
      this.startAnimation(a);
      let { onDragEnd: o } = this.getProps();
      o && M.postRender(() => o(n, r));
    }
    cancel() {
      this.isDragging = !1;
      let { projection: e, animationState: t } = this.visualElement;
      (e && (e.isAnimationBlocked = !1), this.endPanSession());
      let { dragPropagation: n } = this.getProps();
      (!n &&
        this.openDragLock &&
        (this.openDragLock(), (this.openDragLock = null)),
        t && t.setActive(`whileDrag`, !1));
    }
    endPanSession() {
      (this.panSession && this.panSession.end(), (this.panSession = void 0));
    }
    updateAxis(e, t, n) {
      let { drag: r } = this.getProps();
      if (!n || !Bu(e, r, this.currentDirection)) return;
      let i = this.getAxisMotionValue(e),
        a = this.originPoint[e] + n[e];
      (this.constraints &&
        this.constraints[e] &&
        (a = Tu(a, this.constraints[e], this.elastic[e])),
        i.set(a));
    }
    resolveConstraints() {
      let { dragConstraints: e, dragElastic: t } = this.getProps(),
        n =
          this.visualElement.projection && !this.visualElement.projection.layout
            ? this.visualElement.projection.measure(!1)
            : this.visualElement.projection?.layout,
        r = this.constraints;
      (e && eu(e)
        ? (this.constraints ||= this.resolveRefConstraints())
        : (this.constraints = e && n ? Du(n.layoutBox, e) : !1),
        (this.elastic = Nu(t)),
        r !== this.constraints &&
          !eu(e) &&
          n &&
          this.constraints &&
          !this.hasMutatedConstraints &&
          sc((e) => {
            this.constraints !== !1 &&
              this.getAxisMotionValue(e) &&
              (this.constraints[e] = ju(n.layoutBox[e], this.constraints[e]));
          }));
    }
    resolveRefConstraints() {
      let { dragConstraints: e, onMeasureDragConstraints: t } = this.getProps();
      if (!e || !eu(e)) return !1;
      let n = e.current,
        { projection: r } = this.visualElement;
      if (!r || !r.layout) return !1;
      r.root && ((r.root.scroll = void 0), r.root.updateScroll());
      let i = Qo(n, r.root, this.visualElement.getTransformPagePoint()),
        a = ku(r.layout.layoutBox, i);
      if (t) {
        let e = t(Fo(a));
        ((this.hasMutatedConstraints = !!e), e && (a = Po(e)));
      }
      return a;
    }
    startAnimation(e) {
      let {
          drag: t,
          dragMomentum: n,
          dragElastic: r,
          dragTransition: i,
          dragSnapToOrigin: a,
          onDragTransitionEnd: o,
        } = this.getProps(),
        s = this.constraints || {},
        c = sc((o) => {
          if (!Bu(o, t, this.currentDirection)) return;
          let c = (s && s[o]) || {};
          (a === !0 || a === o) && (c = { min: 0, max: 0 });
          let l = r ? 200 : 1e6,
            u = r ? 40 : 1e7,
            d = {
              type: `inertia`,
              velocity: n ? e[o] : 0,
              bounceStiffness: l,
              bounceDamping: u,
              timeConstant: 750,
              restDelta: 1,
              restSpeed: 10,
              ...i,
              ...c,
            };
          return this.startAxisValueAnimation(o, d);
        });
      return Promise.all(c).then(o);
    }
    startAxisValueAnimation(e, t) {
      let n = this.getAxisMotionValue(e);
      return (
        Yi(this.visualElement, e),
        n.start(Fi(e, n, 0, t, this.visualElement, !1))
      );
    }
    stopAnimation() {
      sc((e) => this.getAxisMotionValue(e).stop());
    }
    getAxisMotionValue(e) {
      let t = `_drag${e.toUpperCase()}`;
      return (
        this.visualElement.getProps()[t] ||
        this.visualElement.getValue(e, this.visualElement.latestValues[e] ?? 0)
      );
    }
    snapToCursor(e) {
      sc((t) => {
        let { drag: n } = this.getProps();
        if (!Bu(t, n, this.currentDirection)) return;
        let { projection: r } = this.visualElement,
          i = this.getAxisMotionValue(t);
        if (r && r.layout) {
          let { min: n, max: a } = r.layout.layoutBox[t],
            o = i.get() || 0;
          i.set(e[t] - F(n, a, 0.5) + o);
        }
      });
    }
    scalePositionWithinConstraints() {
      if (!this.visualElement.current) return;
      let { drag: e, dragConstraints: t } = this.getProps(),
        { projection: n } = this.visualElement;
      if (!eu(t) || !n || !this.constraints) return;
      this.stopAnimation();
      let r = { x: 0, y: 0 };
      sc((e) => {
        let t = this.getAxisMotionValue(e);
        if (t && this.constraints !== !1) {
          let n = t.get();
          r[e] = Au({ min: n, max: n }, this.constraints[e]);
        }
      });
      let { transformTemplate: i } = this.visualElement.getProps();
      ((this.visualElement.current.style.transform = i ? i({}, ``) : `none`),
        n.root && n.root.updateScroll(),
        n.updateLayout(),
        (this.constraints = !1),
        this.resolveConstraints(),
        sc((t) => {
          if (!Bu(t, e, null)) return;
          let n = this.getAxisMotionValue(t),
            { min: i, max: a } = this.constraints[t];
          n.set(F(i, a, r[t]));
        }),
        this.visualElement.render());
    }
    addListeners() {
      if (!this.visualElement.current) return;
      Iu.set(this.visualElement, this);
      let e = this.visualElement.current,
        t = mu(e, `pointerdown`, (t) => {
          let { drag: n, dragListener: r = !0 } = this.getProps(),
            i = t.target,
            a = i !== e && La(i);
          n && r && !a && this.start(t);
        }),
        n,
        r = () => {
          let { dragConstraints: t } = this.getProps();
          eu(t) &&
            t.current &&
            ((this.constraints = this.resolveRefConstraints()),
            (n ||= zu(e, t.current, () =>
              this.scalePositionWithinConstraints(),
            )));
        },
        { projection: i } = this.visualElement,
        a = i.addEventListener(`measure`, r);
      (i && !i.layout && (i.root && i.root.updateScroll(), i.updateLayout()),
        M.read(r));
      let o = vc(window, `resize`, () => this.scalePositionWithinConstraints()),
        s = i.addEventListener(
          `didUpdate`,
          ({ delta: e, hasLayoutChanged: t }) => {
            this.isDragging &&
              t &&
              (sc((t) => {
                let n = this.getAxisMotionValue(t);
                n &&
                  ((this.originPoint[t] += e[t].translate),
                  n.set(n.get() + e[t].translate));
              }),
              this.visualElement.render());
          },
        );
      return () => {
        (o(), t(), a(), s && s(), n && n());
      };
    }
    getProps() {
      let e = this.visualElement.getProps(),
        {
          drag: t = !1,
          dragDirectionLock: n = !1,
          dragPropagation: r = !1,
          dragConstraints: i = !1,
          dragElastic: a = Mu,
          dragMomentum: o = !0,
        } = e;
      return {
        ...e,
        drag: t,
        dragDirectionLock: n,
        dragPropagation: r,
        dragConstraints: i,
        dragElastic: a,
        dragMomentum: o,
      };
    }
  };
function Ru(e) {
  let t = !0;
  return () => {
    t ? (t = !1) : e();
  };
}
function zu(e, t, n) {
  let r = ao(e, Ru(n)),
    i = ao(t, Ru(n));
  return () => {
    (r(), i());
  };
}
function Bu(e, t, n) {
  return (t === !0 || t === e) && (n === null || n === e);
}
function Vu(e, t = 10) {
  let n = null;
  return (Math.abs(e.y) > t ? (n = `y`) : Math.abs(e.x) > t && (n = `x`), n);
}
var Hu = class extends No {
    constructor(e) {
      (super(e),
        (this.removeGroupControls = Ke),
        (this.removeListeners = Ke),
        (this.controls = new Lu(e)));
    }
    mount() {
      let { dragControls: e } = this.node.getProps();
      (e && (this.removeGroupControls = e.subscribe(this.controls)),
        (this.removeListeners = this.controls.addListeners() || Ke));
    }
    update() {
      let { dragControls: e } = this.node.getProps(),
        { dragControls: t } = this.node.prevProps || {};
      e !== t &&
        (this.removeGroupControls(),
        e && (this.removeGroupControls = e.subscribe(this.controls)));
    }
    unmount() {
      (this.removeGroupControls(),
        this.removeListeners(),
        this.controls.isDragging || this.controls.endPanSession());
    }
  },
  Uu = (e) => (t, n) => {
    e && M.update(() => e(t, n), !1, !0);
  },
  Wu = class extends No {
    constructor() {
      (super(...arguments), (this.removePointerDownListener = Ke));
    }
    onPointerDown(e) {
      this.session = new yu(e, this.createPanHandlers(), {
        transformPagePoint: this.node.getTransformPagePoint(),
        contextWindow: hu(this.node),
      });
    }
    createPanHandlers() {
      let {
        onPanSessionStart: e,
        onPanStart: t,
        onPan: n,
        onPanEnd: r,
      } = this.node.getProps();
      return {
        onSessionStart: Uu(e),
        onStart: Uu(t),
        onMove: Uu(n),
        onEnd: (e, t) => {
          (delete this.session, r && M.postRender(() => r(e, t)));
        },
      };
    }
    mount() {
      this.removePointerDownListener = mu(
        this.node.current,
        `pointerdown`,
        (e) => this.onPointerDown(e),
      );
    }
    update() {
      this.session && this.session.updateHandlers(this.createPanHandlers());
    }
    unmount() {
      (this.removePointerDownListener(), this.session && this.session.end());
    }
  },
  Gu = !1,
  Ku = class extends T.Component {
    componentDidMount() {
      let {
          visualElement: e,
          layoutGroup: t,
          switchLayoutGroup: n,
          layoutId: r,
        } = this.props,
        { projection: i } = e;
      (i &&
        (t.group && t.group.add(i),
        n && n.register && r && n.register(i),
        Gu && i.root.didUpdate(),
        i.addEventListener(`animationComplete`, () => {
          this.safeToRemove();
        }),
        i.setOptions({
          ...i.options,
          layoutDependency: this.props.layoutDependency,
          onExitComplete: () => this.safeToRemove(),
        })),
        (wc.hasEverUpdated = !0));
    }
    getSnapshotBeforeUpdate(e) {
      let {
          layoutDependency: t,
          visualElement: n,
          drag: r,
          isPresent: i,
        } = this.props,
        { projection: a } = n;
      return (
        a &&
          ((a.isPresent = i),
          e.layoutDependency !== t &&
            a.setOptions({ ...a.options, layoutDependency: t }),
          (Gu = !0),
          r || e.layoutDependency !== t || t === void 0 || e.isPresent !== i
            ? a.willUpdate()
            : this.safeToRemove(),
          e.isPresent !== i &&
            (i
              ? a.promote()
              : a.relegate() ||
                M.postRender(() => {
                  let e = a.getStack();
                  (e && e.members.length) || this.safeToRemove();
                }))),
        null
      );
    }
    componentDidUpdate() {
      let { visualElement: e, layoutAnchor: t } = this.props,
        { projection: n } = e;
      n &&
        ((n.options.layoutAnchor = t),
        n.root.didUpdate(),
        Ta.postRender(() => {
          !n.currentAnimation && n.isLead() && this.safeToRemove();
        }));
    }
    componentWillUnmount() {
      let {
          visualElement: e,
          layoutGroup: t,
          switchLayoutGroup: n,
        } = this.props,
        { projection: r } = e;
      ((Gu = !0),
        r &&
          (r.scheduleCheckAfterUnmount(),
          t && t.group && t.group.remove(r),
          n && n.deregister && n.deregister(r)));
    }
    safeToRemove() {
      let { safeToRemove: e } = this.props;
      e && e();
    }
    render() {
      return null;
    }
  };
function qu(e) {
  let [t, n] = hl(),
    r = (0, T.useContext)(Pe);
  return (0, A.jsx)(Ku, {
    ...e,
    layoutGroup: r,
    switchLayoutGroup: (0, T.useContext)($l),
    isPresent: t,
    safeToRemove: n,
  });
}
var Ju = {
  pan: { Feature: Wu },
  drag: { Feature: Hu, ProjectionNode: ol, MeasureLayout: qu },
};
function Yu(e, t, n) {
  let { props: r } = e;
  e.animationState &&
    r.whileHover &&
    e.animationState.setActive(`whileHover`, n === `Start`);
  let i = r[`onHover` + n];
  i && M.postRender(() => i(t, fu(t)));
}
var Xu = class extends No {
    mount() {
      let { current: e } = this.node;
      e &&
        (this.unmount = ja(
          e,
          (e, t) => (Yu(this.node, t, `Start`), (e) => Yu(this.node, e, `End`)),
        ));
    }
    unmount() {}
  },
  Zu = class extends No {
    constructor() {
      (super(...arguments), (this.isActive = !1));
    }
    onFocus() {
      let e = !1;
      try {
        e = this.node.current.matches(`:focus-visible`);
      } catch {
        e = !0;
      }
      e &&
        this.node.animationState &&
        (this.node.animationState.setActive(`whileFocus`, !0),
        (this.isActive = !0));
    }
    onBlur() {
      this.isActive &&
        this.node.animationState &&
        (this.node.animationState.setActive(`whileFocus`, !1),
        (this.isActive = !1));
    }
    mount() {
      this.unmount = qe(
        vc(this.node.current, `focus`, () => this.onFocus()),
        vc(this.node.current, `blur`, () => this.onBlur()),
      );
    }
    unmount() {}
  };
function Qu(e, t, n) {
  let { props: r } = e;
  if (e.current instanceof HTMLButtonElement && e.current.disabled) return;
  e.animationState &&
    r.whileTap &&
    e.animationState.setActive(`whileTap`, n === `Start`);
  let i = r[`onTap` + (n === `End` ? `` : n)];
  i && M.postRender(() => i(t, fu(t)));
}
var $u = class extends No {
    mount() {
      let { current: e } = this.node;
      if (!e) return;
      let { globalTapTarget: t, propagate: n } = this.node.props;
      this.unmount = Wa(
        e,
        (e, t) => (
          Qu(this.node, t, `Start`),
          (e, { success: t }) => Qu(this.node, e, t ? `End` : `Cancel`)
        ),
        { useGlobalTarget: t, stopPropagation: n?.tap === !1 },
      );
    }
    unmount() {}
  },
  ed = new WeakMap(),
  G = new WeakMap(),
  K = (e) => {
    let t = ed.get(e.target);
    t && t(e);
  },
  q = (e) => {
    e.forEach(K);
  };
function J({ root: e, ...t }) {
  let n = e || document;
  G.has(n) || G.set(n, {});
  let r = G.get(n),
    i = JSON.stringify(t);
  return (
    r[i] || (r[i] = new IntersectionObserver(q, { root: e, ...t })),
    r[i]
  );
}
function Y(e, t, n) {
  let r = J(t);
  return (
    ed.set(e, n),
    r.observe(e),
    () => {
      (ed.delete(e), r.unobserve(e));
    }
  );
}
var td = { some: 0, all: 1 },
  nd = class extends No {
    constructor() {
      (super(...arguments), (this.hasEnteredView = !1), (this.isInView = !1));
    }
    startObserver() {
      this.stopObserver?.();
      let { viewport: e = {} } = this.node.getProps(),
        { root: t, margin: n, amount: r = `some`, once: i } = e,
        a = {
          root: t ? t.current : void 0,
          rootMargin: n,
          threshold: typeof r == `number` ? r : td[r],
        },
        o = (e) => {
          let { isIntersecting: t } = e;
          if (
            this.isInView === t ||
            ((this.isInView = t), i && !t && this.hasEnteredView)
          )
            return;
          (t && (this.hasEnteredView = !0),
            this.node.animationState &&
              this.node.animationState.setActive(`whileInView`, t));
          let { onViewportEnter: n, onViewportLeave: r } = this.node.getProps(),
            a = t ? n : r;
          a && a(e);
        };
      this.stopObserver = Y(this.node.current, a, o);
    }
    mount() {
      this.startObserver();
    }
    update() {
      if (typeof IntersectionObserver > `u`) return;
      let { props: e, prevProps: t } = this.node;
      [`amount`, `margin`, `root`].some(rd(e, t)) && this.startObserver();
    }
    unmount() {
      (this.stopObserver?.(), (this.hasEnteredView = !1), (this.isInView = !1));
    }
  };
function rd({ viewport: e = {} }, { viewport: t = {} } = {}) {
  return (n) => e[n] !== t[n];
}
var id = {
    inView: { Feature: nd },
    tap: { Feature: $u },
    focus: { Feature: Zu },
    hover: { Feature: Xu },
  },
  ad = { layout: { ProjectionNode: ol, MeasureLayout: qu } },
  X = su({ ...du, ...id, ...Ju, ...ad }, cu),
  od = [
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
function sd({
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
              (0, A.jsx)(j, { id: e.id, size: `lg` }),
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
                                children: (0, A.jsx)(j, {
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
                                    children: od.map((e) => {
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
function cd({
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
                (0, A.jsx)(j, { id: e.id, size: `sm` }),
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
            children: (0, A.jsx)(sd, {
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
                                  (0, A.jsx)(j, {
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
function ld({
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
                              (0, A.jsx)(j, { id: e.id, size: `sm` }),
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
                      children: (0, A.jsx)(sd, {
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
                                              (0, A.jsx)(j, {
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
                (0, A.jsx)(Ne, {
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
                                      (0, A.jsx)(j, {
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
                                          (0, A.jsx)(j, {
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
                (0, A.jsx)(Ne, { bookmakers: n }),
              ],
            }),
          o === `operational` &&
            C &&
            (0, A.jsx)(cd, {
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
                                  (0, A.jsx)(j, { id: e.id, size: `lg` }),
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
            (0, A.jsx)(ke, {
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
function ud() {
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
        ? (0, A.jsx)(De, { adminToken: u, onLogout: () => d(null) })
        : o && c
          ? (0, A.jsx)(ld, {
              token: o,
              user: c,
              bookmakers: e,
              plans: n,
              onUserUpdated: (e) => l(e),
              onLogout: () => {
                (s(null), l(null));
              },
            })
          : (0, A.jsx)(Oe, {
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
(0, Te.createRoot)(document.getElementById(`root`)).render((0, A.jsx)(ud, {}));
