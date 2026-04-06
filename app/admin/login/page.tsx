"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { supabase } from "@/lib/supabase";
import { Eye, EyeOff, Terminal, Lock, Mail, AlertCircle, Loader2 } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Check if already logged in
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) router.push("/admin/dashboard");
    });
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

    // Store token in cookie for middleware
    document.cookie = `sb-access-token=${data.session.access_token}; path=/; max-age=${60 * 60 * 24}; SameSite=Lax`;
    router.push("/admin/dashboard");
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-[#0a0a0f]">
      {/* ── Left: Form ─────────────────────────────────────── */}
      <div className="flex flex-col p-8 md:p-12">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-12">
          <div className="w-8 h-8 rounded-md overflow-hidden border border-[#E8955A33]">
            <Image src="/icon.svg" alt="CoreCode" width={32} height={32} />
          </div>
          <span className="font-bold text-white text-lg">CoreCode</span>
          <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-[#E8955A15] text-[#E8955A] border border-[#E8955A33] font-mono">
            admin
          </span>
        </div>

        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-sm">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-white mb-2">Acesso ao Painel</h1>
              <p className="text-[#666] text-sm">
                Entre com suas credenciais de administrador para continuar.
              </p>
            </div>

            {/* Error */}
            {error && (
              <div className="mb-6 flex items-center gap-2 px-4 py-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                {error}
              </div>
            )}

            <form onSubmit={handleLogin} className="flex flex-col gap-5">
              {/* Email */}
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-medium text-[#aaa]">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#444]" />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="contato@estevamsouza.com.br"
                    required
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#1e1e2e] bg-[#111118] text-white placeholder:text-[#444] text-sm focus:outline-none focus:border-[#E8955A55] focus:ring-1 focus:ring-[#E8955A33] transition-colors"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <label htmlFor="password" className="text-sm font-medium text-[#aaa]">
                    Senha
                  </label>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#444]" />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full pl-10 pr-10 py-2.5 rounded-lg border border-[#1e1e2e] bg-[#111118] text-white placeholder:text-[#444] text-sm focus:outline-none focus:border-[#E8955A55] focus:ring-1 focus:ring-[#E8955A33] transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#444] hover:text-[#888] transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-[#E8955A] hover:bg-[#D4603A] text-white font-semibold text-sm transition-all disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-[#E8955A22] mt-2"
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
                  </>
                )}
              </button>
            </form>

            <p className="text-center text-xs text-[#444] mt-8">
              Acesso restrito a administradores autorizados.
            </p>
          </div>
        </div>
      </div>

      {/* ── Right: Animated background ─────────────────────── */}
      <div className="relative hidden lg:flex items-center justify-center bg-[#080810] overflow-hidden">
        {/* Grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(232,149,90,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(232,149,90,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />

        {/* Glow blobs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-[#E8955A08] blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-60 h-60 rounded-full bg-[#D4603A06] blur-[100px]" />

        {/* Center content */}
        <div className="relative z-10 text-center px-12">
          <div className="w-16 h-16 rounded-2xl bg-[#E8955A12] border border-[#E8955A33] flex items-center justify-center mx-auto mb-6">
            <Terminal className="w-8 h-8 text-[#E8955A]" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-3 tracking-tight">
            Painel Administrativo
          </h2>
          <p className="text-[#555] text-sm leading-relaxed max-w-xs mx-auto">
            Monitore downloads, estatísticas de uso e muito mais em tempo real.
          </p>

          {/* Stats preview */}
          <div className="grid grid-cols-2 gap-3 mt-10 text-left">
            {[
              { label: "Downloads curl", value: "—", icon: "⬇" },
              { label: "Downloads npm", value: "—", icon: "📦" },
              { label: "Providers", value: "6+", icon: "🔌" },
              { label: "Versão atual", value: "v0.2.4", icon: "🚀" },
            ].map((s) => (
              <div
                key={s.label}
                className="px-4 py-3 rounded-xl border border-[#1e1e2e] bg-[#0d0d14]"
              >
                <div className="text-lg mb-1">{s.icon}</div>
                <div className="text-white font-bold text-lg">{s.value}</div>
                <div className="text-[#444] text-xs">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Corner decoration */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E8955A22] to-transparent" />
      </div>
    </div>
  );
}
