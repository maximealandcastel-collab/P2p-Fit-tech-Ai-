import { useState, useEffect, useCallback, useRef } from "react";
import { useTheme } from "@/context/ThemeContext";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight, Lock, User, TrendingUp, Users, DollarSign,
  Activity, BarChart2, Search, RefreshCw, Smartphone, Dumbbell,
  Flame, Globe, Key, CheckCircle, AlertCircle, Zap, Clock,
  Award, ShieldCheck, CreditCard, Eye, MousePointerClick,
  LogOut, ChevronDown, ChevronUp, ExternalLink, Moon, Sun
} from "lucide-react";
import { Link } from "wouter";
import Navbar from "@/components/layout/Navbar";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from "recharts";

const ADMIN_USER = "FounderP2";
const ADMIN_PASS = "What100%........";
const API_BASE = "/api";

interface SaasData {
  stats: {
    total_subscriptions: number;
    revenue_this_month: string;
    revenue_this_month_cents: number;
    total_revenue?: string;
    total_revenue_cents?: number;
  };
  revenue_over_time: { month: string; revenue: number; subscriptions: number }[];
  revenue_by_plan: { plan: string; count: number; revenue: string }[];
  recent_subscriptions: { email?: string; plan: string; amount_cents: number; created_at: string }[];
}
interface AppData {
  stats: { total_workouts: number; active_sessions_today: number; calories_burned_today: number; avg_workout_minutes: number };
  trainer_leaderboard: { name: string; workouts: number; total_calories: number; avg_duration_minutes: number }[];
  platform_breakdown: { platform: string; count: number }[];
  daily_workouts: { day: string; completed: number }[];
  recent_workouts: { trainer_id: string; duration_seconds: number; calories: number; platform: string; created_at: string }[];
}
interface WaitlistEntry {
  id: number;
  email: string;
  name: string | null;
  phone: string | null;
  tier: string;
  stripe_session_id: string | null;
  stripe_customer_id: string | null;
  payment_status: string;
  created_at: string;
}
interface WaitlistStats {
  total: number;
  one_month: number;
  early_access: number;
  two_year: number;
  paid_total: number;
  paid_one_month: number;
  paid_early_access: number;
  paid_two_year: number;
  one_month_revenue_cents: number;
  early_access_revenue_cents: number;
  two_year_revenue_cents: number;
  total_revenue_cents: number;
}
interface StripeCharge {
  id: string;
  amount: string;
  amount_cents: number;
  currency: string;
  status: string;
  paid: boolean;
  email: string | null;
  description: string | null;
  created: string;
}
interface StripeBalance {
  available: string;
  pending: string;
  currency: string;
  total_charged: string;
  total_charged_cents: number;
  recent_charges: StripeCharge[];
  recent_payouts: { id: string; amount: string; status: string; arrival_date: string }[];
  payout_schedule?: { interval: string } | null;
}
interface ActivityEvent {
  type: string;
  label: string;
  meta: string | null;
  amount_cents: number;
  ref: string | null;
  created_at: string;
}
interface WebAnalytics {
  total_page_views: number;
  checkout_clicks: number;
  today_views: number;
  today_checkout_clicks: number;
  today_signups: number;
  today_purchases: number;
  conversion_rate: string;
  today_conversion_rate: string;
  by_page: { page: string; views: number }[];
}

function timeAgo(date: string) {
  const diff = Date.now() - new Date(date).getTime();
  const s = Math.floor(diff / 1000);
  if (s < 60) return `${s}s ago`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

function fmtMoney(cents: number) {
  return "$" + (cents / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function formatPlan(p: string) {
  if (p === "early_access") return "Early Access";
  if (p === "two_year") return "2-Year Access";
  return p.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
}

function AnimatedNumber({ value, prefix = "", suffix = "" }: { value: number | string; prefix?: string; suffix?: string }) {
  const [display, setDisplay] = useState(value);
  const prev = useRef(value);
  useEffect(() => {
    if (prev.current !== value) {
      prev.current = value;
      setDisplay(value);
    }
  }, [value]);
  return <span>{prefix}{display}{suffix}</span>;
}

function PulsingDot({ hex = "#4ade80" }: { hex?: string }) {
  return (
    <span className="relative flex h-3 w-3 flex-shrink-0">
      <span
        style={{
          backgroundColor: hex,
          animation: "live-ping 1.6s ease-out infinite",
          position: "absolute",
          inset: 0,
          borderRadius: "50%",
          opacity: 0.7,
        }}
      />
      <span
        style={{
          backgroundColor: hex,
          animation: "live-blink 1.6s ease-in-out infinite",
          position: "relative",
          display: "inline-flex",
          borderRadius: "50%",
          width: "12px",
          height: "12px",
        }}
      />
    </span>
  );
}

function ActivityIcon({ type }: { type: string }) {
  if (type === "purchase") return <span className="text-green-400 text-sm">💳</span>;
  if (type === "signup") return <span className="text-[#FF6B00] text-sm">📋</span>;
  if (type === "checkout_click") return <span className="text-yellow-400 text-sm">🖱️</span>;
  if (type === "page_view") return <span className="text-blue-400 text-sm">👁</span>;
  if (type === "subscription") return <span className="text-green-400 text-sm">⭐</span>;
  return <span className="text-gray-400 text-sm">•</span>;
}

function ActivityRow({ ev }: { ev: ActivityEvent }) {
  const labelColor =
    ev.type === "purchase" ? "text-green-400" :
    ev.type === "signup" ? "text-[#FF6B00]" :
    ev.type === "checkout_click" ? "text-yellow-300" :
    "text-gray-400";

  const typeLabel =
    ev.type === "purchase" ? "Payment confirmed" :
    ev.type === "signup" ? "Waitlist signup" :
    ev.type === "checkout_click" ? "Checkout click" :
    ev.type === "page_view" ? "Page view" :
    ev.type;

  return (
    <div className="flex items-start gap-3 py-2.5 border-b border-white/[0.04] last:border-0">
      <div className="mt-0.5 flex-shrink-0"><ActivityIcon type={ev.type} /></div>
      <div className="flex-1 min-w-0">
        <p className={`text-xs font-semibold ${labelColor} truncate`}>{typeLabel}</p>
        <p className="text-xs text-gray-500 truncate">{ev.label}</p>
        {ev.amount_cents > 0 && (
          <p className="text-xs text-green-400 font-bold">{fmtMoney(ev.amount_cents)}</p>
        )}
      </div>
      <span className="text-[10px] text-gray-600 flex-shrink-0 mt-0.5">{timeAgo(ev.created_at)}</span>
    </div>
  );
}

export default function SignInPage() {
  const { isDark } = useTheme();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [advancedTab, setAdvancedTab] = useState<"saas" | "app" | "keys">("saas");
  const [waitlistSearch, setWaitlistSearch] = useState("");

  const [saasData, setSaasData] = useState<SaasData | null>(null);
  const [appData, setAppData] = useState<AppData | null>(null);
  const [waitlistEntries, setWaitlistEntries] = useState<WaitlistEntry[]>([]);
  const [waitlistStats, setWaitlistStats] = useState<WaitlistStats | null>(null);
  const [stripeBalance, setStripeBalance] = useState<StripeBalance | null>(null);
  const [activityFeed, setActivityFeed] = useState<ActivityEvent[]>([]);
  const [webAnalytics, setWebAnalytics] = useState<WebAnalytics | null>(null);
  const [apiKeys, setApiKeys] = useState<{ key_hash: string; label: string; scope: string; last_used_at: string | null }[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [adminDark, setAdminDark] = useState(false);
  const [withdrawConfirm, setWithdrawConfirm] = useState(false);
  const [withdrawing, setWithdrawing] = useState(false);
  const [withdrawResult, setWithdrawResult] = useState<{ success: boolean; message: string } | null>(null);
  const [settingSchedule, setSettingSchedule] = useState(false);

  const logoSrc = `${import.meta.env.BASE_URL}images/p2p-logo.jpeg`;

  const fetchData = useCallback(async (jwt: string, silent = false) => {
    if (!silent) setLoading(true);
    else setRefreshing(true);
    try {
      const h = { Authorization: `Bearer ${jwt}`, "Content-Type": "application/json" };
      const [saasRes, appRes, waitlistRes, statsRes, balanceRes, activityRes, webRes, keysRes] = await Promise.all([
        fetch(`${API_BASE}/admin/saas`, { headers: h }),
        fetch(`${API_BASE}/admin/app`, { headers: h }),
        fetch(`${API_BASE}/stripe/waitlist?limit=200`, { headers: h }),
        fetch(`${API_BASE}/stripe/waitlist/stats`, { headers: h }),
        fetch(`${API_BASE}/admin/stripe-balance`, { headers: h }),
        fetch(`${API_BASE}/admin/activity`, { headers: h }),
        fetch(`${API_BASE}/admin/web-analytics`, { headers: h }),
        fetch(`${API_BASE}/admin/keys`, { headers: h }),
      ]);
      if (saasRes.ok) setSaasData(await saasRes.json());
      if (appRes.ok) setAppData(await appRes.json());
      if (waitlistRes.ok) { const d = await waitlistRes.json(); setWaitlistEntries(d.data || []); }
      if (statsRes.ok) setWaitlistStats(await statsRes.json());
      if (balanceRes.ok) setStripeBalance(await balanceRes.json());
      if (activityRes.ok) { const d = await activityRes.json(); setActivityFeed(d.events || []); }
      if (webRes.ok) setWebAnalytics(await webRes.json());
      if (keysRes.ok) { const d = await keysRes.json(); setApiKeys(d.keys || []); }
      setLastUpdated(new Date());
    } catch (err) {
      console.error("fetch error", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    if (!token || !loggedIn) return;
    const interval = setInterval(() => fetchData(token, true), 10000);
    return () => clearInterval(interval);
  }, [token, loggedIn, fetchData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    try {
      const res = await fetch(`${API_BASE}/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (res.ok && data.token) {
        setToken(data.token);
        setLoggedIn(true);
        fetchData(data.token);
      } else {
        setLoginError(data.error || "Invalid credentials");
      }
    } catch {
      setLoginError("Could not connect. Please try again.");
    }
  };

  const inputClass = isDark
    ? "bg-[#0d1117] border-white/10 text-white placeholder:text-gray-600 focus:border-[#FF6B00]/50"
    : "bg-gray-50 border-gray-200 text-gray-900 focus:border-[#FF6B00]/50";

  // ── LOGIN PAGE ─────────────────────────────────────────────────────────────
  if (!loggedIn) {
    return (
      <div className={`min-h-screen ${isDark ? "bg-[#060810]" : "bg-gray-50"} flex flex-col`}>
        <Navbar />
        <div className="flex-1 flex items-center justify-center px-4 pt-24 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            className={`w-full max-w-sm ${isDark ? "bg-[#0d1117] border-white/8" : "bg-white border-gray-200"} border rounded-2xl p-8 shadow-2xl`}
          >
            <div className="flex items-center gap-3 mb-8">
              <img src={logoSrc} alt="" className="w-10 h-10 rounded-full object-cover" />
              <div>
                <p className="text-xs text-[#FF6B00] font-bold tracking-widest uppercase">P2P FitTech AI</p>
                <p className={`text-sm font-bold ${isDark ? "text-white" : "text-gray-900"}`}>Founder Console</p>
              </div>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="relative">
                <User className="absolute left-3 top-3.5 w-4 h-4 text-gray-500" />
                <input
                  type="text" placeholder="Username" value={username} autoComplete="username"
                  onChange={(e) => setUsername(e.target.value)} required
                  className={`w-full border rounded-xl pl-10 pr-4 py-3 text-sm outline-none transition ${inputClass}`}
                />
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 w-4 h-4 text-gray-500" />
                <input
                  type="password" placeholder="Password" value={password} autoComplete="current-password"
                  onChange={(e) => setPassword(e.target.value)} required
                  className={`w-full border rounded-xl pl-10 pr-4 py-3 text-sm outline-none transition ${inputClass}`}
                />
              </div>
              <AnimatePresence>
                {loginError && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-400 text-xs flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5" /> {loginError}
                  </motion.p>
                )}
              </AnimatePresence>
              <button type="submit" className="w-full bg-[#FF6B00] hover:bg-[#FF7A10] text-white font-bold py-3 rounded-xl text-sm transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#FF6B00]/20">
                Sign In <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <p className={`text-center text-xs mt-6 ${isDark ? "text-gray-600" : "text-gray-400"}`}>
              Restricted access · Authorized personnel only
            </p>
          </motion.div>
        </div>
      </div>
    );
  }

  // ── COMPUTED METRICS ───────────────────────────────────────────────────────
  const totalRevCents = waitlistStats?.total_revenue_cents ?? 0;
  const oneMonthRevCents = waitlistStats?.one_month_revenue_cents ?? 0;
  const earlyRevCents = waitlistStats?.early_access_revenue_cents ?? 0;
  const twoYrRevCents = waitlistStats?.two_year_revenue_cents ?? 0;
  const paidOneMonth = waitlistStats?.paid_one_month ?? 0;
  const paidEarly = waitlistStats?.paid_early_access ?? 0;
  const paidTwoYr = waitlistStats?.paid_two_year ?? 0;
  const filteredEntries = waitlistEntries.filter(
    (e) =>
      !waitlistSearch ||
      e.email.toLowerCase().includes(waitlistSearch.toLowerCase()) ||
      e.tier.toLowerCase().includes(waitlistSearch.toLowerCase())
  );

  const C = adminDark ? {
    bg: "bg-[#03050a]",
    card: "bg-[#0a0f18]/90 border-white/[0.06]",
    cardHover: "hover:border-[#FF6B00]/30",
    stat: "bg-gradient-to-b from-[#0f1520] to-[#080d14] border-white/[0.08]",
    heading: "text-white",
    sub: "text-gray-400",
    muted: "text-gray-600",
    border: "border-white/[0.07]",
    tableBorder: "border-white/[0.04]",
    tableRow: "hover:bg-[#FF6B00]/[0.03]",
    tableText: "text-gray-200",
    chartBg: "#080d14",
    gridColor: "rgba(255,255,255,0.03)",
    axisColor: "#4b5563",
    modal: "bg-[#0a0f18]",
    modalBorder: "border-white/[0.08]",
    modalHeaderBorder: "border-white/[0.06]",
    modalFooter: "bg-[#060910] border-white/[0.05]",
    stickyBg: "bg-[#0a0f18]",
    divider: "text-white/15",
    btnBorder: "border-white/[0.08]",
    btnText: "text-gray-500",
    btnHover: "hover:text-white hover:border-white/20",
    inputSearch: "bg-white/[0.03] border border-white/[0.07] text-white placeholder-gray-700 focus:border-[#FF6B00]/40",
    theadText: "text-gray-700",
    badgePaid: "bg-green-500/10 text-green-400 border border-green-500/20",
    badgeGoodwill: "bg-blue-500/10 text-blue-400 border border-blue-500/20",
    tabInactive: "text-gray-600 hover:text-white hover:bg-white/[0.04]",
    consoleTitle: "text-white",
  } : {
    bg: "bg-gray-50",
    card: "bg-white border-gray-200",
    cardHover: "hover:border-[#FF6B00]/30",
    stat: "bg-gray-50 border-gray-200",
    heading: "text-gray-900",
    sub: "text-gray-500",
    muted: "text-gray-400",
    border: "border-gray-200",
    tableBorder: "border-gray-100",
    tableRow: "hover:bg-orange-50/60",
    tableText: "text-gray-700",
    chartBg: "#ffffff",
    gridColor: "rgba(0,0,0,0.05)",
    axisColor: "#9ca3af",
    modal: "bg-white",
    modalBorder: "border-gray-200",
    modalHeaderBorder: "border-gray-100",
    modalFooter: "bg-gray-50 border-gray-100",
    stickyBg: "bg-white",
    divider: "text-gray-300",
    btnBorder: "border-gray-200",
    btnText: "text-gray-500",
    btnHover: "hover:text-gray-900 hover:border-gray-400",
    inputSearch: "bg-white border border-gray-200 text-gray-900 placeholder-gray-400 focus:border-[#FF6B00]/40",
    theadText: "text-gray-500",
    badgePaid: "bg-green-50 text-green-700 border border-green-200",
    badgeGoodwill: "bg-blue-50 text-blue-600 border border-blue-200",
    tabInactive: "text-gray-500 hover:text-gray-900 hover:bg-gray-100",
    consoleTitle: "text-gray-900",
  };

  const chartGradient = (id: string) => (
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="5%" stopColor="#FF6B00" stopOpacity={0.3} />
        <stop offset="95%" stopColor="#FF6B00" stopOpacity={0} />
      </linearGradient>
    </defs>
  );

  // ── DASHBOARD ──────────────────────────────────────────────────────────────
  return (
    <div className={`min-h-screen ${C.bg} ${C.heading} font-sans`}>
      <Navbar />

      {/* ══ PURCHASE HISTORY MODAL ════════════════════════════════════════ */}
      <AnimatePresence>
        {showPurchaseModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4"
            style={{ backdropFilter: "blur(10px)", backgroundColor: "rgba(0,0,0,0.85)" }}
            onClick={(e) => { if (e.target === e.currentTarget) setShowPurchaseModal(false); }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              className={`w-full max-w-3xl ${C.modal} border ${C.modalBorder} rounded-2xl overflow-hidden shadow-2xl`}
              style={{ maxHeight: "80vh", display: "flex", flexDirection: "column" }}
            >
              {/* Modal Header */}
              <div className={`px-6 py-4 border-b ${C.modalHeaderBorder} flex items-center justify-between flex-shrink-0`}>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center">
                    <CreditCard className="w-4 h-4 text-blue-400" />
                  </div>
                  <div>
                    <h2 className={`text-sm font-bold ${C.heading}`}>Purchase History</h2>
                    <p className="text-xs text-gray-500">All Stripe charges · real-time</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {stripeBalance && (
                    <div className="text-right hidden sm:block">
                      <p className={`text-[10px] ${C.muted} uppercase tracking-widest`}>Total Charged</p>
                      <p className="text-sm font-black text-green-500">${stripeBalance.total_charged}</p>
                    </div>
                  )}
                  <button
                    onClick={() => setShowPurchaseModal(false)}
                    className={`w-8 h-8 rounded-lg ${adminDark ? "bg-white/5 hover:bg-white/10" : "bg-gray-100 hover:bg-gray-200"} flex items-center justify-center transition-colors`}
                  >
                    <span className={`${C.sub} text-sm font-bold`}>✕</span>
                  </button>
                </div>
              </div>

              {/* Charges Table */}
              <div className="overflow-y-auto flex-1">
                {stripeBalance?.recent_charges?.length ? (
                  <table className="w-full">
                    <thead className={`sticky top-0 ${C.stickyBg}`}>
                      <tr className={`border-b ${C.tableBorder} text-[10px] font-bold uppercase tracking-widest ${C.theadText}`}>
                        <th className="px-6 py-3 text-left">Customer</th>
                        <th className="px-6 py-3 text-left">Amount</th>
                        <th className="px-6 py-3 text-left">Status</th>
                        <th className="px-6 py-3 text-left hidden md:table-cell">Stripe Ref</th>
                        <th className="px-6 py-3 text-left hidden lg:table-cell">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stripeBalance.recent_charges.map((charge) => {
                        const matchingEntry = waitlistEntries.find(e => e.stripe_session_id?.includes(charge.id.slice(-8)));
                        const email = charge.email || matchingEntry?.email || "—";
                        return (
                          <tr key={charge.id} className={`border-b ${C.tableBorder} last:border-0 ${C.tableRow} transition-colors`}>
                            <td className="px-6 py-3.5">
                              <p className={`text-sm ${C.heading} font-medium`}>{email}</p>
                              {charge.description && <p className={`text-xs ${C.muted} truncate max-w-[160px]`}>{charge.description}</p>}
                            </td>
                            <td className="px-6 py-3.5">
                              <span className="text-sm font-black text-[#FF6B00]">${charge.amount}</span>
                              <span className={`text-xs ${C.muted} ml-1`}>{charge.currency}</span>
                            </td>
                            <td className="px-6 py-3.5">
                              <span className={`flex items-center gap-1.5 text-xs font-bold ${charge.paid ? "text-green-500" : "text-red-500"}`}>
                                {charge.paid ? <><CheckCircle className="w-3 h-3" /> Paid</> : <><AlertCircle className="w-3 h-3" /> Failed</>}
                              </span>
                            </td>
                            <td className="px-6 py-3.5 hidden md:table-cell">
                              <span className={`text-[10px] font-mono ${C.muted}`}>{charge.id.slice(0, 18)}…</span>
                            </td>
                            <td className="px-6 py-3.5 hidden lg:table-cell">
                              <span className={`text-xs ${C.sub}`}>
                                {new Date(charge.created).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                ) : (
                  <div className={`flex items-center justify-center h-40 ${C.muted} text-sm`}>
                    No charges found on this account yet
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              {stripeBalance && (
                <div className={`px-6 py-3 border-t ${C.modalFooter} flex items-center justify-between flex-shrink-0`}>
                  <p className={`text-xs ${C.muted}`}>{stripeBalance.recent_charges.length} charges shown</p>
                  <div className="flex items-center gap-4 text-xs">
                    <span className={C.sub}>Available: <span className="text-green-500 font-bold">${stripeBalance.available}</span></span>
                    <span className={C.sub}>Pending: <span className="text-yellow-500 font-bold">${stripeBalance.pending}</span></span>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="pt-20 pb-24 max-w-[1400px] mx-auto px-4 sm:px-6">

        {/* ══ LIVE CONSOLE HEADER ══════════════════════════════════════════ */}
        <div className={`${C.card} border rounded-2xl px-5 py-4 mb-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4`}>
          <div className="flex items-center gap-4">
            <img src={logoSrc} alt="" className="w-9 h-9 rounded-full object-cover ring-2 ring-[#FF6B00]/30" />
            <div className="flex items-center gap-3">
              <PulsingDot hex="#4ade80" />
              <span className="text-xs font-bold text-green-500 tracking-widest uppercase">Live</span>
              <span className={`${C.divider}`}>|</span>
              <span className={`text-sm font-bold ${C.consoleTitle}`}>P2P FitTech AI — Operations Console</span>
              <span className={`${C.divider} hidden sm:inline`}>|</span>
              <span className={`text-xs ${C.sub} hidden sm:inline`}>@{ADMIN_USER}</span>
            </div>
          </div>
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-5 text-right">
              <div>
                <p className={`text-[10px] ${C.muted} uppercase tracking-widest`}>Views</p>
                <p className="text-sm font-black text-blue-400">{webAnalytics?.total_page_views?.toLocaleString() ?? "—"}</p>
              </div>
              <div>
                <p className={`text-[10px] ${C.muted} uppercase tracking-widest`}>Waitlist</p>
                <p className={`text-sm font-black ${C.heading}`}>{waitlistStats?.total ?? "—"}</p>
              </div>
              <div>
                <p className={`text-[10px] ${C.muted} uppercase tracking-widest`}>Purchases</p>
                <p className="text-sm font-black text-[#FF6B00]">{waitlistStats?.paid_total ?? "—"}</p>
              </div>
              <div>
                <p className={`text-[10px] ${C.muted} uppercase tracking-widest`}>Revenue</p>
                <p className="text-sm font-black text-green-500">{fmtMoney(totalRevCents)}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {lastUpdated && (
                <span className={`text-[10px] ${C.muted} hidden md:block`}>
                  {lastUpdated.toLocaleTimeString()}
                </span>
              )}
              <button
                onClick={() => setAdminDark((d) => !d)}
                title={adminDark ? "Switch to light mode" : "Switch to dark mode"}
                className={`p-2 rounded-lg border ${C.btnBorder} ${C.btnText} ${C.btnHover} transition`}
              >
                {adminDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              </button>
              <button
                onClick={() => token && fetchData(token, true)}
                className={`p-2 rounded-lg border ${C.btnBorder} ${C.btnText} ${C.btnHover} transition`}
              >
                <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
              </button>
              <button
                onClick={() => { setLoggedIn(false); setToken(null); }}
                className={`p-2 rounded-lg border ${C.btnBorder} ${C.btnText} hover:text-red-500 hover:border-red-400/40 transition`}
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="flex flex-col items-center gap-3">
              <div className="w-8 h-8 border-2 border-[#FF6B00] border-t-transparent rounded-full animate-spin" />
              <p className="text-gray-500 text-sm">Loading console data…</p>
            </div>
          </div>
        ) : (
          <>
            {/* ══ KPI ROW ════════════════════════════════════════════════════ */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
              {[
                {
                  icon: <DollarSign className="w-5 h-5" />,
                  label: "Total Revenue",
                  value: fmtMoney(totalRevCents),
                  sub: `${waitlistStats?.paid_total ?? 0} paid members`,
                  color: "text-green-400",
                  accent: "border-green-500/20",
                  glow: "shadow-green-500/5",
                },
                {
                  icon: <Zap className="w-5 h-5" />,
                  label: "1 Month",
                  value: paidOneMonth.toString(),
                  sub: `${fmtMoney(oneMonthRevCents)} collected`,
                  color: "text-blue-400",
                  accent: "border-blue-500/20",
                  glow: "shadow-blue-500/5",
                },
                {
                  icon: <Zap className="w-5 h-5" />,
                  label: "Early Access",
                  value: paidEarly.toString(),
                  sub: `${fmtMoney(earlyRevCents)} collected`,
                  color: "text-[#FF6B00]",
                  accent: "border-[#FF6B00]/20",
                  glow: "shadow-[#FF6B00]/5",
                },
                {
                  icon: <Award className="w-5 h-5" />,
                  label: "2-Year Access",
                  value: paidTwoYr.toString(),
                  sub: `${fmtMoney(twoYrRevCents)} collected`,
                  color: "text-orange-300",
                  accent: "border-orange-400/20",
                  glow: "shadow-orange-400/5",
                },
                {
                  icon: <CreditCard className="w-5 h-5" />,
                  label: "Stripe Balance",
                  value: stripeBalance ? `$${stripeBalance.available}` : "—",
                  sub: stripeBalance ? `+$${stripeBalance.pending} pending` : "Fetching…",
                  color: "text-blue-400",
                  accent: "border-blue-500/20",
                  glow: "shadow-blue-500/5",
                  clickable: true,
                },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  onClick={(kpi as any).clickable ? () => setShowPurchaseModal(true) : undefined}
                  className={`relative overflow-hidden ${C.stat} border ${kpi.accent} rounded-2xl p-5 shadow-xl ${kpi.glow} transition-all duration-200 ${(kpi as any).clickable ? "cursor-pointer hover:border-blue-400/40 hover:shadow-blue-500/10" : "hover:border-white/[0.12]"}`}
                >
                  {/* Accent top bar */}
                  <div className={`absolute top-0 left-0 right-0 h-[2px] ${kpi.color.replace("text-", "bg-")} opacity-60`} />
                  {/* Subtle glow orb */}
                  <div className={`absolute -top-8 -right-8 w-20 h-20 ${kpi.color.replace("text-", "bg-")} opacity-[0.07] blur-2xl rounded-full pointer-events-none`} />
                  <div className="relative">
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-gray-600">{kpi.label}</p>
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${kpi.color.replace("text-", "bg-")}/10 ${kpi.color}`}>{kpi.icon}</div>
                    </div>
                    <p className={`text-4xl font-black ${kpi.color} mb-1.5 tracking-tight`}>{kpi.value}</p>
                    <p className="text-xs text-gray-600 font-medium">{kpi.sub}</p>
                    {(kpi as any).clickable && <p className="text-[10px] text-blue-400/60 mt-2 flex items-center gap-1"><ExternalLink className="w-2.5 h-2.5" /> View purchase history</p>}
                  </div>
                </div>
              ))}
            </div>

            {/* ══ MAIN GRID: REVENUE CHART + ACTIVITY FEED ═══════════════════ */}
            <div className="grid lg:grid-cols-3 gap-5 mb-5">
              {/* Revenue chart */}
              <div className={`lg:col-span-2 ${C.card} border rounded-2xl p-6`}>
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h2 className={`text-base font-bold ${C.heading}`}>Revenue Over Time</h2>
                    <p className={`text-xs ${C.muted} mt-0.5`}>Monthly subscription revenue from all plans</p>
                  </div>
                  <span className="flex items-center gap-1.5 text-xs text-gray-600">
                    <span className="w-2 h-2 rounded-full bg-[#FF6B00]" /> Revenue
                    <span className="w-2 h-2 rounded-full bg-[#FFB347] ml-2" /> Subscriptions
                  </span>
                </div>
                {saasData?.revenue_over_time?.length ? (
                  <div className="revenue-chart">
                    <ResponsiveContainer width="100%" height={240}>
                      <AreaChart data={saasData.revenue_over_time} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                        {chartGradient("revGrad")}
                        <CartesianGrid strokeDasharray="3 3" stroke={C.gridColor} />
                        <XAxis dataKey="month" tick={{ fill: C.axisColor, fontSize: 11 }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fill: C.axisColor, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}`} />
                        <Tooltip
                          contentStyle={{ backgroundColor: C.chartBg, border: `1px solid rgba(255,107,0,0.2)`, borderRadius: 10, color: adminDark ? "#f9fafb" : "#111827" }}
                          formatter={(v: number, n: string) => [n === "revenue" ? `$${v.toFixed(2)}` : v, n === "revenue" ? "Revenue" : "Subscriptions"]}
                        />
                        <Area
                          type="monotone"
                          dataKey="revenue"
                          stroke="#FF6B00"
                          strokeWidth={2.5}
                          fill="url(#revGrad)"
                          dot={(props: any) => {
                            const isLast = props.index === saasData.revenue_over_time.length - 1;
                            if (!isLast) return <g key={props.index} />;
                            return (
                              <g key={props.index}>
                                <circle
                                  cx={props.cx} cy={props.cy} r={10}
                                  fill="#FF6B00" opacity={0.25}
                                  style={{ animation: "chart-dot-ping 1.8s ease-out infinite" }}
                                />
                                <circle
                                  cx={props.cx} cy={props.cy} r={10}
                                  fill="#FF6B00" opacity={0.12}
                                  style={{ animation: "chart-dot-ping 1.8s ease-out infinite 0.4s" }}
                                />
                                <circle cx={props.cx} cy={props.cy} r={4} fill="#FF6B00" />
                                <circle cx={props.cx} cy={props.cy} r={2} fill="#fff" />
                              </g>
                            );
                          }}
                          activeDot={{ r: 6, fill: "#FF6B00", stroke: "rgba(255,107,0,0.3)", strokeWidth: 4 }}
                        />
                        <Area type="monotone" dataKey="subscriptions" stroke="#FFB347" strokeWidth={1.5} fill="none" strokeDasharray="4 2" dot={false} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-60 text-gray-600 text-sm">
                    No revenue data yet — first purchase will populate this chart
                  </div>
                )}
              </div>

              {/* Live Activity Feed */}
              <div className={`${C.card} border rounded-2xl flex flex-col`}>
                <div className={`px-5 py-4 border-b ${C.tableBorder} flex items-center justify-between`}>
                  <div className="flex items-center gap-2">
                    <PulsingDot hex="#4ade80" />
                    <h2 className={`text-sm font-bold ${C.heading}`}>Live Activity</h2>
                  </div>
                  <span className="text-[10px] text-gray-600">Auto-updates every 10s</span>
                </div>
                <div className="flex-1 overflow-y-auto px-5 py-2" style={{ maxHeight: 280 }}>
                  {activityFeed.length ? (
                    activityFeed.map((ev, i) => <ActivityRow key={i} ev={ev} />)
                  ) : (
                    <div className="flex items-center justify-center h-32 text-gray-600 text-xs text-center">
                      Activity will appear here as visitors arrive and purchases come in
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* ══ PLAN BREAKDOWN DONUT + TRAINER LEADERBOARD ════════════════════ */}
            <div className="grid lg:grid-cols-2 gap-5 mb-5">
              {/* Plan Breakdown Donut */}
              <div className={`${C.card} border rounded-2xl p-6`}>
                <div className="flex items-center gap-2 mb-5">
                  <Activity className="w-4 h-4 text-[#FF6B00]" />
                  <h2 className={`text-sm font-bold ${C.heading}`}>Member Breakdown</h2>
                  <span className={`ml-auto text-[10px] ${C.muted}`}>{waitlistStats?.total ?? 0} total members</span>
                </div>
                {waitlistStats ? (
                  <div className="flex items-center gap-6">
                    <div className="flex-shrink-0 relative">
                      <ResponsiveContainer width={140} height={140}>
                        <PieChart>
                          <Pie
                            data={[
                              { name: "1 Month", value: Math.max(waitlistStats.paid_one_month, 0), color: "#60a5fa" },
                              { name: "Early Access", value: Math.max(waitlistStats.paid_early_access, 0), color: "#FF6B00" },
                              { name: "2-Year Access", value: Math.max(waitlistStats.paid_two_year, 0), color: "#FFB347" },
                              { name: "Pending", value: Math.max(waitlistStats.total - waitlistStats.paid_total, 0), color: "#1e2533" },
                            ].filter((d) => d.value > 0)}
                            cx="50%"
                            cy="50%"
                            innerRadius={42}
                            outerRadius={62}
                            dataKey="value"
                            startAngle={90}
                            endAngle={-270}
                            strokeWidth={0}
                          >
                            {[
                              { name: "1 Month", value: Math.max(waitlistStats.paid_one_month, 0), color: "#60a5fa" },
                              { name: "Early Access", value: Math.max(waitlistStats.paid_early_access, 0), color: "#FF6B00" },
                              { name: "2-Year Access", value: Math.max(waitlistStats.paid_two_year, 0), color: "#FFB347" },
                              { name: "Pending", value: Math.max(waitlistStats.total - waitlistStats.paid_total, 0), color: "#1e2533" },
                            ].filter((d) => d.value > 0).map((entry, i) => (
                              <Cell key={i} fill={entry.color} stroke="none" />
                            ))}
                          </Pie>
                        </PieChart>
                      </ResponsiveContainer>
                      {/* Center label */}
                      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                        <p className="text-xl font-black text-white">{waitlistStats.paid_total}</p>
                        <p className="text-[10px] text-gray-600">paid</p>
                      </div>
                    </div>
                    <div className="space-y-3 flex-1">
                      {[
                        { label: "Early Access", value: waitlistStats.paid_early_access, color: "#FF6B00", rev: fmtMoney(waitlistStats.early_access_revenue_cents) },
                        { label: "2-Year Access", value: waitlistStats.paid_two_year, color: "#FFB347", rev: fmtMoney(waitlistStats.two_year_revenue_cents) },
                        { label: "Pending / Free", value: waitlistStats.total - waitlistStats.paid_total, color: "#374151", rev: "—" },
                      ].map((item) => (
                        <div key={item.label} className="flex items-center gap-3">
                          <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-semibold text-gray-300 truncate">{item.label}</p>
                            <p className="text-[10px] text-gray-600">{item.rev}</p>
                          </div>
                          <span className="text-sm font-black text-white">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-36 text-gray-600 text-sm">Loading…</div>
                )}
              </div>

              {/* Top Trainers Leaderboard */}
              <div className={`${C.card} border rounded-2xl p-6`}>
                <div className="flex items-center gap-2 mb-5">
                  <Award className="w-4 h-4 text-[#FF6B00]" />
                  <h2 className={`text-sm font-bold ${C.heading}`}>AI Trainer Leaderboard</h2>
                  <span className={`ml-auto text-[10px] ${C.muted}`}>App activity</span>
                </div>
                {appData?.trainer_leaderboard?.length ? (
                  <div className="space-y-3">
                    {appData.trainer_leaderboard.slice(0, 5).map((t, i) => {
                      const maxWorkouts = appData.trainer_leaderboard[0]?.workouts ?? 1;
                      const pct = Math.round((t.workouts / maxWorkouts) * 100);
                      return (
                        <div key={t.name}>
                          <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center gap-2">
                              <span className={`text-xs font-black w-4 ${i === 0 ? "text-[#FF6B00]" : "text-gray-600"}`}>#{i + 1}</span>
                              <span className="text-sm text-gray-300">{t.name}</span>
                            </div>
                            <div className="flex items-center gap-3 text-xs">
                              <span className="text-[#FF6B00] font-bold">{t.workouts} workouts</span>
                              <span className="text-gray-600 hidden sm:inline">{t.avg_duration_minutes}m avg</span>
                            </div>
                          </div>
                          <div className="h-1 rounded-full bg-white/5">
                            <div
                              className="h-full rounded-full transition-all duration-700"
                              style={{ width: `${pct}%`, backgroundColor: i === 0 ? "#FF6B00" : i === 1 ? "#FFB347" : "#374151" }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-36 text-center gap-3">
                    <Dumbbell className="w-8 h-8 text-gray-700" />
                    <p className="text-gray-600 text-xs max-w-[200px]">Trainer data appears once the mobile app is live and sending events</p>
                  </div>
                )}
              </div>
            </div>

            {/* ══ CUSTOMER PURCHASE TABLE ═════════════════════════════════════ */}
            <div className={`${C.card} border rounded-2xl overflow-hidden mb-5`}>
              <div className={`px-6 py-4 border-b ${C.tableBorder} flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3`}>
                <div>
                  <h2 className={`text-base font-bold ${C.heading}`}>Customer Ledger</h2>
                  <p className={`text-xs ${C.sub} mt-0.5`}>{waitlistEntries.length} total records · all plans and statuses</p>
                </div>
                <div className="relative">
                  <Search className={`absolute left-3 top-2.5 w-3.5 h-3.5 ${C.sub}`} />
                  <input
                    type="text"
                    placeholder="Filter by email or plan…"
                    value={waitlistSearch}
                    onChange={(e) => setWaitlistSearch(e.target.value)}
                    className={`${C.inputSearch} text-xs rounded-xl pl-9 pr-4 py-2.5 w-64 outline-none transition`}
                  />
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className={`border-b ${C.tableBorder} text-[10px] font-bold uppercase tracking-widest ${C.theadText}`}>
                      <th className="px-6 py-3 text-left">Email</th>
                      <th className="px-6 py-3 text-left hidden sm:table-cell">Phone</th>
                      <th className="px-6 py-3 text-left">Plan</th>
                      <th className="px-6 py-3 text-left">Amount</th>
                      <th className="px-6 py-3 text-left">Status</th>
                      <th className="px-6 py-3 text-left hidden lg:table-cell">Stripe Ref</th>
                      <th className="px-6 py-3 text-left hidden md:table-cell">Date Joined</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredEntries.length ? filteredEntries.map((entry) => (
                      <tr key={entry.id} className={`border-b ${C.tableBorder} last:border-0 ${C.tableRow} transition-colors`}>
                        <td className="px-6 py-3.5">
                          <span className={`text-sm font-medium ${C.heading}`}>{entry.email}</span>
                        </td>
                        <td className="px-6 py-3.5 hidden sm:table-cell">
                          <span className="text-sm text-gray-500 font-mono">{entry.phone || <span className="text-gray-700 text-xs">—</span>}</span>
                        </td>
                        <td className="px-6 py-3.5">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            entry.tier === "two_year"
                              ? (adminDark ? "bg-orange-500/10 text-orange-300 border border-orange-500/20" : "bg-orange-100 text-orange-600 border border-orange-200")
                              : (adminDark ? "bg-[#FF6B00]/10 text-[#FF6B00] border border-[#FF6B00]/20" : "bg-orange-50 text-[#FF6B00] border border-[#FF6B00]/25")
                          }`}>
                            {formatPlan(entry.tier)}
                          </span>
                        </td>
                        <td className="px-6 py-3.5">
                          <span className="text-sm font-black text-[#FF6B00]">
                            {entry.tier === "one_month" ? "$1.99" : entry.tier === "early_access" ? "$4.99" : entry.tier === "two_year" ? "$44.99" : "—"}
                          </span>
                        </td>
                        <td className="px-6 py-3.5">
                          <div className="flex flex-col gap-1">
                            <span className={`flex items-center gap-1.5 text-xs font-bold ${
                              entry.payment_status === "paid" ? "text-green-500" : "text-yellow-500"
                            }`}>
                              {entry.payment_status === "paid"
                                ? <><CheckCircle className="w-3 h-3" /> Paid</>
                                : <><Clock className="w-3 h-3" /> Pending</>}
                            </span>
                            {entry.stripe_session_id === "manual_early_access" && (
                              <span className={`text-[9px] ${C.badgeGoodwill} px-1.5 py-0.5 rounded-full w-fit`}>
                                goodwill
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-3.5 hidden lg:table-cell">
                          {entry.stripe_session_id ? (
                            <span className={`text-[10px] font-mono ${C.muted} truncate max-w-[120px] block`}>
                              {entry.stripe_session_id.slice(0, 20)}…
                            </span>
                          ) : (
                            <span className={`${C.muted} text-xs`}>—</span>
                          )}
                        </td>
                        <td className="px-6 py-3.5 hidden md:table-cell">
                          <span className="text-xs text-gray-500">
                            {new Date(entry.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                            <span className="text-gray-700 ml-1.5">
                              {new Date(entry.created_at).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}
                            </span>
                          </span>
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan={6} className="px-6 py-12 text-center text-gray-600 text-sm">
                          {waitlistSearch ? "No results match your filter" : "No waitlist entries yet — your first signups will appear here"}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* ══ BOTTOM ROW: ANALYTICS + WAITLIST + STRIPE ═══════════════════ */}
            <div className="grid lg:grid-cols-3 gap-5 mb-5">
              {/* Website Analytics */}
              <div className={`${C.card} border rounded-2xl p-6`}>
                <div className="flex items-center gap-2 mb-4">
                  <Globe className="w-4 h-4 text-blue-400" />
                  <h2 className={`text-sm font-bold ${C.heading}`}>Website Analytics</h2>
                </div>
                <div className="space-y-3">
                  {[
                    { label: "Daily Views", value: webAnalytics?.today_views?.toLocaleString() ?? "0", sub: `${webAnalytics?.total_page_views?.toLocaleString() ?? "0"} total`, icon: <Eye className="w-3.5 h-3.5" />, color: "text-blue-400" },
                    { label: "Daily Signups", value: webAnalytics?.today_signups?.toLocaleString() ?? "0", sub: null, icon: <Activity className="w-3.5 h-3.5" />, color: "text-green-400" },
                    { label: "Daily Purchases", value: webAnalytics?.today_purchases?.toLocaleString() ?? "0", sub: null, icon: <MousePointerClick className="w-3.5 h-3.5" />, color: "text-[#FF6B00]" },
                    { label: "Daily Conversion", value: `${webAnalytics?.today_conversion_rate ?? "0.0"}%`, sub: `${webAnalytics?.conversion_rate ?? "0.0"}% all-time`, icon: <TrendingUp className="w-3.5 h-3.5" />, color: "text-yellow-500" },
                  ].map((row) => (
                    <div key={row.label} className={`flex items-center justify-between py-2 border-b ${C.tableBorder} last:border-0`}>
                      <div className={`flex items-center gap-2 text-xs ${C.sub}`}>
                        <span className={row.color}>{row.icon}</span>
                        <div>
                          <div>{row.label}</div>
                          {row.sub && <div className={`text-[10px] ${C.muted}`}>{row.sub}</div>}
                        </div>
                      </div>
                      <span className={`text-sm font-black ${row.color}`}>{row.value}</span>
                    </div>
                  ))}
                </div>
                {webAnalytics?.by_page?.length ? (
                  <div className={`mt-4 pt-4 border-t ${C.tableBorder}`}>
                    <p className={`text-[10px] ${C.muted} uppercase tracking-widest mb-2`}>Top Pages</p>
                    {webAnalytics.by_page.map((p) => (
                      <div key={p.page} className="flex items-center justify-between text-xs py-1">
                        <span className={`${C.sub} truncate`}>{p.page || "/"}</span>
                        <span className={`${C.heading} font-bold`}>{p.views}</span>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>

              {/* Waitlist Panel */}
              <div className={`${C.card} border rounded-2xl p-6`}>
                <div className="flex items-center gap-2 mb-4">
                  <Users className="w-4 h-4 text-[#FF6B00]" />
                  <h2 className={`text-sm font-bold ${C.heading}`}>Waitlist</h2>
                  <span className="ml-auto flex items-center gap-1">
                    <PulsingDot hex="#FF6B00" />
                    <span className="text-[10px] text-[#FF6B00]">Live</span>
                  </span>
                </div>
                <div className="space-y-3 mb-5">
                  {[
                    { label: "Total Members", value: waitlistStats?.total ?? 0, color: C.heading },
                    { label: "1 Month", value: waitlistStats?.one_month ?? 0, color: "text-blue-500" },
                    { label: "Early Access", value: waitlistStats?.early_access ?? 0, color: "text-[#FF6B00]" },
                    { label: "2-Year Access", value: waitlistStats?.two_year ?? 0, color: "text-orange-500" },
                    { label: "Paid", value: waitlistStats?.paid_total ?? 0, color: "text-green-500" },
                  ].map((row) => (
                    <div key={row.label} className={`flex items-center justify-between py-2 border-b ${C.tableBorder} last:border-0`}>
                      <span className={`text-xs ${C.sub}`}>{row.label}</span>
                      <span className={`text-lg font-black ${row.color}`}>{row.value}</span>
                    </div>
                  ))}
                </div>
                <div>
                  <p className={`text-[10px] ${C.muted} uppercase tracking-widest mb-2`}>Latest Signups</p>
                  {waitlistEntries.slice(0, 4).map((e) => (
                    <div key={e.id} className={`flex items-center justify-between py-1.5 border-b ${C.tableBorder} last:border-0`}>
                      <span className={`text-xs ${C.sub} truncate max-w-[160px]`}>{e.email}</span>
                      <div className="flex items-center gap-2">
                        {e.payment_status === "paid" && <span className={`text-[9px] ${C.badgePaid} px-1.5 py-0.5 rounded-full`}>paid</span>}
                        <span className={`text-[10px] ${C.muted}`}>{timeAgo(e.created_at)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stripe Status */}
              <div className={`${C.card} border rounded-2xl p-6`}>
                <div className="flex items-center gap-2 mb-4">
                  <ShieldCheck className="w-4 h-4 text-green-500" />
                  <h2 className={`text-sm font-bold ${C.heading}`}>Stripe Status</h2>
                  {stripeBalance ? (
                    <span className="ml-auto flex items-center gap-1 text-[10px] text-green-400 bg-green-500/10 border border-green-500/20 px-2 py-0.5 rounded-full">
                      <CheckCircle className="w-2.5 h-2.5" /> Connected
                    </span>
                  ) : (
                    <span className="ml-auto flex items-center gap-1 text-[10px] text-yellow-400">
                      <AlertCircle className="w-3 h-3" /> Checking…
                    </span>
                  )}
                </div>

                <div className="space-y-3">
                  <button
                    onClick={() => setShowPurchaseModal(true)}
                    className={`w-full text-left rounded-xl p-4 ${C.stat} border border-green-500/15 hover:border-green-500/30 transition-all group`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <p className={`text-[10px] ${C.sub} uppercase tracking-widest`}>Available Balance</p>
                      <ExternalLink className={`w-3 h-3 ${C.muted} group-hover:text-green-500 transition-colors`} />
                    </div>
                    <p className="text-2xl font-black text-green-500">
                      {stripeBalance ? `$${stripeBalance.available}` : "—"}
                    </p>
                    <p className={`text-[10px] ${C.muted} mt-0.5`}>{stripeBalance?.currency ?? ""} · Click for purchase history</p>
                  </button>
                  <div className={`rounded-xl p-4 ${C.stat} border border-yellow-500/15`}>
                    <p className={`text-[10px] ${C.sub} uppercase tracking-widest mb-1`}>Pending Payout</p>
                    <p className="text-xl font-black text-yellow-500">
                      {stripeBalance ? `$${stripeBalance.pending}` : "—"}
                    </p>
                    <p className={`text-[10px] ${C.muted} mt-0.5`}>Processing within 2–7 days</p>
                  </div>

                  {/* Payout Schedule Control */}
                  {(() => {
                    const schedule = stripeBalance?.payout_schedule;
                    const isManual = !schedule || schedule.interval === "manual";
                    return (
                      <div className={`rounded-xl p-4 ${C.stat} border ${isManual ? "border-green-500/25" : "border-red-500/35"}`}>
                        <div className="flex items-start justify-between gap-3 mb-3">
                          <div>
                            <p className={`text-[10px] ${C.sub} uppercase tracking-widest mb-0.5`}>Auto-Payout</p>
                            <p className={`text-sm font-bold ${isManual ? "text-green-400" : "text-red-400"}`}>
                              {isManual ? "OFF — Manual Only" : `ON — ${schedule?.interval ?? "auto"}`}
                            </p>
                            <p className={`text-[10px] ${C.muted} mt-0.5`}>
                              {isManual
                                ? "Funds stay in Stripe until you withdraw"
                                : "Stripe is auto-disbursing to your bank — turn this off!"}
                            </p>
                          </div>
                          <span className={`shrink-0 text-lg ${isManual ? "text-green-400" : "text-red-400"}`}>
                            {isManual ? "✓" : "⚠"}
                          </span>
                        </div>
                        {!isManual && (
                          <a
                            href="https://dashboard.stripe.com/settings/payouts"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block w-full text-center py-2.5 rounded-lg bg-[#FF6B00] text-white text-[11px] font-bold uppercase tracking-wider hover:bg-[#e55e00] transition-all"
                          >
                            Set to Manual in Stripe Dashboard →
                          </a>
                        )}
                        {isManual && (
                          <a
                            href="https://dashboard.stripe.com/settings/payouts"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`block w-full text-center py-2 rounded-lg border border-green-500/20 text-green-500/60 text-[10px] uppercase tracking-wider hover:bg-green-500/5 transition-all`}
                          >
                            Manage in Stripe Dashboard
                          </a>
                        )}
                      </div>
                    );
                  })()}

                  {/* Withdraw Button */}
                  {withdrawResult ? (
                    <div className={`rounded-xl p-4 border ${withdrawResult.success ? "border-green-500/30 bg-green-500/5" : "border-red-500/30 bg-red-500/5"}`}>
                      <p className={`text-xs font-bold mb-1 ${withdrawResult.success ? "text-green-400" : "text-red-400"}`}>
                        {withdrawResult.success ? "✓ Withdrawal Initiated" : "✗ Withdrawal Failed"}
                      </p>
                      <p className={`text-[11px] ${C.muted}`}>{withdrawResult.message}</p>
                      <button onClick={() => setWithdrawResult(null)} className={`mt-2 text-[10px] ${C.muted} underline`}>Dismiss</button>
                    </div>
                  ) : withdrawConfirm ? (
                    <div className="rounded-xl p-4 border border-[#FF6B00]/30 bg-[#FF6B00]/5">
                      <p className="text-xs font-bold text-[#FF6B00] mb-1">Confirm Withdrawal</p>
                      <p className={`text-[11px] ${C.muted} mb-3`}>
                        This will send <span className="text-white font-bold">${stripeBalance?.available ?? "—"}</span> to your connected bank account. Arrives in 2–5 business days.
                      </p>
                      <div className="flex gap-2">
                        <button
                          onClick={async () => {
                            setWithdrawing(true);
                            try {
                              const res = await fetch(`${API_BASE}/admin/withdraw`, {
                                method: "POST",
                                headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
                              });
                              const data = await res.json();
                              if (res.ok && data.success) {
                                setWithdrawResult({ success: true, message: `$${data.amount} queued · arrives ${new Date(data.arrival_date).toLocaleDateString("en-US", { month: "short", day: "numeric" })} · Payout ID: ${data.payout_id}` });
                              } else {
                                setWithdrawResult({ success: false, message: data.error || "Unknown error" });
                              }
                            } catch {
                              setWithdrawResult({ success: false, message: "Network error — try again" });
                            } finally {
                              setWithdrawing(false);
                              setWithdrawConfirm(false);
                            }
                          }}
                          disabled={withdrawing}
                          className="flex-1 py-2 rounded-lg bg-[#FF6B00] text-white text-xs font-bold hover:bg-[#e55e00] transition disabled:opacity-50"
                        >
                          {withdrawing ? "Processing…" : "Confirm Withdraw"}
                        </button>
                        <button
                          onClick={() => setWithdrawConfirm(false)}
                          className={`flex-1 py-2 rounded-lg border ${C.btnBorder} ${C.btnText} text-xs font-bold transition`}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (() => {
                    const hasAvailable = stripeBalance && parseFloat(stripeBalance.available) > 0;
                    const hasPending = stripeBalance && parseFloat(stripeBalance.pending) > 0;
                    return (
                      <div className="space-y-2">
                        <button
                          onClick={() => { if (hasAvailable) setWithdrawConfirm(true); }}
                          className={`w-full py-3 rounded-xl text-xs font-bold uppercase tracking-wider border ${
                            hasAvailable
                              ? "withdraw-ready border-[#FF6B00] bg-[#FF6B00]/15 text-[#FF6B00] cursor-pointer"
                              : "border-[#FF6B00]/60 bg-[#FF6B00]/8 text-[#FF6B00]/70 cursor-default"
                          }`}
                        >
                          {hasAvailable
                            ? `💸 Withdraw $${stripeBalance!.available} Now`
                            : "Withdraw Available Funds"}
                        </button>
                        {!hasAvailable && hasPending && (
                          <p className="text-center text-[10px] text-gray-500">
                            <span className="text-yellow-500 font-bold">${stripeBalance!.pending}</span> clearing — available in ~2 days
                          </p>
                        )}
                        {!hasAvailable && !hasPending && (
                          <p className="text-center text-[10px] text-gray-500">No funds available to withdraw yet</p>
                        )}
                      </div>
                    );
                  })()}

                  <div className="space-y-2">
                    {[
                      { label: "$1.99 plan (1 month)", sub: `${paidOneMonth} purchases · ${fmtMoney(oneMonthRevCents)}` },
                      { label: "$4.99 plan (early access)", sub: `${paidEarly} purchases · ${fmtMoney(earlyRevCents)}` },
                      { label: "$44.99 plan (2-year access)", sub: `${paidTwoYr} purchases · ${fmtMoney(twoYrRevCents)}` },
                    ].map((row) => (
                      <div key={row.label} className={`flex flex-col py-2 border-b ${C.tableBorder} last:border-0`}>
                        <span className={`text-xs ${C.sub}`}>{row.label}</span>
                        <span className="text-xs text-[#FF6B00] font-bold">{row.sub}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* ══ ADVANCED ANALYTICS TOGGLE ════════════════════════════════════ */}
            <div className={`${C.card} border rounded-2xl overflow-hidden`}>
              <button
                onClick={() => setShowAdvanced((v) => !v)}
                className={`w-full flex items-center justify-between px-6 py-4 ${adminDark ? "hover:bg-white/[0.02]" : "hover:bg-gray-50"} transition-colors`}
              >
                <div className="flex items-center gap-3">
                  <BarChart2 className={`w-4 h-4 ${C.muted}`} />
                  <span className={`text-sm font-bold ${C.heading}`}>Advanced Analytics</span>
                  <span className={`text-xs ${C.muted}`}>Web Intelligence · App Analytics · API Keys</span>
                </div>
                {showAdvanced ? <ChevronUp className={`w-4 h-4 ${C.muted}`} /> : <ChevronDown className={`w-4 h-4 ${C.muted}`} />}
              </button>

              <AnimatePresence>
                {showAdvanced && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className={`border-t ${C.tableBorder}`}>
                      {/* Sub-tabs */}
                      <div className={`flex gap-1 p-4 border-b ${C.tableBorder}`}>
                        {(["saas", "app", "keys"] as const).map((tab) => (
                          <button
                            key={tab}
                            onClick={() => setAdvancedTab(tab)}
                            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                              advancedTab === tab
                                ? "bg-[#FF6B00] text-white"
                                : C.tabInactive
                            }`}
                          >
                            {tab === "saas" ? "Web Intelligence" : tab === "app" ? "App Analytics" : "API Keys"}
                          </button>
                        ))}
                      </div>

                      <div className="p-6">
                        {/* SaaS Layer */}
                        {advancedTab === "saas" && (
                          <div className="space-y-6">
                            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                              {[
                                {
                                  label: "Total Revenue",
                                  value: saasData?.stats.total_revenue ? `$${parseFloat(saasData.stats.total_revenue).toLocaleString("en-US", { minimumFractionDigits: 2 })}` : fmtMoney(totalRevCents),
                                  sub: "All paid waitlist members",
                                  icon: <DollarSign className="w-4 h-4" />,
                                  color: "text-green-400",
                                },
                                {
                                  label: "Paid Members",
                                  value: saasData?.stats.total_subscriptions?.toString() ?? waitlistStats?.paid_total?.toString() ?? "—",
                                  sub: "Confirmed purchases",
                                  icon: <Users className="w-4 h-4" />,
                                  color: "text-[#FF6B00]",
                                },
                                {
                                  label: "Revenue This Month",
                                  value: saasData ? `$${parseFloat(saasData.stats.revenue_this_month).toLocaleString("en-US", { minimumFractionDigits: 2 })}` : "—",
                                  sub: new Date().toLocaleString("en-US", { month: "long", year: "numeric" }),
                                  icon: <Award className="w-4 h-4" />,
                                  color: C.heading,
                                },
                              ].map((s) => (
                                <div key={s.label} className={`${C.stat} border rounded-xl p-4`}>
                                  <div className="flex items-center justify-between mb-2">
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-600">{s.label}</p>
                                    <div className="text-[#FF6B00]">{s.icon}</div>
                                  </div>
                                  <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
                                  {s.sub && <p className={`text-[10px] ${C.muted} mt-1`}>{s.sub}</p>}
                                </div>
                              ))}
                            </div>
                            {saasData?.revenue_by_plan?.length ? (
                              <div>
                                <h3 className={`text-sm font-bold ${C.heading} mb-3`}>Revenue by Plan</h3>
                                <div className="space-y-3">
                                  {saasData.revenue_by_plan.map((row) => {
                                    const max = Math.max(...saasData.revenue_by_plan.map((r) => parseFloat(r.revenue)));
                                    const pct = max > 0 ? Math.round((parseFloat(row.revenue) / max) * 100) : 0;
                                    const perUnit = (parseFloat(row.revenue) / row.count).toFixed(2);
                                    return (
                                      <div key={row.plan}>
                                        <div className="flex justify-between text-xs mb-1">
                                          <span className={C.sub}>{row.plan}</span>
                                          <span className="text-[#FF6B00] font-bold">
                                            {row.count > 1
                                              ? `${row.count} × $${perUnit} = $${parseFloat(row.revenue).toFixed(2)}`
                                              : `$${parseFloat(row.revenue).toFixed(2)}`}
                                          </span>
                                        </div>
                                        <div className={`h-1.5 rounded-full ${adminDark ? "bg-white/5" : "bg-gray-200"}`}>
                                          <div className="h-full rounded-full bg-[#FF6B00] shadow-[0_0_8px_rgba(255,107,0,0.4)] transition-all duration-700" style={{ width: `${pct}%` }} />
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>
                            ) : null}
                          </div>
                        )}

                        {/* App Layer */}
                        {advancedTab === "app" && (
                          <div className="space-y-6">

                            {/* App Store Intelligence */}
                            <div>
                              <div className="flex items-center gap-2 mb-3">
                                <Smartphone className="w-3.5 h-3.5 text-blue-400" />
                                <h3 className={`text-xs font-bold uppercase tracking-widest ${C.heading}`}>App Store Intelligence</h3>
                                <span className="ml-auto text-[10px] text-blue-400/60 border border-blue-500/20 px-2 py-0.5 rounded-full">Integration Ready</span>
                              </div>
                              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                                {[
                                  { label: "Total Downloads", value: "—", sub: "App Store + Google Play", icon: <TrendingUp className="w-4 h-4" />, color: "text-blue-400", ready: true },
                                  { label: "Total Installs", value: "—", sub: "Active installations", icon: <Smartphone className="w-4 h-4" />, color: "text-blue-400", ready: true },
                                  { label: "App Store Revenue", value: "—", sub: "In-app purchases", icon: <DollarSign className="w-4 h-4" />, color: "text-green-400", ready: true },
                                ].map((s) => (
                                  <div key={s.label} className={`relative overflow-hidden ${C.stat} border rounded-xl p-4`}>
                                    <div className="absolute top-0 left-0 right-0 h-[1px] bg-blue-500/20" />
                                    <div className="flex items-center justify-between mb-2">
                                      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-600">{s.label}</p>
                                      <div className={s.color}>{s.icon}</div>
                                    </div>
                                    <p className={`text-2xl font-black ${C.heading}`}>{s.value}</p>
                                    <p className="text-[10px] text-gray-700 mt-1">{s.sub}</p>
                                    <div className="mt-2 inline-flex items-center gap-1 text-[9px] text-blue-400/50 bg-blue-500/5 border border-blue-500/10 px-1.5 py-0.5 rounded-full">
                                      <span className="w-1 h-1 rounded-full bg-blue-400/50" />
                                      Awaiting app launch
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Contact Intelligence */}
                            <div>
                              <div className="flex items-center gap-2 mb-3">
                                <Users className="w-3.5 h-3.5 text-[#FF6B00]" />
                                <h3 className={`text-xs font-bold uppercase tracking-widest ${C.heading}`}>Contact Intelligence</h3>
                                <div className="ml-auto flex items-center gap-1">
                                  <PulsingDot hex="#FF6B00" />
                                  <span className="text-[10px] text-[#FF6B00]">Live</span>
                                </div>
                              </div>
                              <div className="grid grid-cols-2 gap-3 mb-3">
                                <div className={`relative overflow-hidden ${C.stat} border border-[#FF6B00]/15 rounded-xl p-4`}>
                                  <div className="absolute top-0 left-0 right-0 h-[1px] bg-[#FF6B00]/30" />
                                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-600 mb-2">Emails Captured</p>
                                  <p className="text-3xl font-black text-[#FF6B00]">{waitlistEntries.length}</p>
                                  <p className="text-[10px] text-gray-700 mt-1">Waitlist + customers</p>
                                </div>
                                <div className={`relative overflow-hidden ${C.stat} border border-blue-500/15 rounded-xl p-4`}>
                                  <div className="absolute top-0 left-0 right-0 h-[1px] bg-blue-500/30" />
                                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-600 mb-2">Phones Captured</p>
                                  <p className="text-3xl font-black text-blue-400">{waitlistEntries.filter(e => e.phone).length}</p>
                                  <p className="text-[10px] text-gray-700 mt-1">SMS-ready contacts</p>
                                </div>
                              </div>
                              {/* Contact list */}
                              <div className={`${C.stat} border rounded-xl overflow-hidden`}>
                                <div className={`px-4 py-2.5 border-b ${C.tableBorder} flex items-center justify-between`}>
                                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-600">Customer Identity</p>
                                  <span className="text-[10px] text-gray-700">{waitlistEntries.filter(e => e.payment_status === "paid").length} paid</span>
                                </div>
                                <div className="max-h-52 overflow-y-auto">
                                  {waitlistEntries.filter(e => e.payment_status === "paid").map((e) => (
                                    <div key={e.id} className={`flex items-center gap-3 px-4 py-2.5 border-b ${C.tableBorder} last:border-0`}>
                                      <div className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
                                      <div className="flex-1 min-w-0">
                                        <p className={`text-xs font-medium ${C.heading} truncate`}>{e.email}</p>
                                        {e.phone && <p className="text-[10px] text-blue-400 font-mono mt-0.5">{e.phone}</p>}
                                      </div>
                                      <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold ${C.badgePaid}`}>paid</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>

                            {/* In-App Activity */}
                            <div>
                              <div className="flex items-center gap-2 mb-3">
                                <Activity className="w-3.5 h-3.5 text-blue-400" />
                                <h3 className={`text-xs font-bold uppercase tracking-widest ${C.heading}`}>In-App Activity</h3>
                              </div>
                              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                                {[
                                  { label: "Total Workouts", value: appData?.stats.total_workouts?.toLocaleString() ?? "0", icon: <Dumbbell className="w-4 h-4" /> },
                                  { label: "Active Today", value: appData?.stats.active_sessions_today?.toString() ?? "0", icon: <Activity className="w-4 h-4" /> },
                                  { label: "Calories Today", value: appData ? `${appData.stats.calories_burned_today.toLocaleString()} kcal` : "0", icon: <Flame className="w-4 h-4" /> },
                                  { label: "Avg Duration", value: appData ? `${appData.stats.avg_workout_minutes}m` : "0", icon: <TrendingUp className="w-4 h-4" /> },
                                ].map((s) => (
                                  <div key={s.label} className={`${C.stat} border rounded-xl p-4`}>
                                    <div className="flex items-center justify-between mb-2">
                                      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-600">{s.label}</p>
                                      <div className="text-blue-400">{s.icon}</div>
                                    </div>
                                    <p className={`text-2xl font-black ${C.heading}`}>{s.value}</p>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {appData?.daily_workouts?.length ? (
                              <div className={`${C.stat} border rounded-xl p-5`}>
                                <h3 className={`text-sm font-bold ${C.heading} mb-4`}>Workouts (Last 7 Days)</h3>
                                <ResponsiveContainer width="100%" height={180}>
                                  <BarChart data={appData.daily_workouts} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke={C.gridColor} vertical={false} />
                                    <XAxis dataKey="day" tick={{ fill: C.axisColor, fontSize: 11 }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fill: C.axisColor, fontSize: 11 }} axisLine={false} tickLine={false} />
                                    <Tooltip contentStyle={{ backgroundColor: C.chartBg, border: "none", borderRadius: 8 }} />
                                    <Bar dataKey="completed" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                                  </BarChart>
                                </ResponsiveContainer>
                              </div>
                            ) : null}
                            {appData?.trainer_leaderboard?.length ? (
                              <div>
                                <h3 className={`text-sm font-bold ${C.heading} mb-3`}>AI Trainer Leaderboard</h3>
                                <div className="space-y-2">
                                  {appData.trainer_leaderboard.map((t, i) => (
                                    <div key={t.name} className={`flex items-center gap-4 py-2 border-b ${C.tableBorder} last:border-0`}>
                                      <span className={`text-xs font-black ${C.muted} w-4`}>#{i + 1}</span>
                                      <span className={`flex-1 text-sm ${C.sub}`}>{t.name}</span>
                                      <span className="text-xs text-[#FF6B00] font-bold">{t.workouts} workouts</span>
                                      <span className={`text-xs ${C.muted} hidden sm:inline`}>{t.avg_duration_minutes}m avg</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            ) : null}
                          </div>
                        )}

                        {/* API Keys */}
                        {advancedTab === "keys" && (
                          <div>
                            <div className="flex items-center gap-2 mb-4">
                              <Key className={`w-4 h-4 ${C.muted}`} />
                              <h3 className={`text-sm font-bold ${C.heading}`}>Developer API Keys</h3>
                            </div>
                            {apiKeys.length ? (
                              <div className="space-y-2">
                                {apiKeys.map((k) => (
                                  <div key={k.key_hash} className={`${C.stat} border rounded-xl p-4 flex items-center justify-between gap-4`}>
                                    <div>
                                      <p className={`text-sm font-bold ${C.heading}`}>{k.label}</p>
                                      <p className={`text-xs font-mono ${C.muted} mt-0.5`}>{k.key_hash}</p>
                                    </div>
                                    <div className="text-right flex-shrink-0">
                                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${k.scope === "admin" ? "bg-red-500/10 text-red-400" : "bg-blue-500/10 text-blue-400"}`}>
                                        {k.scope}
                                      </span>
                                      <p className={`text-[10px] ${C.muted} mt-1`}>
                                        {k.last_used_at ? `Used ${timeAgo(k.last_used_at)}` : "Never used"}
                                      </p>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <p className={`${C.muted} text-sm text-center py-8`}>No API keys configured</p>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
