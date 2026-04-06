"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { supabase } from "@/lib/supabase";
import {
  Terminal, Download, Package, TrendingUp, TrendingDown,
  Users, RefreshCw, LogOut, BarChart2, Clock, Globe,
  GitFork, AlertCircle, Loader2, Activity, Zap,
  ChevronUp, ChevronDown, Calendar, Database,
} from "lucide-react";

// ── Types ─────────────────────────────────────────────────────────────────────

interface CurlStats {
  total: number;
  today: number;
  week: number;
  month: number;
  chart: { day: string; count: number }[];
  recent: { id: string; created_at: string; ip: string; user_agent: string; country: string }[];
}

interface NpmStats {
  package: string;
  downloads: {
    lastDay: number;
    lastWeek: number;
    lastMonth: number;
    allTime: number;
  };
  chart: { day: string; downloads: number }[];
}

interface DashboardData {
  curl: CurlStats | null;
  npm: NpmStats | null;
}

// ── Mini bar chart ────────────────────────────────────────────────────────────

function MiniBarChart({
  data,
  color = "#E8955A",
  height = 60,
}: {
  data: { day: string; count: number }[];
  color?: string;
  height?: number;
}) {
  if (!data.length) return (
    <div className="flex items-center justify-center h-16 text-[#333] text-xs">Sem dados</div>
  );

  const max = Math.max(...data.map((d) => d.count), 1);
  const last14 = data.slice(-14);

  return (
    <div className="flex items-end gap-1" style={{ height }}>
      {last14.map((d, i) => {
        const pct = (d.count / max) * 100;
        return (
          <div
            key={i}
            className="flex-1 rounded-sm transition-all duration-300 hover:opacity-80 cursor-default group relative"
            style={{ height: `${Math.max(pct, 4)}%`, background: color }}
            title={`${d.day}: ${d.count}`}
          >
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] text-white bg-[#1e1e2e] px-1 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap pointer-events-none z-10">
              {d.day}: {d.count}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── Stat card ─────────────────────────────────────────────────────────────────

function StatCard({
  icon: Icon,
  label,
  value,
  sub,
  trend,
  color = "#E8955A",
  loading,
}: {
  icon: React.ElementType;
  label: string;
  value: string | number;
  sub?: string;
  trend?: "up" | "down" | "neutral";
  color?: string;
  loading?: boolean;
}) {
  return (
    <div className="rounded-xl border border-[#1e1e2e] bg-[#0d0d14] p-5 hover:border-[#E8955A22] transition-colors group">
      <div className="flex items-start justify-between mb-3">
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center"
          style={{ background: color + "15" }}
        >
          <Icon className="w-4 h-4" style={{ color }} />
        </div>
        {trend && (
          <div className={`flex items-center gap-0.5 text-xs font-mono ${trend === "up" ? "text-green-400" : trend === "down" ? "text-red-400" : "text-[#666]"}`}>
            {trend === "up" ? <ChevronUp className="w-3 h-3" /> : trend === "down" ? <ChevronDown className="w-3 h-3" /> : null}
          </div>
        )}
      </div>
      {loading ? (
        <div className="h-7 w-20 bg-[#1e1e2e] rounded animate-pulse mb-1" />
      ) : (
        <div className="text-2xl font-bold text-white mb-1 tabular-nums">
          {value.toLocaleString()}
        </div>
      )}
      <div className="text-xs text-[#555]">{label}</div>
      {sub && <div className="text-[10px] text-[#444] mt-0.5 font-mono">{sub}</div>}
    </div>
  );
}

// ── Table row ─────────────────────────────────────────────────────────────────

function TableRow({ row, idx }: { row: CurlStats["recent"][0]; idx: number }) {
  const date = new Date(row.created_at);
  const ua = row.user_agent || "—";
  const platform = ua.includes("Macintosh") ? "macOS" : ua.includes("Linux") ? "Linux" : ua.includes("Windows") ? "Windows" : "—";

  return (
    <tr className={`border-t border-[#1a1a24] hover:bg-[#111118] transition-colors ${idx % 2 === 0 ? "" : "bg-[#0a0a0f]"}`}>
      <td className="px-4 py-3 text-xs text-[#555] font-mono whitespace-nowrap">
        {date.toLocaleDateString("pt-BR")} {date.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}
      </td>
      <td className="px-4 py-3 text-xs text-[#888] font-mono">{row.ip || "—"}</td>
      <td className="px-4 py-3 text-xs text-[#888]">{platform}</td>
      <td className="px-4 py-3 text-xs text-[#555] max-w-[200px] truncate">{row.user_agent || "—"}</td>
    </tr>
  );
}

// ── Main dashboard ────────────────────────────────────────────────────────────

export default function AdminDashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<{ email: string } | null>(null);
  const [data, setData] = useState<DashboardData>({ curl: null, npm: null });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState<"overview" | "curl" | "npm">("overview");
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  // Auth check
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        router.push("/admin/login");
        return;
      }
      setUser({ email: session.user.email ?? "" });
    });
  }, [router]);

  const fetchData = useCallback(async () => {
    try {
      // Fetch curl stats from Supabase directly
      const supabaseData = await supabase.from("curl_downloads").select("created_at, ip, user_agent, country").order("created_at", { ascending: false });

      const rows = supabaseData.data ?? [];
      const now = new Date();
      const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const weekStart = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      const monthStart = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

      const curlTotal = rows.length;
      const curlToday = rows.filter((r) => new Date(r.created_at) >= todayStart).length;
      const curlWeek = rows.filter((r) => new Date(r.created_at) >= weekStart).length;
      const curlMonth = rows.filter((r) => new Date(r.created_at) >= monthStart).length;

      // Build daily chart (last 30 days)
      const dailyMap: Record<string, number> = {};
      rows
        .filter((r) => new Date(r.created_at) >= monthStart)
        .forEach((r) => {
          const day = r.created_at.slice(0, 10);
          dailyMap[day] = (dailyMap[day] ?? 0) + 1;
        });
      const curlChart = Object.entries(dailyMap)
        .map(([day, count]) => ({ day, count }))
        .sort((a, b) => a.day.localeCompare(b.day));

      const curlStats: CurlStats = {
        total: curlTotal,
        today: curlToday,
        week: curlWeek,
        month: curlMonth,
        chart: curlChart,
        recent: rows.slice(0, 20) as CurlStats["recent"],
      };

      // Fetch npm stats
      const npmRes = await fetch("/api/npm-stats");
      const npmStats: NpmStats | null = npmRes.ok ? await npmRes.json() : null;

      setData({ curl: curlStats, npm: npmStats });
      setLastUpdated(new Date());
      setError("");
    } catch (e) {
      setError("Erro ao carregar dados. Tente novamente.");
      console.error(e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 60_000); // refresh every minute
    return () => clearInterval(interval);
  }, [fetchData]);

  async function handleLogout() {
    await supabase.auth.signOut();
    document.cookie = "sb-access-token=; path=/; max-age=0";
    router.push("/admin/login");
  }

  const totalDownloads =
    (data.curl?.total ?? 0) + (data.npm?.downloads.lastMonth ?? 0);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* ── Header ───────────────────────────────────────────── */}
      <header className="sticky top-0 z-40 border-b border-[#1e1e2e] bg-[#0a0a0f]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-md overflow-hidden border border-[#E8955A33]">
              <Image src="/icon.svg" alt="CoreCode" width={28} height={28} />
            </div>
            <span className="font-bold text-white">CoreCode</span>
            <span className="text-[#333]">/</span>
            <span className="text-sm text-[#E8955A] font-mono">admin</span>
          </div>

          <div className="flex items-center gap-3">
            {lastUpdated && (
              <span className="text-xs text-[#444] font-mono hidden sm:block">
                <Clock className="w-3 h-3 inline mr-1" />
                {lastUpdated.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}
              </span>
            )}
            <button
              onClick={() => { setRefreshing(true); fetchData(); }}
              disabled={refreshing}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#1e1e2e] text-xs text-[#666] hover:text-white hover:border-[#2a2a3a] transition-all"
            >
              <RefreshCw className={`w-3 h-3 ${refreshing ? "animate-spin" : ""}`} />
              Atualizar
            </button>
            <div className="text-xs text-[#555] font-mono hidden md:block">{user?.email}</div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#1e1e2e] text-xs text-[#666] hover:text-red-400 hover:border-red-900 transition-all"
            >
              <LogOut className="w-3 h-3" />
              Sair
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* ── Page title ─────────────────────────────────────── */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white mb-1">Painel de Controle</h1>
          <p className="text-[#555] text-sm">
            Monitore downloads, instalações e métricas do CoreCode em tempo real.
          </p>
        </div>

        {/* Error banner */}
        {error && (
          <div className="mb-6 flex items-center gap-2 px-4 py-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
            <AlertCircle className="w-4 h-4" />
            {error}
          </div>
        )}

        {/* ── Tabs ───────────────────────────────────────────── */}
        <div className="flex items-center gap-1 mb-6 rounded-lg border border-[#1e1e2e] bg-[#0d0d14] p-1 w-fit">
          {(["overview", "curl", "npm"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                activeTab === tab
                  ? "bg-[#E8955A] text-white"
                  : "text-[#555] hover:text-[#888]"
              }`}
            >
              {tab === "overview" ? "Visão Geral" : tab === "curl" ? "curl" : "npm"}
            </button>
          ))}
        </div>

        {/* ── OVERVIEW TAB ───────────────────────────────────── */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* Stat cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <StatCard
                icon={Download}
                label="Total curl"
                value={data.curl?.total ?? 0}
                sub="instalações via curl"
                trend="up"
                loading={loading}
              />
              <StatCard
                icon={Package}
                label="npm (último mês)"
                value={data.npm?.downloads.lastMonth ?? 0}
                sub={data.npm?.package}
                trend="up"
                color="#CB3837"
                loading={loading}
              />
              <StatCard
                icon={Activity}
                label="curl hoje"
                value={data.curl?.today ?? 0}
                sub="instalações hoje"
                color="#10b981"
                loading={loading}
              />
              <StatCard
                icon={TrendingUp}
                label="Total downloads"
                value={totalDownloads}
                sub="curl + npm"
                color="#7c3aed"
                loading={loading}
              />
            </div>

            {/* Charts row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* curl chart */}
              <div className="rounded-xl border border-[#1e1e2e] bg-[#0d0d14] p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-sm font-semibold text-white">Downloads curl</h3>
                    <p className="text-xs text-[#444] mt-0.5">Últimos 30 dias</p>
                  </div>
                  <span className="text-xs font-mono text-[#E8955A]">
                    {data.curl?.month ?? 0} / 30d
                  </span>
                </div>
                {loading ? (
                  <div className="h-16 bg-[#1e1e2e] rounded animate-pulse" />
                ) : (
                  <MiniBarChart data={data.curl?.chart ?? []} color="#E8955A" height={64} />
                )}
              </div>

              {/* npm chart */}
              <div className="rounded-xl border border-[#1e1e2e] bg-[#0d0d14] p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-sm font-semibold text-white">Downloads npm</h3>
                    <p className="text-xs text-[#444] mt-0.5">Últimos 30 dias</p>
                  </div>
                  <span className="text-xs font-mono text-[#CB3837]">
                    {data.npm?.downloads.lastMonth ?? 0} / 30d
                  </span>
                </div>
                {loading ? (
                  <div className="h-16 bg-[#1e1e2e] rounded animate-pulse" />
                ) : (
                  <MiniBarChart
                    data={(data.npm?.chart ?? []).map((d) => ({ day: d.day, count: d.downloads }))}
                    color="#CB3837"
                    height={64}
                  />
                )}
              </div>
            </div>

            {/* Quick stats row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <StatCard icon={Calendar} label="curl esta semana" value={data.curl?.week ?? 0} color="#E8955A" loading={loading} />
              <StatCard icon={Zap} label="npm ontem" value={data.npm?.downloads.lastDay ?? 0} color="#CB3837" loading={loading} />
              <StatCard icon={BarChart2} label="npm esta semana" value={data.npm?.downloads.lastWeek ?? 0} color="#CB3837" loading={loading} />
              <StatCard icon={GitFork} label="npm total" value={data.npm?.downloads.allTime ?? 0} color="#7c3aed" loading={loading} />
            </div>
          </div>
        )}

        {/* ── CURL TAB ───────────────────────────────────────── */}
        {activeTab === "curl" && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <StatCard icon={Download} label="Total" value={data.curl?.total ?? 0} loading={loading} />
              <StatCard icon={Activity} label="Hoje" value={data.curl?.today ?? 0} color="#10b981" loading={loading} />
              <StatCard icon={Calendar} label="Esta semana" value={data.curl?.week ?? 0} color="#3b82f6" loading={loading} />
              <StatCard icon={TrendingUp} label="Este mês" value={data.curl?.month ?? 0} color="#7c3aed" loading={loading} />
            </div>

            {/* Chart */}
            <div className="rounded-xl border border-[#1e1e2e] bg-[#0d0d14] p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-semibold text-white">Downloads por dia</h3>
                <span className="text-xs text-[#444]">Últimos 30 dias</span>
              </div>
              {loading ? (
                <div className="h-24 bg-[#1e1e2e] rounded animate-pulse" />
              ) : (
                <MiniBarChart data={data.curl?.chart ?? []} color="#E8955A" height={96} />
              )}
              {/* X axis labels */}
              {(data.curl?.chart ?? []).length > 0 && (
                <div className="flex justify-between mt-2 text-[10px] text-[#333] font-mono">
                  <span>{data.curl?.chart[0]?.day?.slice(5)}</span>
                  <span>{data.curl?.chart[Math.floor((data.curl?.chart.length ?? 0) / 2)]?.day?.slice(5)}</span>
                  <span>{data.curl?.chart[data.curl?.chart.length - 1]?.day?.slice(5)}</span>
                </div>
              )}
            </div>

            {/* Recent installs table */}
            <div className="rounded-xl border border-[#1e1e2e] bg-[#0d0d14] overflow-hidden">
              <div className="px-6 py-4 border-b border-[#1e1e2e] flex items-center justify-between">
                <h3 className="text-sm font-semibold text-white">Instalações Recentes</h3>
                <span className="text-xs text-[#444]">{data.curl?.recent.length ?? 0} entradas</span>
              </div>
              {loading ? (
                <div className="p-6 space-y-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-8 bg-[#1e1e2e] rounded animate-pulse" />
                  ))}
                </div>
              ) : (data.curl?.recent ?? []).length === 0 ? (
                <div className="p-12 text-center text-[#444] text-sm">
                  <Database className="w-8 h-8 mx-auto mb-2 opacity-30" />
                  Nenhum download registrado ainda.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-[#080810]">
                        <th className="px-4 py-3 text-xs font-medium text-[#444] uppercase tracking-wider">Data/Hora</th>
                        <th className="px-4 py-3 text-xs font-medium text-[#444] uppercase tracking-wider">IP</th>
                        <th className="px-4 py-3 text-xs font-medium text-[#444] uppercase tracking-wider">Plataforma</th>
                        <th className="px-4 py-3 text-xs font-medium text-[#444] uppercase tracking-wider">User Agent</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(data.curl?.recent ?? []).map((row, idx) => (
                        <TableRow key={row.id} row={row} idx={idx} />
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── NPM TAB ────────────────────────────────────────── */}
        {activeTab === "npm" && (
          <div className="space-y-6">
            {/* Package info banner */}
            <div className="rounded-xl border border-[#CB383722] bg-[#CB383708] p-5 flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#CB383715] flex items-center justify-center flex-shrink-0">
                <Package className="w-5 h-5 text-[#CB3837]" />
              </div>
              <div>
                <div className="text-sm font-semibold text-white font-mono">{data.npm?.package ?? "@estevamsl/corecode"}</div>
                <div className="text-xs text-[#555] mt-0.5">
                  Dados via{" "}
                  <a href="https://api.npmjs.org" target="_blank" rel="noopener noreferrer" className="text-[#CB3837] hover:underline">
                    api.npmjs.org
                  </a>{" "}
                  — atualizado a cada hora
                </div>
              </div>
              <a
                href={`https://www.npmjs.com/package/${data.npm?.package ?? "@estevamsl/corecode"}`}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto text-xs px-3 py-1.5 rounded-lg border border-[#CB383733] text-[#CB3837] hover:bg-[#CB383715] transition-colors"
              >
                Ver no npm ↗
              </a>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <StatCard icon={Activity} label="Ontem" value={data.npm?.downloads.lastDay ?? 0} color="#CB3837" loading={loading} />
              <StatCard icon={Calendar} label="Última semana" value={data.npm?.downloads.lastWeek ?? 0} color="#CB3837" loading={loading} />
              <StatCard icon={TrendingUp} label="Último mês" value={data.npm?.downloads.lastMonth ?? 0} color="#CB3837" loading={loading} />
              <StatCard icon={Globe} label="Total (all time)" value={data.npm?.downloads.allTime ?? 0} color="#7c3aed" loading={loading} />
            </div>

            {/* npm chart */}
            <div className="rounded-xl border border-[#1e1e2e] bg-[#0d0d14] p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-semibold text-white">Downloads por dia</h3>
                <span className="text-xs text-[#444]">Últimos 30 dias</span>
              </div>
              {loading ? (
                <div className="h-24 bg-[#1e1e2e] rounded animate-pulse" />
              ) : (data.npm?.chart ?? []).length === 0 ? (
                <div className="text-center text-[#444] text-sm py-8">Sem dados disponíveis</div>
              ) : (
                <MiniBarChart
                  data={(data.npm?.chart ?? []).map((d) => ({ day: d.day, count: d.downloads }))}
                  color="#CB3837"
                  height={96}
                />
              )}
            </div>

            {/* Install commands */}
            <div className="rounded-xl border border-[#1e1e2e] bg-[#0d0d14] p-6">
              <h3 className="text-sm font-semibold text-white mb-4">Comandos de Instalação</h3>
              <div className="space-y-3">
                {[
                  { label: "npm", cmd: "npm install -g @estevamsl/corecode" },
                  { label: "npx", cmd: "npx @estevamsl/corecode" },
                  { label: "curl", cmd: "curl -fsSL https://raw.githubusercontent.com/estevam5s/CoreCode/main/install.sh | sh" },
                ].map((c) => (
                  <div key={c.label} className="flex items-center gap-3 p-3 rounded-lg bg-[#080810] border border-[#1a1a24]">
                    <span className="text-xs text-[#E8955A] font-mono w-8 flex-shrink-0">{c.label}</span>
                    <code className="text-xs text-[#888] font-mono flex-1 overflow-x-auto whitespace-nowrap scrollbar-none">{c.cmd}</code>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
