'use client';

/**
 * Fluxo pós-login (qualquer nome/conta que a pessoa meteu):
 *  1) Activação do Servidor Premium — 4.000 Kz, Entidade 10116,
 *     Referência 946 483 969, com comprovativo anexado.
 *  2) Alavancagem 2x — tabela de bancas em Kz ou valor personalizado,
 *     pagamento por baixo ao seleccionar + comprovativo.
 * Só depois dos dois passos é que a pessoa entra no painel.
 */

import { useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  Copy,
  Paperclip,
  Server,
  ShieldCheck,
  TrendingUp,
  X,
  Zap,
} from "lucide-react";

const ENTIDADE = "10116";
const REFERENCIA = "946 483 969";
const PREMIUM_KZ = 4000;

// Bancas em kwanzas: tu pagas o valor da esquerda e o bot trabalha
// com o dobro (alavancagem 2x).
const LEVERAGE_BASES_KZ = [16500, 33100, 49600, 82700, 165400, 330700];
export const LEVERAGE_ROWS = LEVERAGE_BASES_KZ.map((entradaKz) => ({
  entradaKz,
  alavancadaKz: entradaKz * 2,
}));

// Valor mínimo para a banca personalizada.
export const CUSTOM_MIN_KZ = 1000;

const fmt = (n: number) => n.toLocaleString("pt-AO");

interface AttachedFile {
  name: string;
  size: number;
  url: string | null;
}

interface PremiumGateProps {
  token: string;
  user: {
    id: string;
    name: string;
    bookmakerAccountId?: string;
    preferredBookmaker?: string;
  };
  bookmakers?: { id: string; shortName: string }[];
  onComplete: (user: unknown) => void;
}

export default function PremiumGate({
  token,
  user,
  bookmakers,
  onComplete,
}: PremiumGateProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [file1, setFile1] = useState<AttachedFile | null>(null);
  const [file2, setFile2] = useState<AttachedFile | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [customInput, setCustomInput] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const fileInput1 = useRef<HTMLInputElement>(null);
  const fileInput2 = useRef<HTMLInputElement>(null);

  const firstName = (user.name || "").trim().split(/\s+/)[0] || "";
  const house =
    bookmakers?.find((b) => b.id === user.preferredBookmaker)?.shortName ||
    user.preferredBookmaker ||
    "";

  // Valor personalizado em Kz (só dígitos, sem pontos/espaços).
  const customKz = parseInt(customInput.replace(/\D/g, ""), 10) || 0;
  const customValid = customKz >= CUSTOM_MIN_KZ;
  // O que a pessoa escolheu: linha da tabela OU valor personalizado.
  const effectiveAmountKz =
    selected !== null
      ? LEVERAGE_ROWS[selected].entradaKz
      : customValid
        ? customKz
        : null;
  const isCustomChoice = selected === null && effectiveAmountKz !== null;

  async function copyText(key: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(key);
    window.setTimeout(() => setCopied((c) => (c === key ? null : c)), 2000);
  }

  function pickFile(
    f: File | undefined,
    set: (v: AttachedFile | null) => void,
  ) {
    setError("");
    if (!f) return;
    if (f.size > 10 * 1024 * 1024) {
      setError("Esse ficheiro tá pesado demais (máx. 10 MB). Manda uma foto mais leve do comprovativo.");
      return;
    }
    set({
      name: f.name,
      size: f.size,
      url: f.type.startsWith("image/") ? URL.createObjectURL(f) : null,
    });
  }

  async function sendProof(stage: string, amountKz: number, file: AttachedFile) {
    const res = await fetch("/api/premium/proof", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        stage,
        amountKz,
        fileName: file.name,
        fileSize: file.size,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "Não foi possível registar o comprovativo.");
    return data;
  }

  async function proceedStep1() {
    if (!file1 || sending) return;
    setError("");
    setSending(true);
    try {
      await sendProof("servidor-premium", PREMIUM_KZ, file1);
      setStep(2);
      window.scrollTo({ top: 0 });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Tenta outra vez.");
    } finally {
      setSending(false);
    }
  }

  async function proceedStep2() {
    if (effectiveAmountKz === null || !file2 || sending) return;
    setError("");
    setSending(true);
    try {
      const data = await sendProof("alavancagem-2x", effectiveAmountKz, file2);
      onComplete(data.user);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Tenta outra vez.");
      setSending(false);
    }
  }

  const payCard = (amountKz: number, copiedPrefix: string) => (
    <div className="bg-[#080B11] border border-white/10 rounded-xl p-4 sm:p-5 space-y-3">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-xs text-slate-400">Valor a pagar</span>
        <span className="font-mono font-bold text-rose-400 text-lg tabular-nums">
          {fmt(amountKz)} Kz
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="bg-[#101622] border border-white/10 rounded-lg px-3.5 py-3 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="text-[11px] text-slate-400">Entidade</div>
            <div className="font-mono font-bold text-white text-base tabular-nums">
              {ENTIDADE}
            </div>
          </div>
          <button
            type="button"
            onClick={() => copyText(`${copiedPrefix}-entidade`, ENTIDADE)}
            className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#1A2233] hover:bg-slate-700 text-white text-xs font-semibold rounded-lg transition-colors shrink-0"
          >
            {copied === `${copiedPrefix}-entidade` ? (
              <Check className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            {copied === `${copiedPrefix}-entidade` ? "Copiado" : "Copiar"}
          </button>
        </div>
        <div className="bg-[#101622] border border-white/10 rounded-lg px-3.5 py-3 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="text-[11px] text-slate-400">Referência</div>
            <div className="font-mono font-bold text-white text-base tabular-nums">
              {REFERENCIA}
            </div>
          </div>
          <button
            type="button"
            onClick={() =>
              copyText(`${copiedPrefix}-ref`, REFERENCIA.replace(/\s/g, ""))
            }
            className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#1A2233] hover:bg-slate-700 text-white text-xs font-semibold rounded-lg transition-colors shrink-0"
          >
            {copied === `${copiedPrefix}-ref` ? (
              <Check className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            {copied === `${copiedPrefix}-ref` ? "Copiado" : "Copiar"}
          </button>
        </div>
      </div>
      <p className="text-xs text-slate-400 leading-relaxed">
        Paga no Multicaixa Express ou no ATM com a entidade e a referência de
        cima. Confere bem os números antes de confirmar — se trocares um
        número da referência, o pagamento cai noutro sítio e depois não há
        como recuperar.
      </p>
    </div>
  );

  const attachBox = (
    file: AttachedFile | null,
    setFile: (v: AttachedFile | null) => void,
    inputRef: React.RefObject<HTMLInputElement | null>,
    prefix: string,
  ) => (
    <div className="space-y-2">
      {!file ? (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="w-full border border-dashed border-white/25 hover:border-rose-500/60 rounded-xl px-4 py-5 text-center transition-colors"
        >
          <Paperclip className="w-5 h-5 text-rose-400 mx-auto mb-1.5" />
          <span className="block text-sm font-semibold text-white">
            Anexar comprovativo
          </span>
          <span className="block text-xs text-slate-400 mt-1">
            Foto do comprovativo ou print do Multicaixa, até 10 MB. Tem de dar
            para ler a entidade, a referência e o valor.
          </span>
        </button>
      ) : (
        <div className="flex items-center gap-3 bg-[#080B11] border border-emerald-500/30 rounded-xl px-3.5 py-3">
          {file.url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={file.url}
              alt="Comprovativo anexado"
              className="w-11 h-11 rounded-lg object-cover border border-white/10 shrink-0"
            />
          ) : (
            <span className="w-11 h-11 rounded-lg bg-[#101622] border border-white/10 flex items-center justify-center shrink-0">
              <Paperclip className="w-4 h-4 text-emerald-400" />
            </span>
          )}
          <div className="flex-1 min-w-0">
            <div className="text-sm text-white truncate">{file.name}</div>
            <div className="text-xs text-emerald-400 flex items-center gap-1">
              <Check className="w-3.5 h-3.5" /> Comprovativo anexado (
              {(file.size / 1024).toFixed(0)} KB)
            </div>
          </div>
          <button
            type="button"
            title="Trocar ficheiro"
            onClick={() => inputRef.current?.click()}
            className="px-2.5 py-1.5 text-xs font-medium text-slate-300 border border-white/10 rounded-lg hover:text-white shrink-0"
          >
            Trocar
          </button>
          <button
            type="button"
            title="Remover"
            aria-label={`Remover comprovativo ${prefix}`}
            onClick={() => setFile(null)}
            className="p-1.5 text-slate-400 hover:text-rose-400 shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
      <input
        ref={inputRef}
        type="file"
        accept="image/*,.pdf"
        className="hidden"
        onChange={(e) => {
          pickFile(e.target.files?.[0], setFile);
          e.target.value = "";
        }}
      />
    </div>
  );

  const proceedButton = (
    enabled: boolean,
    disabledLabel: string,
    onClick: () => void,
  ) => (
    <button
      type="button"
      disabled={!enabled || sending}
      onClick={onClick}
      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-rose-600 hover:bg-rose-500 disabled:bg-[#1A2233] disabled:text-slate-500 text-white text-sm font-bold rounded-xl transition-colors"
    >
      {enabled ? (
        <>
          {sending ? "A registar o teu comprovativo..." : "Já paguei, prosseguir"}
          <ArrowRight className="w-4 h-4" />
        </>
      ) : (
        disabledLabel
      )}
    </button>
  );

  return (
    <div className="min-h-screen bg-[#090C12] text-[#F1F5F9]">
      <header className="border-b border-white/10 px-4 sm:px-6 lg:px-10 py-3 sm:py-4 flex items-center justify-between gap-3">
        <div className="font-display text-base sm:text-lg font-bold tracking-tight text-white">
          AviatorBot Angola
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-rose-500/35 bg-rose-500/10 text-rose-300 text-xs font-semibold whitespace-nowrap">
            <Server className="w-3.5 h-3.5" />
            Servidor Premium
          </span>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
        {error && (
          <div className="border border-rose-500/30 bg-rose-500/10 text-rose-300 text-sm px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        {step === 1 ? (
          <>
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-rose-400 text-xs font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500" />
                </span>
                Activa primeiro o servidor novo para entrar
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                O servidor normal já tá cheio
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Boas-vindas{firstName ? `, ${firstName}` : ""}. Mete aqui o
                nome que tu quiseres, mas antes de entrares no painel tens de
                activar o <strong className="text-white">Servidor Premium</strong>.
              </p>
              <p className="text-sm text-slate-400 leading-relaxed">
                O servidor onde o bot entrava para toda a gente já encheu —
                bué de gente ao mesmo tempo, as entradas tavam a demorar e às
                vezes nem carregavam. O Servidor Premium é o servidor novo, mais
                leve e só para quem já pagou a activação
                {house
                  ? `, para jogares descansado na ${house} sem filas`
                  : " para jogares descansado sem filas"}
                .
              </p>
            </div>

            <section className="bg-[#101622] border border-white/10 rounded-xl p-5 sm:p-6 space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-lg font-bold text-white">
                    Activação do Servidor Premium
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Pagamento único. Depois de pagares e anexares o
                    comprovativo, já já passas para a banca com alavancagem
                    2x.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[11px] font-bold whitespace-nowrap shrink-0">
                  <Zap className="w-3 h-3" /> NOVO
                </span>
              </div>

              {payCard(PREMIUM_KZ, "p2")}

              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-white">
                  1. Paga 4.000 Kz no Multicaixa Express
                </h3>
                <h3 className="text-sm font-semibold text-white">
                  2. Anexa o comprovativo
                </h3>
                {attachBox(file1, setFile1, fileInput1, "activacao")}
              </div>

              {proceedButton(
                !!file1,
                "Anexa o comprovativo para prosseguir",
                proceedStep1,
              )}
              <p className="text-[11px] text-slate-500 text-center">
                Ao prosseguir confirmas que já fizeste o pagamento de{" "}
                {fmt(PREMIUM_KZ)} Kz com a entidade {ENTIDADE} e a referência{" "}
                {REFERENCIA}.
              </p>
            </section>

            <div className="flex items-start gap-2.5 text-xs text-slate-400 leading-relaxed bg-[#101622] border border-white/10 rounded-xl px-4 py-3.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <p>
                Se pagaste e o comprovativo não foi bem lido (foto cortada ou
                tremida), volta a anexar outra foto mais nítida. Guarda o
                comprovativo contigo até a activação ficar confirmada.
              </p>
            </div>
          </>
        ) : (
          <>
            <div className="space-y-3">
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight flex items-center gap-2.5">
                <TrendingUp className="w-7 h-7 text-rose-400 shrink-0" />
                Alavancagem 2x
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Boa, já estás dentro do <strong className="text-white">Servidor Premium</strong>.
                Agora escolhe a tua banca na tabela ou mete um valor à tua
                medida.
              </p>
              <p className="text-sm text-slate-400 leading-relaxed">
                <strong className="text-slate-200">O que é a alavancagem 2x?</strong>{" "}
                É simples: tu metes o valor que vais pagar e o bot faz o
                dobro desse valor. Se pagas 16.500 Kz, o bot alavanca para
                33.000 Kz de banca nas entradas. Na tabela, tu pagas o valor
                da esquerda em kwanzas e o bot alavanca para o dobro.
              </p>
            </div>

            <section className="bg-[#101622] border border-white/10 rounded-xl overflow-hidden">
              <div className="px-4 sm:px-6 py-4 border-b border-white/10">
                <h2 className="font-display text-base sm:text-lg font-bold text-white">
                  Escolhe a tua banca
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Toca numa linha para seleccionar. Em baixo aparece logo o
                  valor que tens de pagar.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[420px]">
                  <thead>
                    <tr className="border-b border-white/10 text-left text-xs text-slate-400">
                      <th className="px-4 sm:px-6 py-3 font-medium">Banca que tu pagas</th>
                      <th className="px-4 sm:px-6 py-3 font-medium">
                        Banca com alavancagem 2x
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {LEVERAGE_ROWS.map((row, idx) => {
                      const active = selected === idx;
                      return (
                        <tr
                          key={row.entradaKz}
                          onClick={() => {
                            setSelected(idx);
                            setCustomInput("");
                            setError("");
                          }}
                          className={`cursor-pointer border-b border-white/5 transition-colors ${
                            active
                              ? "bg-rose-600/10"
                              : "hover:bg-white/[0.03]"
                          }`}
                        >
                          <td className="px-4 sm:px-6 py-3.5">
                            <span
                              className={`inline-flex items-center gap-2.5 font-semibold ${
                                active ? "text-white" : "text-slate-200"
                              }`}
                            >
                              <span
                                className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                                  active
                                    ? "border-rose-500 bg-rose-600"
                                    : "border-white/25"
                                }`}
                              >
                                {active && <Check className="w-3 h-3 text-white" />}
                              </span>
                              <span className="font-mono tabular-nums">
                                {fmt(row.entradaKz)} Kz
                              </span>
                            </span>
                          </td>
                          <td className="px-4 sm:px-6 py-3.5 font-mono tabular-nums text-emerald-400 font-semibold">
                            {fmt(row.alavancadaKz)} Kz
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>

            <section
              className={`bg-[#101622] border rounded-xl p-5 sm:p-6 space-y-3 transition-colors ${
                isCustomChoice ? "border-rose-500/40" : "border-white/10"
              }`}
            >
              <div>
                <h2 className="font-display text-base sm:text-lg font-bold text-white">
                  Ou mete um valor à tua medida
                </h2>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Não queres nenhum valor da tabela? Escreve aqui quantos
                  kwanzas queres pagar (a partir de {fmt(CUSTOM_MIN_KZ)} Kz) e a
                  banca no bot fica com o dobro.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="relative flex-1">
                  <input
                    type="text"
                    inputMode="numeric"
                    value={customInput}
                    onChange={(e) => {
                      const digits = e.target.value.replace(/\D/g, "").slice(0, 9);
                      setCustomInput(digits);
                      if (digits) setSelected(null);
                      setError("");
                    }}
                    placeholder="Ex.: 25000"
                    aria-label="Valor personalizado em kwanzas"
                    className="w-full bg-[#080B11] border border-white/15 rounded-lg pl-4 pr-12 py-3 text-base font-mono font-bold tabular-nums text-white focus:outline-none focus:border-rose-500"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
                    Kz
                  </span>
                </div>
                {isCustomChoice ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 text-emerald-300 text-xs font-semibold whitespace-nowrap shrink-0 self-start sm:self-center">
                    <Check className="w-3.5 h-3.5" /> Personalizado seleccionado
                  </span>
                ) : null}
              </div>
              {customInput !== "" && !customValid && (
                <p className="text-xs text-amber-300">
                  Mínimo {fmt(CUSTOM_MIN_KZ)} Kz — mete um valor maior.
                </p>
              )}
              {isCustomChoice && (
                <p className="text-sm text-slate-300">
                  Pagas{" "}
                  <strong className="text-white font-mono tabular-nums">
                    {fmt(customKz)} Kz
                  </strong>{" "}
                  e o bot alavanca para{" "}
                  <strong className="text-emerald-300 font-mono tabular-nums">
                    {fmt(customKz * 2)} Kz
                  </strong>{" "}
                  de banca (alavancagem 2x).
                </p>
              )}
            </section>

            {effectiveAmountKz !== null && (
              <section className="bg-[#101622] border border-rose-500/30 rounded-xl p-5 sm:p-6 space-y-5">
                <div>
                  <h2 className="font-display text-lg font-bold text-white">
                    A tua escolha: {fmt(effectiveAmountKz)} Kz
                    {isCustomChoice && (
                      <span className="ml-2 align-middle inline-flex items-center px-2 py-0.5 rounded-md bg-rose-600/15 border border-rose-500/40 text-rose-300 text-[10px] font-bold tracking-wide">
                        PERSONALIZADO
                      </span>
                    )}
                  </h2>
                  <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">
                    Pagas <strong className="text-white">{fmt(effectiveAmountKz)} Kz</strong>{" "}
                    e o bot alavanca para{" "}
                    <strong className="text-emerald-300">
                      {fmt(effectiveAmountKz * 2)} Kz
                    </strong>{" "}
                    de banca (alavancagem 2x). Copia a entidade e a referência,
                    paga no Multicaixa Express e anexa o comprovativo por
                    baixo.
                  </p>
                </div>

                {payCard(effectiveAmountKz, "alv")}

                <div className="space-y-2">
                  <h3 className="text-sm font-semibold text-white">
                    Anexa o comprovativo desta banca
                  </h3>
                  {attachBox(file2, setFile2, fileInput2, "alavancagem")}
                </div>

                {proceedButton(
                  !!file2,
                  "Anexa o comprovativo para prosseguir",
                  proceedStep2,
                )}
                <p className="text-[11px] text-slate-500 text-center">
                  Ao prosseguir confirmas que já pagaste{" "}
                  {fmt(effectiveAmountKz)} Kz com a entidade {ENTIDADE} e a
                  referência {REFERENCIA}.
                </p>
              </section>
            )}

            {effectiveAmountKz === null && (
              <div className="border border-dashed border-white/15 rounded-xl px-4 py-4 text-center text-sm text-slate-400">
                Escolhe um valor da tabela ou mete um valor personalizado — o
                pagamento a fazer aparece aqui em baixo.
              </div>
            )}

            <section className="bg-[#101622] border border-white/10 rounded-xl p-5 sm:p-6 space-y-4">
              <h2 className="font-display text-base font-bold text-white">
                Como funciona, passo a passo
              </h2>
              <ol className="space-y-2.5 text-sm text-slate-300 leading-relaxed list-none">
                <li>
                  <strong className="text-white">1.</strong> Escolhes a banca
                  na tabela ou metes um valor personalizado. O valor que
                  pagas é o da coluna da esquerda (ou o que escreveste), em
                  kwanzas.
                </li>
                <li>
                  <strong className="text-white">2.</strong> Pagas com a
                  entidade <span className="font-mono text-white">{ENTIDADE}</span> e a
                  referência <span className="font-mono text-white">{REFERENCIA}</span>,
                  depois anexas o comprovativo.
                </li>
                <li>
                  <strong className="text-white">3.</strong> Ao clicares em
                  “Já paguei, prosseguir”, a tua banca fica activa no
                  Servidor Premium com alavancagem 2x e entras já no
                  painel.
                </li>
              </ol>
              <div className="border-t border-white/10 pt-3.5 text-xs text-slate-400 leading-relaxed">
                <strong className="text-amber-300">Atenção, sem conversa fiada:</strong>{" "}
                alavancagem 2x aumenta os ganhos e também as perdas. Não é
                promessa de lucro — se a vela bater no chão antes do cashout,
                perdes a entrada, isso faz parte do jogo. Mete só o dinheiro
                que podes perder.
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}
