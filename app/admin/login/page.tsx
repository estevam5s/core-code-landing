"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { supabase } from "@/lib/supabase";
import {
  Eye, EyeOff, Terminal, Lock, Mail, AlertCircle, Loader2,
  Shield, Zap, Activity, Users, Star, ArrowRight,
} from "lucide-react";

// ─── Google SVG icon ─────────────────────────────────────────────
const GoogleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 48 48">
    <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-2.641-.21-5.236-.611-7.743z" />
    <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z" />
    <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z" />
    <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.19 5.238C42.022 35.026 44 30.038 44 24c0-2.641-.21-5.236-.611-7.743z" />
  </svg>
);

// ─── Floating testimonials for right panel ───────────────────────
const TESTIMONIALS = [
  {
    avatar: "https://i.pravatar.cc/40?img=10",
    name: "Rafael Mendes",
    handle: "@rmendes_dev",
    text: "O CoreCode transformou minha produtividade. 348 modelos direto no terminal!",
  },
  {
    avatar: "https://i.pravatar.cc/40?img=32",
    name: "Julia Santos",
    handle: "@julias_code",
    text: "MIT license e zero telemetria. Finalmente um CLI de IA que respeita a privacidade.",
  },
  {
    avatar: "https://i.pravatar.cc/40?img=51",
    name: "Pedro Alves",
    handle: "@pedroalves_ml",
    text: "O @file e @glob são game-changers. Contexto de projeto inteiro em segundos.",
  },
];

const STATS = [
  { icon: Activity,  label: "Downloads",  value: "18k+", color: "#E8955A" },
  { icon: Users,     label: "Devs ativos", value: "2.4k+", color: "#4a9eff" },
  { icon: Zap,       label: "Modelos",    value: "348+",  color: "#22c55e" },
  { icon: Star,      label: "GitHub ⭐",  value: "2.4k",  color: "#f59e0b" },
];

// ─── Animated SVG background grid ────────────────────────────────
function AnimatedGrid() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="login-grid" width="56" height="56" patternUnits="userSpaceOnUse">
          <path d="M 56 0 L 0 0 0 56" fill="none" stroke="rgba(232,149,90,0.07)" strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#login-grid)" />
      {/* Animated accent lines */}
      <line x1="0" y1="25%" x2="100%" y2="25%" className="grid-line" style={{ animationDelay: "0.5s" }} />
      <line x1="0" y1="75%" x2="100%" y2="75%" className="grid-line" style={{ animationDelay: "1s" }} />
      <line x1="25%" y1="0" x2="25%" y2="100%" className="grid-line" style={{ animationDelay: "1.5s" }} />
      <line x1="75%" y1="0" x2="75%" y2="100%" className="grid-line" style={{ animationDelay: "2s" }} />
      {/* Corner dots */}
      <circle cx="25%" cy="25%" r="2.5" className="detail-dot" style={{ animationDelay: "2.5s" }} />
      <circle cx="75%" cy="25%" r="2.5" className="detail-dot" style={{ animationDelay: "2.8s" }} />
      <circle cx="25%" cy="75%" r="2.5" className="detail-dot" style={{ animationDelay: "3.1s" }} />
      <circle cx="75%" cy="75%" r="2.5" className="detail-dot" style={{ animationDelay: "3.4s" }} />
    </svg>
  );
}

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const gradientRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check if already logged in
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) router.push("/admin/dashboard");
    });

    // Mouse gradient for the right panel
    const gradient = gradientRef.current;
    const panel = gradient?.parentElement;
    if (!panel || !gradient) return;

    function onMouseMove(e: MouseEvent) {
      const rect = panel!.getBoundingClientRect();
      const x = e.clientX - rect.left - 192;
      const y = e.clientY - rect.top - 192;
      gradient!.style.left = `${x}px`;
      gradient!.style.top = `${y}px`;
      gradient!.style.opacity = "1";
    }
    function onMouseLeave() {
      gradient!.style.opacity = "0";
    }
    panel.addEventListener("mousemove", onMouseMove as EventListener);
    panel.addEventListener("mouseleave", onMouseLeave);
    return () => {
      panel.removeEventListener("mousemove", onMouseMove as EventListener);
      panel.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [router]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { data, error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError || !data.session) {
      setError(authError?.message ?? "Credenciais inválidas.");
      setLoading(false);
      return;
    }

    document.cookie = `sb-access-token=${data.session.access_token}; path=/; max-age=${60 * 60 * 24}; SameSite=Lax`;
    router.push("/admin/dashboard");
  }

  return (
    <div className="h-[100dvh] flex flex-col md:flex-row bg-[#0a0a0f] text-white overflow-hidden">

      {/* ── Left column: sign-in form ────────────────────────────── */}
      <section className="flex-1 flex flex-col p-8 md:p-12 relative">
        {/* Subtle background glow */}
        <div className="absolute top-0 left-0 w-[400px] h-[400px] rounded-full bg-[#E8955A04] blur-[120px] pointer-events-none" />

        {/* Logo */}
        <div className="flex items-center gap-2.5 animate-element animate-delay-100 relative z-10">
          <div className="w-9 h-9 rounded-xl overflow-hidden border border-[#E8955A33]">
            <Image src="/corecode-cli.png" alt="CoreCode" width={36} height={36} className="w-full h-full object-cover" />
          </div>
          <span className="font-bold text-white text-lg tracking-tight">CoreCode</span>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#E8955A15] text-[#E8955A] border border-[#E8955A33] font-mono">
            admin
          </span>
        </div>

        {/* Form area */}
        <div className="flex flex-1 items-center justify-center relative z-10">
          <div className="w-full max-w-md">

            {/* Heading */}
            <div className="mb-8">
              <h1 className="animate-element animate-delay-100 text-4xl font-semibold leading-tight mb-2">
                <span className="font-light text-[#ccc] tracking-tighter">Bem-vindo</span>{" "}
                <span className="gradient-text font-bold">de volta</span>
              </h1>
              <p className="animate-element animate-delay-200 text-[#666] text-sm">
                Acesse o painel administrativo do CoreCode com suas credenciais.
              </p>
            </div>

            {/* Error */}
            {error && (
              <div className="mb-6 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm animate-element">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                {error}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-5">
              {/* Email */}
              <div className="animate-element animate-delay-300">
                <label className="block text-xs font-semibold text-[#666] mb-2 uppercase tracking-wider">
                  Email
                </label>
                <div className="glass-input-wrapper">
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#444]" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@corecode.dev"
                      required
                      className="w-full bg-transparent text-sm pl-11 pr-4 py-4 rounded-xl focus:outline-none text-white placeholder:text-[#333]"
                    />
                  </div>
                </div>
              </div>

              {/* Password */}
              <div className="animate-element animate-delay-400">
                <label className="block text-xs font-semibold text-[#666] mb-2 uppercase tracking-wider">
                  Senha
                </label>
                <div className="glass-input-wrapper">
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#444]" />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      required
                      className="w-full bg-transparent text-sm pl-11 pr-12 py-4 rounded-xl focus:outline-none text-white placeholder:text-[#333]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-4 flex items-center text-[#444] hover:text-[#888] transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Remember me */}
              <div className="animate-element animate-delay-500 flex items-center justify-between text-sm">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="custom-checkbox"
                  />
                  <span className="text-[#666] text-sm">Manter conectado</span>
                </label>
                <a href="#" className="text-[#E8955A] hover:underline text-sm transition-colors">
                  Esqueci a senha
                </a>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="animate-element animate-delay-600 w-full flex items-center justify-center gap-2.5 py-4 rounded-xl bg-[#E8955A] hover:bg-[#D4603A] text-white font-semibold text-sm transition-all disabled:opacity-60 disabled:cursor-not-allowed shadow-xl shadow-[#E8955A20] group"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Entrando...
                  </>
                ) : (
                  <>
                    <Terminal className="w-4 h-4" />
                    Entrar no Painel
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="animate-element animate-delay-700 relative flex items-center justify-center my-6">
              <span className="w-full border-t border-[#1e1e2e]" />
              <span className="px-4 text-xs text-[#444] bg-[#0a0a0f] absolute whitespace-nowrap">
                Ou continue com
              </span>
            </div>

            {/* Google button */}
            <button
              type="button"
              className="animate-element animate-delay-800 w-full flex items-center justify-center gap-3 border border-[#1e1e2e] rounded-xl py-3.5 hover:bg-[#111118] hover:border-[#2a2a3a] transition-all text-sm text-[#888] hover:text-white"
            >
              <GoogleIcon />
              Continuar com Google
            </button>

            <p className="animate-element animate-delay-900 text-center text-xs text-[#333] mt-8">
              Acesso restrito a administradores autorizados.{" "}
              <Shield className="inline w-3 h-3 text-[#E8955A55] mb-0.5" />
            </p>
          </div>
        </div>
      </section>

      {/* ── Right column: hero visual ────────────────────────────── */}
      <section className="hidden md:flex flex-1 relative overflow-hidden bg-[#080810] items-center justify-center p-6">
        {/* Animated grid */}
        <AnimatedGrid />

        {/* Glow blobs */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-[#E8955A06] blur-[130px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/3 w-72 h-72 rounded-full bg-[#4a9eff04] blur-[100px] pointer-events-none" />

        {/* Mouse-follow gradient */}
        <div
          ref={gradientRef}
          className="absolute w-96 h-96 rounded-full blur-3xl pointer-events-none opacity-0 transition-all duration-500 ease-out"
          style={{ background: "radial-gradient(circle, rgba(232,149,90,0.08) 0%, transparent 70%)" }}
        />

        {/* Center content */}
        <div className="relative z-10 w-full max-w-sm animate-slide-right animate-delay-300">
          {/* Logo icon */}
          <div className="w-16 h-16 rounded-2xl bg-[#E8955A12] border border-[#E8955A33] flex items-center justify-center mx-auto mb-6">
            <Terminal className="w-8 h-8 text-[#E8955A]" />
          </div>

          {/* Headline */}
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-white mb-2 tracking-tight">
              Painel Administrativo
            </h2>
            <p className="text-[#555] text-sm leading-relaxed">
              Monitore downloads, estatísticas de uso e muito mais em tempo real.
            </p>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-3 mb-8">
            {STATS.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.label}
                  className="px-4 py-3.5 rounded-xl border border-[#1e1e2e] bg-[#0d0d14] hover:border-[#E8955A22] transition-colors"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className="w-3.5 h-3.5" style={{ color: s.color }} />
                    <span className="text-[10px] text-[#444] font-mono">{s.label}</span>
                  </div>
                  <div className="text-white font-bold text-lg leading-none">{s.value}</div>
                </div>
              );
            })}
          </div>

          {/* Testimonial cards */}
          <div className="space-y-3">
            {TESTIMONIALS.map((t, i) => (
              <div
                key={t.handle}
                className={`animate-testimonial animate-delay-${1000 + i * 200} flex items-start gap-3 rounded-2xl bg-[#111118]/60 backdrop-blur-xl border border-[#1e1e2e] p-4`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-9 h-9 rounded-xl object-cover flex-shrink-0"
                />
                <div className="text-xs leading-snug min-w-0">
                  <p className="font-semibold text-white leading-tight">{t.name}</p>
                  <p className="text-[#444] font-mono mb-1">{t.handle}</p>
                  <p className="text-[#666] leading-relaxed">{t.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E8955A22] to-transparent" />
      </section>
    </div>
  );
}
