"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { X, Copy, Check, Loader2, QrCode, ShieldCheck, Clock, Terminal, RefreshCw } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { TRACKED_CURL_CMD } from "@/lib/install-command";

const CURL_CMD = TRACKED_CURL_CMD;

const UI = {
  pt: {
    title: "Instalação via curl",
    subtitle: "Pague R$3,00 via PIX para liberar o comando de instalação.",
    amount: "R$ 3,00",
    badge: "Pagamento único · Sem assinatura",
    pixTitle: "Escaneie o QR Code ou copie o código PIX",
    pixCopy: "Copiar código PIX",
    pixCopied: "Copiado!",
    waiting: "Aguardando pagamento…",
    waitingHint: "O status atualiza automaticamente a cada 2 segundos",
    success: "Pagamento confirmado!",
    successHint: "Seu comando de instalação está desbloqueado.",
    cmdLabel: "Comando de instalação",
    cmdCopy: "Copiar",
    cmdCopied: "Copiado!",
    expired: "QR Code expirado.",
    expiredHint: "Gere um novo para continuar.",
    regenerate: "Gerar novo PIX",
    generating: "Gerando pagamento…",
    error: "Erro ao criar pagamento.",
    errorHint: "Verifique sua conexão e tente novamente.",
    retry: "Tentar novamente",
    close: "Fechar",
    whyPay: "Por que pagar?",
    whyPayDesc: "O CoreCode é open-source e gratuito via npm. O download via curl tem um custo único de R$3 para apoiar o projeto.",
    secure: "Pagamento seguro via PIX",
    expires: "Expira em",
    features: [
      "Download instantâneo após confirmação",
      "Pagamento seguro via PIX (AbacatePay)",
      "Sem dados de cartão necessários",
      "Confirmação em até 30 segundos",
    ],
  },
  en: {
    title: "Install via curl",
    subtitle: "Pay R$3.00 via PIX to unlock the install command.",
    amount: "R$ 3.00",
    badge: "One-time payment · No subscription",
    pixTitle: "Scan the QR Code or copy the PIX code",
    pixCopy: "Copy PIX code",
    pixCopied: "Copied!",
    waiting: "Waiting for payment…",
    waitingHint: "Status updates automatically every 2 seconds",
    success: "Payment confirmed!",
    successHint: "Your install command is now unlocked.",
    cmdLabel: "Install command",
    cmdCopy: "Copy",
    cmdCopied: "Copied!",
    expired: "QR Code expired.",
    expiredHint: "Generate a new one to continue.",
    regenerate: "Generate new PIX",
    generating: "Generating payment…",
    error: "Error creating payment.",
    errorHint: "Check your connection and try again.",
    retry: "Try again",
    close: "Close",
    whyPay: "Why pay?",
    whyPayDesc: "CoreCode is open-source and free via npm. The curl download has a one-time R$3 fee to support the project.",
    secure: "Secure payment via PIX",
    expires: "Expires in",
    features: [
      "Instant download after confirmation",
      "Secure payment via PIX (AbacatePay)",
      "No card data required",
      "Confirmation in up to 30 seconds",
    ],
  },
};

type PaymentStatus = "idle" | "loading" | "pending" | "paid" | "expired" | "error";

interface PixData {
  id: string;
  brCode: string;
  qrCodeBase64?: string;
  expiresAt?: string;
}

function useCountdown(targetDate: string | undefined) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (!targetDate) return;
    const update = () => {
      const diff = Math.max(0, Math.floor((new Date(targetDate).getTime() - Date.now()) / 1000));
      setSeconds(diff);
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  const m = Math.floor(seconds / 60).toString().padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return { display: `${m}:${s}`, seconds };
}

function QRDisplay({ brCode, base64 }: { brCode: string; base64?: string }) {
  // AbacatePay may return base64 with or without the data: prefix
  const qrUrl = base64
    ? base64.startsWith("data:") ? base64 : `data:image/png;base64,${base64}`
    : `/api/payment/qrcode?data=${encodeURIComponent(brCode)}`;

  return (
    <div className="flex justify-center">
      <div className="rounded-xl border border-[#1e1e2e] bg-white p-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={qrUrl}
          alt="PIX QR Code"
          width={200}
          height={200}
          className="block rounded"
        />
      </div>
    </div>
  );
}

function CopyCode({ text, label, copied: copiedLabel, copiedState: extCopied, onCopy }: {
  text: string;
  label: string;
  copied: string;
  copiedState: boolean;
  onCopy: () => void;
}) {
  return (
    <button
      onClick={onCopy}
      className={`flex items-center gap-2 w-full px-4 py-2.5 rounded-lg border text-xs font-mono transition-all ${
        extCopied
          ? "border-[#22c55e44] bg-[#22c55e0a] text-[#22c55e]"
          : "border-[#1e1e2e] bg-[#0d0d14] text-[#888] hover:border-[#E8955A44] hover:text-[#E8955A]"
      }`}
    >
      <span className="flex-1 truncate text-left">{text}</span>
      {extCopied ? <Check className="w-3.5 h-3.5 flex-shrink-0" /> : <Copy className="w-3.5 h-3.5 flex-shrink-0" />}
      <span className="flex-shrink-0">{extCopied ? copiedLabel : label}</span>
    </button>
  );
}

interface Props {
  open: boolean;
  onClose: () => void;
}

export function PaymentModal({ open, onClose }: Props) {
  const { lang } = useLanguage();
  const ui = UI[lang];

  const [status, setStatus] = useState<PaymentStatus>("idle");
  const [pix, setPix] = useState<PixData | null>(null);
  const [pixCopied, setPixCopied] = useState(false);
  const [cmdCopied, setCmdCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const pollRef = useRef<NodeJS.Timeout | null>(null);
  const { display: countdown, seconds: countdownSec } = useCountdown(pix?.expiresAt);

  const stopPolling = useCallback(() => {
    if (pollRef.current) {
      clearInterval(pollRef.current);
      pollRef.current = null;
    }
  }, []);

  const createPayment = useCallback(async () => {
    setStatus("loading");
    setPix(null);
    setErrorMsg("");
    setPixCopied(false);

    try {
      const res = await fetch("/api/payment/create", { method: "POST" });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error ?? ui.error);
        return;
      }

      // Response is already normalized by /api/payment/create
      setPix({
        id: data.id,
        brCode: data.brCode ?? "",
        qrCodeBase64: data.qrCodeBase64 ?? undefined,
        expiresAt: data.expiresAt ?? undefined,
      });
      setStatus("pending");
    } catch {
      setStatus("error");
      setErrorMsg(ui.error);
    }
  }, [ui.error]);

  // Start polling when pending
  useEffect(() => {
    if (status !== "pending" || !pix) return;

    pollRef.current = setInterval(async () => {
      try {
        const res = await fetch(`/api/payment/check?id=${pix.id}`);
        const data = await res.json();
        // Handle both nested and flat responses from check endpoint
        const payload = data?.data ?? data;
        const s: string = (payload?.status ?? payload?.data?.status ?? "").toUpperCase();

        if (s === "PAID" || s === "APPROVED" || s === "COMPLETED") {
          stopPolling();
          setStatus("paid");
        } else if (s === "EXPIRED" || s === "CANCELLED") {
          stopPolling();
          setStatus("expired");
        }
      } catch {
        // ignore transient errors, keep polling
      }
    }, 2000);

    return stopPolling;
  }, [status, pix, stopPolling]);

  // Auto-expire by countdown
  useEffect(() => {
    if (status === "pending" && countdownSec === 0 && pix?.expiresAt) {
      stopPolling();
      const timeoutId = window.setTimeout(() => setStatus("expired"), 0);
      return () => window.clearTimeout(timeoutId);
    }
  }, [countdownSec, status, pix, stopPolling]);

  // Create payment when modal opens
  useEffect(() => {
    let timeoutId: number | null = null;

    if (open && status === "idle") {
      timeoutId = window.setTimeout(() => {
        void createPayment();
      }, 0);
    }

    if (!open) {
      stopPolling();
      timeoutId = window.setTimeout(() => {
        setStatus("idle");
        setPix(null);
        setPixCopied(false);
        setCmdCopied(false);
      }, 0);
    }

    return () => {
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
    };
  }, [open, status, createPayment, stopPolling]);

  const copyPix = () => {
    if (!pix?.brCode) return;
    navigator.clipboard.writeText(pix.brCode);
    setPixCopied(true);
    setTimeout(() => setPixCopied(false), 2500);
  };

  const copyCmd = () => {
    navigator.clipboard.writeText(CURL_CMD);
    setCmdCopied(true);
    setTimeout(() => setCmdCopied(false), 2500);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-lg bg-[#0d0d14] border border-[#1e1e2e] rounded-2xl overflow-hidden shadow-2xl shadow-black/50">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#1e1e2e]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#E8955A15] border border-[#E8955A33] flex items-center justify-center">
              <Terminal className="w-4 h-4 text-[#E8955A]" />
            </div>
            <div>
              <p className="text-white font-semibold text-sm">{ui.title}</p>
              <p className="text-[#555] text-xs">{ui.badge}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-[#1e1e2e] text-[#555] hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 py-5">
          {/* ── LOADING ── */}
          {status === "loading" && (
            <div className="flex flex-col items-center gap-4 py-10">
              <Loader2 className="w-8 h-8 text-[#E8955A] animate-spin" />
              <p className="text-[#888] text-sm">{ui.generating}</p>
            </div>
          )}

          {/* ── PENDING ── */}
          {status === "pending" && pix && (
            <div className="space-y-5">
              {/* Amount + subtitle */}
              <div className="text-center">
                <p className="text-4xl font-black text-white mb-1">{ui.amount}</p>
                <p className="text-[#666] text-sm">{ui.subtitle}</p>
              </div>

              {/* QR Code */}
              <QRDisplay brCode={pix.brCode} base64={pix.qrCodeBase64} />

              {/* PIX copy */}
              <div>
                <p className="text-xs text-[#555] font-mono uppercase tracking-widest mb-2">{ui.pixTitle}</p>
                <CopyCode
                  text={pix.brCode}
                  label={ui.pixCopy}
                  copied={ui.pixCopied}
                  copiedState={pixCopied}
                  onCopy={copyPix}
                />
              </div>

              {/* Status + countdown */}
              <div className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-[#111118] border border-[#1e1e2e]">
                <div className="flex items-center gap-2">
                  <Loader2 className="w-3.5 h-3.5 text-[#E8955A] animate-spin" />
                  <span className="text-[#888] text-xs">{ui.waiting}</span>
                </div>
                {pix.expiresAt && (
                  <div className="flex items-center gap-1.5 text-[#555] text-xs font-mono">
                    <Clock className="w-3 h-3" />
                    {ui.expires} {countdown}
                  </div>
                )}
              </div>
              <p className="text-center text-[#444] text-xs">{ui.waitingHint}</p>

              {/* Features */}
              <div className="border-t border-[#1e1e2e] pt-4 grid grid-cols-2 gap-2">
                {ui.features.map((f) => (
                  <div key={f} className="flex items-start gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#E8955A] flex-shrink-0 mt-0.5" />
                    <span className="text-[#555] text-xs">{f}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── PAID ── */}
          {status === "paid" && (
            <div className="space-y-5">
              {/* Success banner */}
              <div className="flex flex-col items-center gap-3 py-4">
                <div className="w-14 h-14 rounded-full bg-[#22c55e15] border border-[#22c55e44] flex items-center justify-center">
                  <ShieldCheck className="w-7 h-7 text-[#22c55e]" />
                </div>
                <div className="text-center">
                  <p className="text-white font-bold text-lg">{ui.success}</p>
                  <p className="text-[#666] text-sm">{ui.successHint}</p>
                </div>
              </div>

              {/* The curl command */}
              <div className="rounded-xl border border-[#22c55e44] bg-[#22c55e05] p-4">
                <p className="text-xs text-[#22c55e] font-mono uppercase tracking-widest mb-3">
                  {ui.cmdLabel}
                </p>
                <div className="rounded-lg border border-[#1e1e2e] bg-[#0d0d14] px-3 py-3 flex items-center gap-2 mb-3">
                  <span className="text-[#22c55e] text-sm font-mono">$</span>
                  <code className="text-[#a8a8b8] text-xs font-mono flex-1 overflow-x-auto whitespace-nowrap">
                    {CURL_CMD}
                  </code>
                </div>
                <button
                  onClick={copyCmd}
                  className={`flex items-center justify-center gap-2 w-full py-2.5 rounded-lg text-sm font-semibold transition-all ${
                    cmdCopied
                      ? "bg-[#22c55e] text-white"
                      : "bg-[#E8955A] text-white hover:bg-[#D4603A]"
                  }`}
                >
                  {cmdCopied
                    ? <><Check className="w-4 h-4" /> {ui.cmdCopied}</>
                    : <><Copy className="w-4 h-4" /> {ui.cmdCopy}</>
                  }
                </button>
              </div>

              {/* Security note */}
              <div className="flex items-center gap-2 text-[#444] text-xs">
                <QrCode className="w-3.5 h-3.5" />
                <span>{ui.secure}</span>
              </div>
            </div>
          )}

          {/* ── EXPIRED ── */}
          {status === "expired" && (
            <div className="flex flex-col items-center gap-4 py-8">
              <div className="w-14 h-14 rounded-full bg-[#f59e0b15] border border-[#f59e0b44] flex items-center justify-center">
                <Clock className="w-7 h-7 text-[#f59e0b]" />
              </div>
              <div className="text-center">
                <p className="text-white font-bold text-base">{ui.expired}</p>
                <p className="text-[#666] text-sm">{ui.expiredHint}</p>
              </div>
              <button
                onClick={createPayment}
                className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#E8955A] text-white font-semibold hover:bg-[#D4603A] transition-colors text-sm"
              >
                <RefreshCw className="w-4 h-4" />
                {ui.regenerate}
              </button>
            </div>
          )}

          {/* ── ERROR ── */}
          {status === "error" && (
            <div className="flex flex-col items-center gap-4 py-8">
              <div className="w-14 h-14 rounded-full bg-[#ef444415] border border-[#ef444444] flex items-center justify-center">
                <X className="w-7 h-7 text-[#ef4444]" />
              </div>
              <div className="text-center">
                <p className="text-white font-bold text-base">{ui.error}</p>
                <p className="text-[#666] text-sm">{errorMsg || ui.errorHint}</p>
              </div>
              <button
                onClick={createPayment}
                className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#E8955A] text-white font-semibold hover:bg-[#D4603A] transition-colors text-sm"
              >
                <RefreshCw className="w-4 h-4" />
                {ui.retry}
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        {(status === "pending" || status === "paid") && (
          <div className="px-6 py-3 border-t border-[#1e1e2e] bg-[#0a0a10]">
            <p className="text-[#333] text-xs text-center font-mono">
              {ui.whyPay} · <span className="text-[#444]">{ui.whyPayDesc}</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
