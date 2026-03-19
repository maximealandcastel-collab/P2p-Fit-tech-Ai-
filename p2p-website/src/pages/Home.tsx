import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  CheckCircle2, PlayCircle, Plus, Users, Activity, 
  Settings, ActivitySquare, Bot, ArrowRight, X,
  ChevronRight, Dumbbell, BarChart2, Smartphone, Zap
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroGlobe from "@/components/ui/HeroGlobe";
import { useTheme } from "@/context/ThemeContext";
import WaitlistModal from "@/components/WaitlistModal";
import WaitlistSuccess from "@/components/WaitlistSuccess";

const BASE = import.meta.env.BASE_URL;

// ── Watch Demo Modal ──────────────────────────────────────────────────────
const DEMO_SCENES = [
  {
    id: "intro",
    label: "Platform",
    side: null,
    content: (
      <div className="text-center">
        <div className="w-16 h-16 bg-[#FF6B00]/20 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-[#FF6B00]/30">
          <span className="text-3xl font-black text-[#FF6B00]">P2P</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
          STOP MANAGING.<br />
          <span className="text-[#FF6B00]">START COACHING.</span>
        </h2>
        <p className="text-gray-400 text-lg max-w-md mx-auto">
          The AI platform built for fitness coaches and their clients. One platform — two powerful sides.
        </p>
        <div className="flex gap-4 justify-center mt-8">
          <div className="px-5 py-2.5 bg-[#FF6B00]/10 border border-[#FF6B00]/30 rounded-full text-[#FF6B00] text-sm font-semibold">Coach Platform</div>
          <div className="px-5 py-2.5 bg-white/5 border border-white/15 rounded-full text-white text-sm font-semibold">Client App</div>
        </div>
      </div>
    ),
  },
  {
    id: "trainers",
    label: "AI Trainers",
    side: "client",
    content: (
      <div className="w-full max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-xs font-semibold mb-6">
          <Smartphone className="w-3.5 h-3.5" /> Client App — Choose Your AI Trainer
        </div>
        <h2 className="text-3xl font-black text-white mb-2">Meet Your AI Coaches</h2>
        <p className="text-gray-400 text-sm mb-1">Each trainer has a unique specialty, coaching style, and programming approach.</p>
        <p className="text-[#FF6B00] text-xs font-semibold mb-6">30+ AI trainer personas available at launch — preview below.</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { name: "Gabriel R.", role: "Physique", img: `${BASE}images/trainer-gabriel.jpeg` },
            { name: "Jonathan E.", role: "Weight Loss", img: `${BASE}images/trainer-jonathan-new.jpeg` },
            { name: "Devon C.", role: "Muscle Gain", img: `${BASE}images/trainer-muscle.jpeg` },
            { name: "Natalie T.", role: "Wellness", img: `${BASE}images/trainer-natalie-new.jpeg` },
          ].map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="relative rounded-xl overflow-hidden border border-white/10 group"
              style={{ aspectRatio: "3/4" }}
            >
              <img src={t.img} alt={t.name} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-2 left-2 right-2">
                <p className="text-white text-xs font-bold">{t.name}</p>
                <p className="text-[#FF6B00] text-xs">{t.role}</p>
              </div>
              <div className="absolute top-2 right-2 bg-[#FF6B00] text-white text-xs font-bold px-2 py-0.5 rounded-full">AI</div>
            </motion.div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "workout",
    label: "Workout Flow",
    side: "client",
    content: (
      <div className="w-full max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-xs font-semibold mb-6">
          <Dumbbell className="w-3.5 h-3.5" /> Client App — Personalized Workout Flow
        </div>
        <h2 className="text-3xl font-black text-white mb-2">Your Workout, Built in Seconds</h2>
        <p className="text-gray-400 text-sm mb-6">Tell the AI your goals and available equipment — get a complete program instantly.</p>
        <div className="grid grid-cols-3 gap-3">
          {[
            { step: "01", title: "Select Area", img: `${BASE}images/app-screen-1.png` },
            { step: "02", title: "Pick Equipment", img: `${BASE}images/app-screen-2.png` },
            { step: "03", title: "Start Training", img: `${BASE}images/app-screen-3.png` },
          ].map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              className="text-center"
            >
              <div className="relative rounded-2xl overflow-hidden border border-white/15 mb-2" style={{ aspectRatio: "9/16" }}>
                <img src={s.img} alt={s.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-2 left-2 right-2 bg-[#FF6B00] rounded-lg py-1 text-center">
                  <p className="text-white text-xs font-bold">{s.step}</p>
                </div>
              </div>
              <p className="text-white text-xs font-semibold">{s.title}</p>
            </motion.div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "dashboard",
    label: "Coach Dashboard",
    side: "coach",
    content: (
      <div className="w-full max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#FF6B00]/10 border border-[#FF6B00]/30 rounded-full text-[#FF6B00] text-xs font-semibold mb-6">
          <BarChart2 className="w-3.5 h-3.5" /> Coach Platform — Real-Time Dashboard
        </div>
        <h2 className="text-3xl font-black text-white mb-2">See Everything at a Glance</h2>
        <p className="text-gray-400 text-sm mb-6">Track compliance, revenue, and client progress — all in one intelligent dashboard.</p>
        <div className="grid grid-cols-2 gap-3 mb-4">
          {[
            { label: "Active Clients", value: "247", color: "text-[#FF6B00]" },
            { label: "Avg Compliance", value: "94%", color: "text-green-400" },
            { label: "Programs Active", value: "1,502", color: "text-blue-400" },
            { label: "Monthly Revenue", value: "$48K", color: "text-[#FF6B00]" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/5 border border-white/10 rounded-xl p-4"
            >
              <p className={`text-2xl font-black ${stat.color}`}>{stat.value}</p>
              <p className="text-gray-500 text-xs mt-0.5">{stat.label}</p>
            </motion.div>
          ))}
        </div>
        <div className="bg-white/5 border border-white/10 rounded-xl p-4">
          <p className="text-white text-xs font-semibold mb-3">Weekly Workout Compliance</p>
          <div className="flex items-end gap-2 h-16">
            {[65, 82, 71, 94, 88, 100, 79].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ delay: 0.3 + i * 0.05, duration: 0.5 }}
                className="flex-1 bg-[#FF6B00]/70 rounded-t"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="flex justify-between text-gray-600 text-xs mt-1">
            {["M","T","W","T","F","S","S"].map((d, i) => <span key={i}>{d}</span>)}
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "cta",
    label: "Get Started",
    side: null,
    content: (
      <div className="text-center">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5 }}>
          <div className="w-20 h-20 bg-[#FF6B00] rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_60px_rgba(255,107,0,0.5)]">
            <PlayCircle className="w-10 h-10 text-white" />
          </div>
        </motion.div>
        <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
          Ready to <span className="text-[#FF6B00]">transform</span><br />your fitness business?
        </h2>
        <p className="text-gray-400 text-base max-w-md mx-auto mb-8">
          Start for free. No credit card required. Get your clients training smarter in under 5 minutes.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a href="https://p2pfitechai.com/p2p-website/" className="gradient-btn text-white px-8 py-4 rounded-full font-bold text-base inline-flex items-center gap-2 no-underline">
            Start Free Trial <ArrowRight className="w-5 h-5" />
          </a>
          <div className="flex flex-col sm:flex-row gap-2">
            <a href="#" className="bg-white/5 border border-white/15 text-white px-6 py-4 rounded-full font-semibold text-sm flex items-center gap-2 no-underline justify-center">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
              App Store
            </a>
            <a href="#" className="bg-white/5 border border-white/15 text-white px-6 py-4 rounded-full font-semibold text-sm flex items-center gap-2 no-underline justify-center">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M3.18 23.76c.37.2.8.2 1.19 0l11.46-6.62-2.52-2.52-10.13 9.14zm14.84-8.57L5.19 7.81 3.18.24c-.07-.26 0 23.5 0 23.52l14.84-8.57zm-3.21-5.57L3.37.24C3.18.14 2.96.18 2.79.3L15.31 11.3l-.5-.68zM20.82 11l-3.21-1.86-2.82 2.82 2.82 2.82 3.24-1.87c.92-.53.92-1.38-.03-1.91z"/></svg>
              Google Play
            </a>
          </div>
        </div>
      </div>
    ),
  },
];

// ── Watch Demo Modal Component ──────────────────────────────────────────
function WatchDemoModal({ onClose }: { onClose: () => void }) {
  const [scene, setScene] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setScene(s => s < DEMO_SCENES.length - 1 ? s + 1 : s);
    }, 5000);
    return () => clearInterval(timer);
  }, [scene]);

  const cur = DEMO_SCENES[scene];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{ backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", backgroundColor: "rgba(0,0,0,0.92)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#FF6B00] opacity-[0.07] blur-[160px] rounded-full pointer-events-none" />
      
      <div className="relative w-full max-w-3xl mx-4 flex flex-col" style={{ maxHeight: "90vh" }}>
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#FF6B00]/20 rounded-lg flex items-center justify-center">
              <PlayCircle className="w-4 h-4 text-[#FF6B00]" />
            </div>
            <div>
              <p className="text-white text-sm font-bold">P2P FitTech AI — Platform Demo</p>
              <p className="text-gray-500 text-xs">{scene + 1} of {DEMO_SCENES.length}</p>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
            <X className="w-4 h-4 text-white" />
          </button>
        </div>

        {/* Scene badge */}
        {cur.side && (
          <div className="flex justify-center mb-4">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
              cur.side === "client" ? "bg-blue-500/10 border border-blue-500/20 text-blue-400" : "bg-[#FF6B00]/10 border border-[#FF6B00]/20 text-[#FF6B00]"
            }`}>
              {cur.side === "client" ? <Smartphone className="w-3 h-3" /> : <BarChart2 className="w-3 h-3" />}
              {cur.side === "client" ? "Client App" : "Coach Platform"}
            </span>
          </div>
        )}

        {/* Scene content */}
        <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "none" }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={scene}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="py-4"
            >
              {cur.content}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="mt-6 flex items-center justify-between">
          <button
            onClick={() => setScene(s => Math.max(0, s - 1))}
            disabled={scene === 0}
            className="px-4 py-2 text-sm text-gray-500 hover:text-white disabled:opacity-20 transition-colors"
          >
            ← Back
          </button>

          {/* Scene dots */}
          <div className="flex gap-2">
            {DEMO_SCENES.map((s, i) => (
              <button
                key={i}
                onClick={() => setScene(i)}
                className={`transition-all rounded-full ${
                  scene === i ? "bg-[#FF6B00] w-6 h-2" : "bg-white/20 hover:bg-white/40 w-2 h-2"
                }`}
                title={s.label}
              />
            ))}
          </div>

          <button
            onClick={() => scene < DEMO_SCENES.length - 1 ? setScene(s => s + 1) : onClose()}
            className="gradient-btn text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-1.5"
          >
            {scene < DEMO_SCENES.length - 1 ? <><ChevronRight className="w-4 h-4" /> {DEMO_SCENES[scene + 1].label}</> : <>Get Started <ArrowRight className="w-4 h-4" /></>}
          </button>
        </div>

        {/* Progress bar */}
        <div className="mt-3 h-0.5 bg-white/5 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-[#FF6B00]"
            initial={{ width: 0 }}
            animate={{ width: `${((scene + 1) / DEMO_SCENES.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>
    </motion.div>
  );
}

export default function Home() {
  const [activeFeatureTab, setActiveFeatureTab] = useState(0);
  const [demoOpen, setDemoOpen] = useState(false);
  const [waitlistOpen, setWaitlistOpen] = useState(false);
  const [successTier, setSuccessTier] = useState<string | null>(null);
  const { isDark } = useTheme();
  const logoSrc = `${BASE}images/p2p-logo.jpeg`;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("waitlist") === "success") {
      const sessionId = params.get("session_id");
      const tier = params.get("tier") || "early_access";
      window.history.replaceState({}, "", window.location.pathname);
      if (sessionId) {
        // Verify with Stripe that the payment actually went through
        const API = import.meta.env.BASE_URL?.replace(/\/p2p-website\/?$/, "") || "";
        fetch(`${API}/api/stripe/verify-session?session_id=${encodeURIComponent(sessionId)}`)
          .then((r) => r.json())
          .then((data) => {
            if (data.paid) setSuccessTier(data.tier || tier);
            // If not paid, silently ignore — no code shown
          })
          .catch(() => {
            // Network error — don't show code
          });
      } else {
        // No session_id in URL (old flow) — don't show code
      }
    }
  }, []);

  useEffect(() => {
    const API = import.meta.env.BASE_URL?.replace(/\/p2p-website\/?$/, "") || "";
    fetch(`${API}/api/analytics/saas`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event_type: "page_view", page: "/home", user_id: null }),
    }).catch(() => {});
  }, []);

  const featureTabs = [
    {
      id: "create",
      title: "Create",
      icon: <Plus className="w-5 h-5" />,
      desc: "Build personalized training or rehabilitation programs in seconds using AI that adapts to goals, injuries, equipment access, and performance history.",
      bullets: ["AI-generated workouts", "Body-area targeting", "Progressive overload logic"]
    },
    {
      id: "assign",
      title: "Assign",
      icon: <Users className="w-5 h-5" />,
      desc: "Instantly deploy plans to individuals, groups, facilities, or remote clients. Programs update automatically as users progress or regress.",
      bullets: ["Client & facility assignment", "Tier-based difficulty", "Remote delivery"]
    },
    {
      id: "track",
      title: "Track",
      icon: <Activity className="w-5 h-5" />,
      desc: "Monitor workouts, compliance, recovery, and engagement in real time. Data is logged automatically — no spreadsheets, no guesswork.",
      bullets: ["Workout completion logs", "Performance trends", "Compliance monitoring"]
    },
    {
      id: "adjust",
      title: "Adjust",
      icon: <Settings className="w-5 h-5" />,
      desc: "The system refines programs based on performance, pain signals, missed sessions, or plateau detection — without manual reprogramming.",
      bullets: ["Auto-adjusting intensity", "Recovery-aware logic", "Injury-safe modifications"]
    }
  ];

  // Theme-aware class helpers
  const heroBg = isDark ? "bg-[#0a0e14]" : "bg-background";
  const bodyBg = isDark ? "bg-[#0a0e14]" : "bg-background";
  const altBg = isDark ? "bg-[#0d1117]" : "bg-gray-50/80";
  const cardBg = isDark ? "bg-[#12161d] border-white/5" : "bg-white border-gray-200/80";
  const cardBgHover = isDark
    ? "hover:border-[#FF6B00]/20"
    : "hover:border-[#FF6B00]/30 hover:shadow-md";
  const headingColor = isDark ? "text-white" : "text-gray-900";
  const subColor = isDark ? "text-gray-400" : "text-gray-600";
  const mutedColor = isDark ? "text-gray-500" : "text-gray-400";
  const badgeBg = isDark
    ? "border-[#FF6B00]/30 bg-[#FF6B00]/10"
    : "border-[#FF6B00]/25 bg-[#FF6B00]/8";
  const tickerBg = isDark ? "bg-[#0d1117] border-white/5" : "bg-gray-900 border-white/5";
  const tabActive = isDark
    ? "bg-[#FF6B00]/10 border-[#FF6B00]/25 glow-border-orange"
    : "bg-[#FF6B00]/8 border-[#FF6B00]/30 shadow-sm";
  const tabInactive = isDark
    ? "bg-white/[0.03] border-white/5 hover:bg-white/[0.06] hover:border-white/10"
    : "bg-white border-gray-200 hover:bg-orange-50/50 hover:border-[#FF6B00]/20";
  const tableCardBg = isDark ? "bg-[#12161d] border-white/5" : "bg-white border-gray-200";
  const tableRowHover = isDark ? "hover:bg-[#FF6B00]/[0.03]" : "hover:bg-orange-50/40";
  const tableRowBorder = isDark ? "border-white/5" : "border-gray-100";
  const tableCellText = isDark ? "text-gray-300" : "text-gray-700";
  const tableSubText = isDark ? "text-gray-500" : "text-gray-500";
  const watchDemoBtnClass = isDark
    ? "border border-white/15 text-gray-300 hover:border-[#FF6B00]/60 hover:text-[#FF6B00] hover:bg-[#FF6B00]/5 hover:shadow-[0_0_20px_rgba(255,107,0,0.15)]"
    : "border border-gray-300 text-gray-700 hover:border-[#FF6B00]/50 hover:text-[#FF6B00] hover:bg-[#FF6B00]/5 hover:shadow-[0_0_18px_rgba(255,107,0,0.12)]";
  const ctaBg = isDark ? "bg-[#0d1117]" : "bg-gray-900";
  const inputClass = isDark
    ? "bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:ring-[#FF6B00]/50 focus:border-[#FF6B00]/30"
    : "bg-white/10 border-white/20 text-white placeholder:text-gray-300 focus:ring-[#FF6B00]/50 focus:border-[#FF6B00]/40";

  return (
    <div className={`min-h-screen ${bodyBg} text-foreground font-sans overflow-x-hidden`}>
      <Navbar />

      {/* Watch Demo Modal */}
      <AnimatePresence>
        {demoOpen && <WatchDemoModal onClose={() => setDemoOpen(false)} />}
      </AnimatePresence>

      {/* Waitlist Modal */}
      <AnimatePresence>
        {waitlistOpen && <WaitlistModal onClose={() => setWaitlistOpen(false)} />}
      </AnimatePresence>

      {/* Waitlist Success */}
      <AnimatePresence>
        {successTier && <WaitlistSuccess tier={successTier} onClose={() => setSuccessTier(null)} />}
      </AnimatePresence>

      {/* 1. HERO */}
      <section className={`relative min-h-screen flex items-center pt-24 pb-16 md:pt-28 md:pb-24 overflow-hidden ${heroBg}`}>
        {/* Grid background overlay */}
        <div className="absolute inset-0 grid-bg pointer-events-none opacity-100" />
        {/* Orange ambient glow blobs */}
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-[#FF6B00] opacity-[0.08] blur-[160px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[-15%] left-[-10%] w-[400px] h-[400px] bg-[#FF6B00] opacity-[0.05] blur-[120px] rounded-full pointer-events-none" />

        {/* Faint half-logo accent */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[400px] h-[600px] pointer-events-none overflow-hidden opacity-[0.06] hidden lg:block">
          <img
            src={logoSrc}
            alt=""
            className="w-full h-full object-cover translate-x-[40%]"
            style={{
              maskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.5) 30%, rgba(0,0,0,1) 60%, rgba(0,0,0,0.3) 100%)",
              WebkitMaskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.5) 30%, rgba(0,0,0,1) 60%, rgba(0,0,0,0.3) 100%)",
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            
            {/* Left — Text */}
            <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border ${badgeBg} text-[#FF6B00] text-sm font-medium mb-8`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B00]"></span>
                Trusted by 2,000+ coaches & clinics
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 }}
                className={`text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-6 ${headingColor}`}
              >
                Stop Managing.<br/>
                <span className="gradient-text glow-text-orange">Start Coaching.</span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className={`text-lg ${subColor} max-w-xl leading-relaxed mb-8`}
              >
                P2P FitTech AI replaces manual programming, scattered tools, and generic workouts with adaptive AI coaching, real-time tracking, and intelligent recovery systems.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.22 }}
                className="flex flex-col sm:flex-row items-center gap-3 mb-4 w-full lg:w-auto"
              >
                <motion.button 
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setWaitlistOpen(true)}
                  className="gradient-btn w-full sm:w-auto text-white px-8 py-3.5 rounded-full text-sm font-semibold flex items-center justify-center gap-2"
                >
                  <Zap className="w-4 h-4" fill="currentColor" /> Join the Waitlist
                </motion.button>
                <motion.button 
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setDemoOpen(true)}
                  className={`w-full sm:w-auto px-8 py-3.5 rounded-full text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${watchDemoBtnClass}`}
                >
                  <PlayCircle className="w-4 h-4" />
                  Watch demo
                </motion.button>
              </motion.div>
              
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className={`text-xs ${mutedColor} font-medium mb-6`}
              >
                No credit card required · Cancel anytime
              </motion.p>

              {/* App Store Badges */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.38 }}
                className="flex flex-col sm:flex-row items-center gap-2"
              >
                <p className={`text-xs ${mutedColor} sm:mr-2 font-medium`}>Also available:</p>
                <div className="flex items-center gap-2">
                  <a
                    href="/p2p-website/client-app#download"
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-semibold transition-all ${isDark ? "border-white/10 bg-white/[0.03] text-gray-300 hover:border-[#FF6B00]/40 hover:text-[#FF6B00] hover:bg-[#FF6B00]/[0.04]" : "border-gray-200 bg-white text-gray-700 hover:border-[#FF6B00]/35 hover:text-[#FF6B00] hover:shadow-sm"}`}
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
                    App Store
                  </a>
                  <a
                    href="/p2p-website/client-app#download"
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-semibold transition-all ${isDark ? "border-white/10 bg-white/[0.03] text-gray-300 hover:border-[#FF6B00]/40 hover:text-[#FF6B00] hover:bg-[#FF6B00]/[0.04]" : "border-gray-200 bg-white text-gray-700 hover:border-[#FF6B00]/35 hover:text-[#FF6B00] hover:shadow-sm"}`}
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M3.18 23.76c.37.2.8.2 1.19 0l11.46-6.62-2.52-2.52-10.13 9.14zm14.84-8.57L5.19 7.81 3.18.24c-.07-.26 0 23.5 0 23.52l14.84-8.57zm-3.21-5.57L3.37.24C3.18.14 2.96.18 2.79.3L15.31 11.3l-.5-.68zM20.82 11l-3.21-1.86-2.82 2.82 2.82 2.82 3.24-1.87c.92-.53.92-1.38-.03-1.91z"/></svg>
                    Google Play
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Right — Globe */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex-shrink-0 relative hidden lg:flex items-center justify-center"
            >
              <HeroGlobe className="w-[440px] h-[440px]" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. SOCIAL PROOF TICKER — always dark for contrast */}
      <section className={`${tickerBg} border-y py-8 overflow-hidden`}>
        <div className="relative flex w-full group/hover">
          <div className="flex whitespace-nowrap animate-marquee items-center group-hover/hover:[animation-play-state:paused]">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex items-center">
                {["1,500+ Active Programs", "98% Completion Rate", "1M+ Data Points", "2,000+ Coaches & Clinics"].map((stat, idx) => (
                  <div key={idx} className="flex items-center mx-8">
                    <span className="text-lg md:text-xl font-semibold text-white/70">{stat}</span>
                    <div className="w-1.5 h-1.5 rounded-full bg-[#FF6B00] ml-16 opacity-60"></div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APP DOWNLOAD BANNER */}
      <section className={`py-16 ${altBg} border-b ${isDark ? "border-white/5" : "border-gray-200"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            {/* Left: Phone mockup */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex-shrink-0 relative"
            >
              <div className="relative w-[220px]">
                <div className={`relative rounded-[36px] border-4 overflow-hidden shadow-2xl ${isDark ? "border-white/15" : "border-gray-300"}`} style={{ aspectRatio: "9/19" }}>
                  <div className={`absolute top-2 left-1/2 -translate-x-1/2 w-20 h-4 ${isDark ? "bg-black" : "bg-gray-200"} rounded-full z-10`} />
                  <img src={`${BASE}images/app-screen-1.png`} alt="App" className="w-full h-full object-cover" />
                </div>
                <div className="absolute inset-[-15px] bg-[#FF6B00] opacity-[0.10] blur-[40px] rounded-full -z-10" />
              </div>
            </motion.div>

            {/* Right: Text + badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex-1"
            >
              <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border ${isDark ? "border-[#FF6B00]/30 bg-[#FF6B00]/10" : "border-[#FF6B00]/25 bg-[#FF6B00]/8"} text-[#FF6B00] text-xs font-semibold mb-4`}>
                <Smartphone className="w-3.5 h-3.5" /> Available on iOS & Android
              </div>
              <h2 className={`text-3xl md:text-4xl font-bold tracking-tight mb-3 ${headingColor}`}>
                Your coach. In your pocket.<br />
                <span className="gradient-text">Always on.</span>
              </h2>
              <p className={`text-base ${subColor} mb-6 max-w-lg leading-relaxed`}>
                Download the P2P FitTech AI client app and train with elite AI coaches — anytime, anywhere, on any device.
              </p>
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <a
                  href="/p2p-website/client-app#download"
                  className={`flex items-center gap-3 px-5 py-3 rounded-2xl border-2 transition-all font-semibold text-sm group ${isDark ? "border-white/15 bg-white/[0.04] text-white hover:border-[#FF6B00]/50 hover:bg-[#FF6B00]/[0.06] hover:shadow-[0_0_20px_rgba(255,107,0,0.12)]" : "border-gray-200 bg-white text-gray-900 hover:border-[#FF6B00]/40 hover:shadow-[0_4px_16px_rgba(255,107,0,0.10)]"}`}
                >
                  <svg className={`w-6 h-6 shrink-0 transition-colors ${isDark ? "text-gray-400 group-hover:text-[#FF6B00]" : "text-gray-600 group-hover:text-[#FF6B00]"}`} viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
                  <div>
                    <div className={`text-[10px] font-normal ${isDark ? "text-gray-400" : "text-gray-500"}`}>Download on the</div>
                    <div className="text-sm font-bold">App Store</div>
                  </div>
                </a>
                <a
                  href="/p2p-website/client-app#download"
                  className={`flex items-center gap-3 px-5 py-3 rounded-2xl border-2 transition-all font-semibold text-sm group ${isDark ? "border-white/15 bg-white/[0.04] text-white hover:border-[#FF6B00]/50 hover:bg-[#FF6B00]/[0.06] hover:shadow-[0_0_20px_rgba(255,107,0,0.12)]" : "border-gray-200 bg-white text-gray-900 hover:border-[#FF6B00]/40 hover:shadow-[0_4px_16px_rgba(255,107,0,0.10)]"}`}
                >
                  <svg className={`w-6 h-6 shrink-0 transition-colors ${isDark ? "text-gray-400 group-hover:text-[#FF6B00]" : "text-gray-600 group-hover:text-[#FF6B00]"}`} viewBox="0 0 24 24" fill="currentColor"><path d="M3.18 23.76c.37.2.8.2 1.19 0l11.46-6.62-2.52-2.52-10.13 9.14zm14.84-8.57L5.19 7.81 3.18.24c-.07-.26 0 23.5 0 23.52l14.84-8.57zm-3.21-5.57L3.37.24C3.18.14 2.96.18 2.79.3L15.31 11.3l-.5-.68zM20.82 11l-3.21-1.86-2.82 2.82 2.82 2.82 3.24-1.87c.92-.53.92-1.38-.03-1.91z"/></svg>
                  <div>
                    <div className={`text-[10px] font-normal ${isDark ? "text-gray-400" : "text-gray-500"}`}>Get it on</div>
                    <div className="text-sm font-bold">Google Play</div>
                  </div>
                </a>
                <button
                  onClick={() => setWaitlistOpen(true)}
                  className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#FF6B00] text-white font-bold text-sm hover:bg-[#FF7A10] transition shadow-lg shadow-[#FF6B00]/20"
                >
                  <Zap className="w-4 h-4" fill="currentColor" /> Join Waitlist
                </button>
              </div>
              <div className="flex items-center gap-3">
                <div className={`flex -space-x-2`}>
                  {["G","J","D","N"].map(l => (
                    <div key={l} className="w-7 h-7 rounded-full bg-[#FF6B00]/20 border-2 border-[#FF6B00]/30 flex items-center justify-center text-[10px] font-black text-[#FF6B00]">{l}</div>
                  ))}
                </div>
                <p className={`text-xs ${subColor}`}>4.9★ · 2,000+ early access members</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. FEATURE TABS */}
      <section id="features" className={`py-24 ${bodyBg} relative`}>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#FF6B00] opacity-[0.03] blur-[200px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            className="max-w-2xl mb-16"
          >
            <p className="text-sm font-semibold text-[#FF6B00] tracking-wide uppercase mb-3">Platform</p>
            <h2 className={`text-3xl md:text-4xl font-bold ${headingColor} tracking-tight`}>
              Plan and coach with <span className="gradient-text">advanced tools</span>
            </h2>
          </motion.div>

          <div className="flex flex-col lg:flex-row gap-16 items-start">
            
            {/* Tabs */}
            <div className="w-full lg:w-1/2 flex flex-col gap-2">
              {featureTabs.map((tab, idx) => {
                const isActive = activeFeatureTab === idx;
                return (
                  <motion.button
                    key={tab.id}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.08 }}
                    onClick={() => setActiveFeatureTab(idx)}
                    className={`text-left p-5 rounded-xl transition-all duration-200 relative border ${
                      isActive ? tabActive : tabInactive
                    }`}
                  >
                    {isActive && (
                      <div className="absolute left-0 top-3 bottom-3 w-0.5 bg-[#FF6B00] rounded-full shadow-[0_0_8px_rgba(255,107,0,0.5)]" />
                    )}
                    <div className="flex items-center gap-3 mb-1">
                      <div className={`p-2 rounded-xl transition-colors ${
                        isActive
                          ? 'bg-[#FF6B00] text-white shadow-[0_0_15px_rgba(255,107,0,0.4)]'
                          : isDark ? 'bg-white/5 text-gray-500' : 'bg-gray-100 text-gray-400'
                      }`}>
                        {tab.icon}
                      </div>
                      <h4 className={`text-base font-semibold ${
                        isActive ? (isDark ? 'text-white' : 'text-gray-900') : (isDark ? 'text-gray-500' : 'text-gray-500')
                      }`}>
                        {tab.title}
                      </h4>
                    </div>
                    
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <p className={`${subColor} text-sm leading-relaxed pt-2 mb-3 pl-11`}>
                            {tab.desc}
                          </p>
                          <ul className="space-y-2 pl-11">
                            {tab.bullets.map((bullet, bi) => (
                              <li key={bi} className={`flex items-center gap-2.5 text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'} font-medium`}>
                                <CheckCircle2 className="w-4 h-4 text-[#FF6B00] shrink-0" />
                                {bullet}
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.button>
                );
              })}
            </div>

            {/* Visual placeholder — globe echo */}
            <div className={`w-full lg:w-1/2 flex justify-center py-4 relative rounded-2xl ${isDark ? 'bg-[#0d1117]' : 'bg-gray-50 orange-glow-light'} border ${isDark ? 'border-white/5' : 'border-gray-200'} p-8`}>
              <div className="text-center">
                <div className="w-16 h-16 bg-[#FF6B00]/10 rounded-2xl flex items-center justify-center mx-auto mb-4 text-[#FF6B00] shadow-[0_0_20px_rgba(255,107,0,0.2)]">
                  {featureTabs[activeFeatureTab].icon}
                </div>
                <h3 className={`text-xl font-bold mb-2 ${headingColor}`}>{featureTabs[activeFeatureTab].title}</h3>
                <p className={`${subColor} text-sm max-w-xs mx-auto leading-relaxed`}>{featureTabs[activeFeatureTab].desc}</p>
                <ul className="mt-4 space-y-2">
                  {featureTabs[activeFeatureTab].bullets.map((b, i) => (
                    <li key={i} className={`flex items-center justify-center gap-2 text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      <CheckCircle2 className="w-4 h-4 text-[#FF6B00]" />{b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TWO FEATURE PILLARS */}
      <section className={`py-20 ${altBg}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6">
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`${cardBg} ${cardBgHover} border rounded-2xl p-10 group cursor-pointer transition-all duration-300 glow-border-orange`}
            >
              <div className="w-14 h-14 bg-[#FF6B00]/10 rounded-xl flex items-center justify-center mb-7 text-[#FF6B00] group-hover:bg-[#FF6B00] group-hover:text-white group-hover:shadow-[0_0_25px_rgba(255,107,0,0.4)] transition-all duration-300">
                <ActivitySquare className="w-7 h-7" />
              </div>
              <h3 className={`text-xl font-bold ${headingColor} mb-3`}>Clinical-Informed Rehab</h3>
              <p className={`${subColor} leading-relaxed mb-6 text-sm`}>
                Clinical-informed rehabilitation workflows designed for recovery, mobility, and long-term joint health. Programs adapt based on pain input, range-of-motion feedback, and compliance.
              </p>
              <div className="text-[#FF6B00] font-semibold text-sm flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
                Learn more <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className={`${cardBg} ${cardBgHover} border rounded-2xl p-10 group cursor-pointer transition-all duration-300 glow-border-orange`}
            >
              <div className="w-14 h-14 bg-[#FF6B00]/10 rounded-xl flex items-center justify-center mb-7 text-[#FF6B00] group-hover:bg-[#FF6B00] group-hover:text-white group-hover:shadow-[0_0_25px_rgba(255,107,0,0.4)] transition-all duration-300">
                <Bot className="w-7 h-7" />
              </div>
              <h3 className={`text-xl font-bold ${headingColor} mb-3`}>Adaptive AI Coaching</h3>
              <p className={`${subColor} leading-relaxed mb-6 text-sm`}>
                AI trainers guide users through workouts, rehab sessions, and recovery protocols with real-time cues, reminders, and motivation — replacing static video libraries.
              </p>
              <div className="text-[#FF6B00] font-semibold text-sm flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
                Learn more <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. COMPARISON TABLE */}
      <section className={`py-24 ${bodyBg}`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className={`text-3xl md:text-4xl font-bold ${headingColor} mb-3 tracking-tight`}>
              Why choose us over the rest?
            </h2>
            <p className={`text-base ${subColor}`}>
              While others focus on logging, we provide a unified ecosystem built for growth.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`${tableCardBg} rounded-2xl overflow-hidden border ${!isDark ? 'orange-glow-light' : ''}`}
          >
            <div className={`grid grid-cols-3 border-b ${tableRowBorder}`}>
              <div className={`p-6 flex items-center text-xs font-semibold ${tableSubText} uppercase tracking-wider`}>Feature</div>
              <div className="p-6 bg-[#FF6B00] text-white text-center flex items-center justify-center shadow-[0_0_30px_rgba(255,107,0,0.3)]">
                <span className="font-bold text-base">P2P FitTech AI</span>
              </div>
              <div className={`p-6 text-center flex items-center justify-center`}>
                <span className={`font-semibold ${tableSubText} text-base`}>Typical Apps</span>
              </div>
            </div>

            {[
              { feat: "Advanced Workout Architecture", us: "Interval, AMRAP, EMOM + custom data", them: "Basic text-based tracking" },
              { feat: "Integrated Habit Coaching", us: "24/7 lifestyle tracking automation", them: "No holistic tracking" },
              { feat: "Business Automation Suite", us: "Auto-schedule, announcements, onboarding", them: "High manual overhead" },
              { feat: "On-Demand Content Library", us: "Host docs, videos, passive income", them: "Limited storage" },
              { feat: "Financial & Sales Tools", us: "Built-in subs + custom sales pages", them: "Requires Stripe externally" },
              { feat: "Elite White Labeling", us: "Fully custom-branded app experience", them: "Generic platform branding" }
            ].map((row, i) => (
              <div key={i} className={`grid grid-cols-3 border-b ${tableRowBorder} last:border-0 ${tableRowHover} transition-colors`}>
                <div className={`p-5 md:p-6 flex items-center font-medium ${tableCellText} text-sm`}>
                  {row.feat}
                </div>
                <div className={`p-5 md:p-6 bg-[#FF6B00]/[0.06] flex flex-col justify-center items-center text-center border-x border-[#FF6B00]/10`}>
                  <CheckCircle2 className="w-5 h-5 text-[#FF6B00] mb-1.5" />
                  <span className={`text-sm font-medium ${tableCellText}`}>{row.us}</span>
                </div>
                <div className="p-5 md:p-6 flex flex-col justify-center items-center text-center">
                  <X className="w-4 h-4 text-gray-400 mb-1.5" />
                  <span className={`text-sm ${tableSubText}`}>{row.them}</span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 6. CTA BANNER — always dark for drama + glow */}
      <section className={`py-24 relative overflow-hidden ${ctaBg}`}>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#FF6B00] opacity-[0.08] blur-[150px] rounded-full pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#FF6B00] opacity-[0.05] blur-[120px] rounded-full pointer-events-none -mr-40 -mt-40"></div>

        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[300px] h-[450px] pointer-events-none overflow-hidden opacity-[0.05] hidden lg:block">
          <img
            src={logoSrc}
            alt=""
            className="w-full h-full object-cover -translate-x-[40%]"
            style={{
              maskImage: "linear-gradient(to left, transparent 0%, rgba(0,0,0,0.5) 30%, rgba(0,0,0,1) 60%, rgba(0,0,0,0.3) 100%)",
              WebkitMaskImage: "linear-gradient(to left, transparent 0%, rgba(0,0,0,0.5) 30%, rgba(0,0,0,1) 60%, rgba(0,0,0,0.3) 100%)",
            }}
          />
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FF6B00]/10 border border-[#FF6B00]/25 text-[#FF6B00] text-xs font-bold uppercase tracking-widest mb-6">
            <Zap className="w-3.5 h-3.5" fill="currentColor" /> Early Access — Limited Spots
          </div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-white glow-text-orange">
            Ready to transform?
          </h2>
          <p className="text-lg text-gray-400 mb-8 max-w-xl mx-auto leading-relaxed">
            Join the waitlist and lock in your early access pricing. Start free or get full access for just $1.99.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-6">
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={() => setWaitlistOpen(true)}
              className="border border-white/20 text-white px-10 py-4 rounded-full font-bold text-sm flex items-center gap-2 hover:bg-white/10 transition-colors"
            >
              Start Free
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={() => setWaitlistOpen(true)}
              className="gradient-btn text-white px-10 py-4 rounded-full font-bold text-sm flex items-center gap-2 shadow-xl shadow-[#FF6B00]/20"
            >
              <Zap className="w-4 h-4" fill="currentColor" /> Join the Waitlist — $1.99
            </motion.button>
          </div>

          <div className="flex items-center justify-center gap-6 text-sm text-gray-500">
            <span>Free · Always</span>
            <span className="text-[#FF6B00]">·</span>
            <span>$1.99 · 1 month</span>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
