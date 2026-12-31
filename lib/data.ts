// Dados capturados via spider da API pública original (GET /api/config,
// /api/signals/daily, /api/community/hourly-feed) em 2026-12-31.

export interface Bookmaker {
  id: string; name: string; shortName: string; domain: string; rtp: string;
  volatility: string; activeWindow: string; accentHex: string;
}
export interface Plan {
  id: string; name: string; audience: string; priceKz: number;
  durationDays: number | null; features: string[];
}
export interface Signal {
  id: string; bookmakerId: string; bookmakerName: string; entryCondition: string;
  protectionCashout: number; targetMultiplier: number; highTarget: number;
  confidence: number; riskProfile: string; status: string;
  actualMultiplier?: number; tacticalAnalysis: string; entryTips: string[];
  generatedBy: string; createdAt: string;
}

export const BOOKMAKERS: Bookmaker[] = [
  {
    "id": "premier-bet",
    "name": "Premier Bet Angola",
    "shortName": "Premier Bet",
    "domain": "premierbet.co.ao",
    "rtp": "97.0%",
    "volatility": "Moderada",
    "activeWindow": "Alta estabilidade 2.0x+",
    "accentHex": "#00843D"
  },
  {
    "id": "elephant-bet",
    "name": "Elephant Bet Angola",
    "shortName": "Elephant Bet",
    "domain": "elephantbet.co.ao",
    "rtp": "97.2%",
    "volatility": "Moderada",
    "activeWindow": "Ciclo de velas médias",
    "accentHex": "#FF007A"
  },
  {
    "id": "bantu-bet",
    "name": "Bantu Bet Angola",
    "shortName": "Bantu Bet",
    "domain": "bantubet.co.ao",
    "rtp": "96.8%",
    "volatility": "Alta",
    "activeWindow": "Picos rosas frequentes",
    "accentHex": "#FF5A1F"
  },
  {
    "id": "888bets",
    "name": "888bet Angola",
    "shortName": "888bet",
    "domain": "888bets.co.ao",
    "rtp": "97.1%",
    "volatility": "Baixa",
    "activeWindow": "Proteção 1.50x consistente",
    "accentHex": "#EA580C"
  },
  {
    "id": "1xbet",
    "name": "1xBet Angola",
    "shortName": "1xBet",
    "domain": "1xbet.co.ao",
    "rtp": "97.3%",
    "volatility": "Alta",
    "activeWindow": "Multiplicadores acima de 5x",
    "accentHex": "#1A56DB"
  },
  {
    "id": "betano",
    "name": "Betano Angola",
    "shortName": "Betano",
    "domain": "betano.ao",
    "rtp": "97.1%",
    "volatility": "Baixa",
    "activeWindow": "Entrada rápida 1.80x",
    "accentHex": "#E60000"
  },
  {
    "id": "kwanzabet",
    "name": "KwanzaBet Angola",
    "shortName": "KwanzaBet",
    "domain": "kwanzabet.co.ao",
    "rtp": "96.9%",
    "volatility": "Alta",
    "activeWindow": "Oscilação rápida 3.0x+",
    "accentHex": "#EAB308"
  },
  {
    "id": "22bet",
    "name": "22Bet Angola",
    "shortName": "22Bet",
    "domain": "22bet.co.ao",
    "rtp": "97.0%",
    "volatility": "Moderada",
    "activeWindow": "Sequência equilibrada",
    "accentHex": "#0F766E"
  },
  {
    "id": "betway",
    "name": "Betway Angola",
    "shortName": "Betway",
    "domain": "betway.co.ao",
    "rtp": "97.0%",
    "volatility": "Moderada",
    "activeWindow": "Fluxo regular pós-azul",
    "accentHex": "#00A826"
  },
  {
    "id": "mobibet",
    "name": "Mobibet Angola",
    "shortName": "Mobibet",
    "domain": "mobibet.co.ao",
    "rtp": "96.7%",
    "volatility": "Moderada",
    "activeWindow": "Janela de recuperação ativa",
    "accentHex": "#0284C7"
  }
];

export const PLANS: Plan[] = [
  {
    "id": "monthly",
    "name": "1 Mês",
    "audience": "Acesso completo por 30 dias",
    "priceKz": 4500,
    "durationDays": 30,
    "features": [
      "Bot conectado por 30 dias contínuos",
      "Análise IA sincronizada para todas as casas de Angola",
      "Alertas automáticos de janela de entrada"
    ]
  },
  {
    "id": "quarterly",
    "name": "3 Meses",
    "audience": "Mais escolhido pelos membros",
    "priceKz": 7500,
    "durationDays": 90,
    "features": [
      "Bot conectado por 90 dias sem interrupções",
      "Dicas de entrada com IA avançada e proteção dupla",
      "Economia imediata face ao plano mensal"
    ]
  },
  {
    "id": "lifetime",
    "name": "Vitalício",
    "audience": "Acesso permanente sem renovações",
    "priceKz": 18000,
    "durationDays": null,
    "features": [
      "Acesso vitalício permanente ao Bot Operacional",
      "Todas as atualizações futuras incluídas",
      "Algoritmo de deteção de velas rosas e gestão em Kz"
    ]
  }
];

export const SEED_SIGNALS: Signal[] = [
  {
    "id": "sig_c89f2e8a-9",
    "bookmakerId": "kwanzabet",
    "bookmakerName": "KwanzaBet Angola",
    "entryCondition": "Entrar na próxima rodada após a ocorrência de 2 velas azuis consecutivas abaixo de 1.50x",
    "protectionCashout": 1.55,
    "targetMultiplier": 2.85,
    "highTarget": 6.5,
    "confidence": 78,
    "riskProfile": "agressivo",
    "status": "active",
    "tacticalAnalysis": "Nas últimas 14 rodadas da KwanzaBet Angola (RTP 96.9% e volatilidade alta), registaram-se 8 velas azuis abaixo de 2.00x (57.1%), 5 velas roxas entre 2.00x e 9.99x (35.7%) e 1 vela rosa de 11.40x (7.1%). A sequência recente mostra forte alternância entre quedas rápidas (1.14x, 1.34x, 1.18x, 1.41x, 1.12x) e picos roxos consistentes (2.50x, 2.85x, 4.92x). Para um perfil agressivo, o cenário favorece explorar recuperações para a zona roxa após pequenas sequências de baixa, lembrando que cada rodada é independente e exige cobertura rigorosa contra crashes prematuros.",
    "entryTips": [
      "Gestão de banca em Kwanzas: arrisca no máximo 2% a 4% dos teus 25.000 Kz por entrada (500 Kz a 1.000 Kz no total da rodada) para resistir a séries negativas da alta volatilidade.",
      "Estratégia de dupla aposta: divide a entrada com 70% do valor focado no cashout de proteção em 1.55x para cobrir o custo da jogada e 30% direcionado ao alvo de 2.85x ou 6.50x.",
      "Disciplina operacional: define um stop-loss diário máximo de 5.000 Kz (20% da banca) e um stop-win realista, encerrando a sessão ao atingir qualquer um dos limites sem tentar recuperar perdas por impulso."
    ],
    "generatedBy": "ai",
    "createdAt": "2026-12-12T16:24:51.871Z"
  },
  {
    "id": "sig-init-1",
    "bookmakerId": "premier-bet",
    "bookmakerName": "Premier Bet Angola",
    "entryCondition": "Entrar após 2 velas azuis consecutivas (< 1.50x)",
    "protectionCashout": 1.5,
    "targetMultiplier": 2.35,
    "highTarget": 6.4,
    "confidence": 89,
    "riskProfile": "moderado",
    "status": "win",
    "actualMultiplier": 3.12,
    "tacticalAnalysis": "Padrão de compensação detetado após sequência curta de baixa liquidez na Premier Bet.",
    "entryTips": [
      "Divida a aposta: 70% com auto-cashout em 1.50x para proteger a banca.",
      "Deixe 30% correr até 2.35x e nunca entre se a vela anterior passar de 10x."
    ],
    "generatedBy": "ai",
    "createdAt": "2026-12-12T15:54:14.556Z"
  },
  {
    "id": "sig-init-2",
    "bookmakerId": "elephant-bet",
    "bookmakerName": "Elephant Bet Angola",
    "entryCondition": "Entrada direta na abertura do ciclo par",
    "protectionCashout": 1.45,
    "targetMultiplier": 2.1,
    "highTarget": 4.9,
    "confidence": 86,
    "riskProfile": "conservador",
    "status": "win",
    "actualMultiplier": 2.48,
    "tacticalAnalysis": "Estabilidade média acima de 2.0x confirmada nas últimas 12 rodadas na Elephant Bet.",
    "entryTips": [
      "Use no máximo 2% da sua banca nesta entrada.",
      "Ative o saque automático em 1.45x para garantir lucro constante."
    ],
    "generatedBy": "ai",
    "createdAt": "2026-12-12T15:40:14.556Z"
  },
  {
    "id": "sig-init-3",
    "bookmakerId": "bantu-bet",
    "bookmakerName": "Bantu Bet Angola",
    "entryCondition": "Aguardar vela abaixo de 1.25x e entrar na rodada seguinte",
    "protectionCashout": 1.6,
    "targetMultiplier": 3.2,
    "highTarget": 11.5,
    "confidence": 82,
    "riskProfile": "agressivo",
    "status": "win",
    "actualMultiplier": 8.74,
    "tacticalAnalysis": "Janela de alta volatilidade na Bantu Bet com forte probabilidade de vela rosa.",
    "entryTips": [
      "Aguarde confirmação da vela azul antes de clicar em apostar.",
      "Mantenha disciplina de Stop-Win diário ao atingir +25% da banca."
    ],
    "generatedBy": "ai",
    "createdAt": "2026-12-12T15:21:14.556Z"
  },
  {
    "id": "sig-init-4",
    "bookmakerId": "888bets",
    "bookmakerName": "888bets Angola",
    "entryCondition": "Entrar após vela média entre 2.0x e 2.5x",
    "protectionCashout": 1.4,
    "targetMultiplier": 1.95,
    "highTarget": 3.8,
    "confidence": 84,
    "riskProfile": "conservador",
    "status": "loss",
    "actualMultiplier": 1.19,
    "tacticalAnalysis": "Correção inesperada do algoritmo após sequência de 4 velas roxas seguidas.",
    "entryTips": [
      "Respeite o Stop-Loss: pule 2 rodadas após um red antes de recalcular.",
      "Nunca dobre a aposta (Martingale agressivo) após vela < 1.20x."
    ],
    "generatedBy": "ai",
    "createdAt": "2026-12-12T15:03:14.556Z"
  },
  {
    "id": "sig-init-5",
    "bookmakerId": "betano",
    "bookmakerName": "Betano Angola",
    "entryCondition": "Entrada imediata após 1 vela de correção (< 1.40x)",
    "protectionCashout": 1.55,
    "targetMultiplier": 2.4,
    "highTarget": 5.5,
    "confidence": 88,
    "riskProfile": "moderado",
    "status": "win",
    "actualMultiplier": 4.15,
    "tacticalAnalysis": "Fluxo ascendente constante no servidor da Betano Angola com baixa taxa de crash instantâneo.",
    "entryTips": [
      "Proteja 60% do valor em 1.55x e busque 2.40x com o restante."
    ],
    "generatedBy": "ai",
    "createdAt": "2026-12-12T14:46:14.556Z"
  },
  {
    "id": "sig-init-6",
    "bookmakerId": "1xbet",
    "bookmakerName": "1xBet Angola",
    "entryCondition": "Entrar na 2ª rodada após pico > 10x",
    "protectionCashout": 1.5,
    "targetMultiplier": 2.6,
    "highTarget": 9.2,
    "confidence": 85,
    "riskProfile": "moderado",
    "status": "win",
    "actualMultiplier": 5.63,
    "tacticalAnalysis": "Liquidez elevada permite recuperação rápida na segunda rodada pós-rosa.",
    "entryTips": [
      "Evite a primeira rodada logo após um 10x+; entre apenas na segunda."
    ],
    "generatedBy": "ai",
    "createdAt": "2026-12-12T14:23:14.556Z"
  }
];

export const FEED_NAME_CITY_POOL: { name: string; city: string }[] = [
  {
    "name": "Bráulio Tchivangulula",
    "city": "Lobito"
  },
  {
    "name": "Délcio Cassoma",
    "city": "Uíge"
  },
  {
    "name": "Júlio Ngola",
    "city": "Luanda"
  },
  {
    "name": "Esperança Lourenço",
    "city": "Talatona"
  },
  {
    "name": "Fábio Zangui",
    "city": "Soyo"
  },
  {
    "name": "Kelson Adriano",
    "city": "Malanje"
  },
  {
    "name": "Helena Domingos",
    "city": "Benguela"
  },
  {
    "name": "Tânia Viegas",
    "city": "Namibe"
  },
  {
    "name": "Adilson Gaspar",
    "city": "Huambo"
  },
  {
    "name": "Mateus Quissanga",
    "city": "Luanda"
  },
  {
    "name": "Mauro Nlandu",
    "city": "Kuito"
  },
  {
    "name": "Wilson Pedro",
    "city": "Benguela"
  },
  {
    "name": "Cláudio Mukendi",
    "city": "Lubango"
  },
  {
    "name": "Ivone Mbala",
    "city": "Cabinda"
  },
  {
    "name": "Dorivaldo Bento",
    "city": "Lubango"
  },
  {
    "name": "Edson Cafala",
    "city": "Huambo"
  }
];
