import { motion } from "framer-motion";
import {
  Bot, Dumbbell, Heart, Palette, Megaphone, BookOpen,
  CreditCard, ShieldCheck, Wifi, CheckCircle2, BarChart3,
  Building2, ArrowRight
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useTheme } from "@/context/ThemeContext";
import { Link } from "wouter";

const fadeIn = { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-50px" } };

export default function FeaturesPage() {
  const { isDark } = useTheme();

  const pageBg = isDark ? "bg-[#0a0e14]" : "bg-background";
  const altBg = isDark ? "bg-[#0d1117]" : "bg-gray-50/80";
  const headingColor = isDark ? "text-white" : "text-gray-900";
  const subColor = isDark ? "text-gray-400" : "text-gray-600";
  const cardBg = isDark ? "bg-[#12161d] border-white/5" : "bg-white border-gray-200/80";
  const cardHover = isDark ? "hover:border-[#FF6B00]/20" : "hover:border-[#FF6B00]/30 hover:shadow-md";
  const deepDiveBg = isDark ? "bg-[#12161d] border-white/5" : "bg-white border-gray-200/80";
  const statBg = isDark ? "bg-[#12161d] border-white/5" : "bg-white border-gray-200";

  const features = [
    { icon: <Bot className="w-6 h-6" />, title: "AI Program Builder", desc: "Generate hypertrophy, strength, rehab, or sport-specific programs in seconds with intelligent periodization." },
    { icon: <Heart className="w-6 h-6" />, title: "Habit Coaching", desc: "Track sleep, nutrition, hydration, and lifestyle habits alongside training for complete client wellness." },
    { icon: <BarChart3 className="w-6 h-6" />, title: "Progress Analytics", desc: "Visual dashboards with performance trends, compliance rates, and predictive plateau detection." },
    { icon: <Palette className="w-6 h-6" />, title: "White Labeling", desc: "Fully branded app experience — your logo, colors, and domain. Clients see your brand, not ours." },
    { icon: <Megaphone className="w-6 h-6" />, title: "Business Automation", desc: "Auto-schedule sessions, send announcements, onboard clients, and manage workflows effortlessly." },
    { icon: <BookOpen className="w-6 h-6" />, title: "Content Library", desc: "Host exercise videos, nutrition guides, and educational docs. Build passive income through premium content." },
    { icon: <CreditCard className="w-6 h-6" />, title: "Financial Tools", desc: "Built-in subscriptions, custom sales pages, and revenue tracking — no external payment platform needed." },
    { icon: <ShieldCheck className="w-6 h-6" />, title: "Rehab Protocols", desc: "Clinical-informed recovery workflows with pain input tracking, ROM feedback, and compliance monitoring." },
    { icon: <Wifi className="w-6 h-6" />, title: "Remote Coaching", desc: "Full remote delivery with real-time messaging, video consultations, and asynchronous program updates." },
  ];

  const deepDives = [
    {
      title: "AI-Powered Program Design",
      subtitle: "Intelligence meets coaching",
      desc: "Our AI engine analyzes client history, injury status, available equipment, and performance data to generate programs that rival expert-designed plans. It handles progressive overload, deload timing, and exercise substitutions automatically.",
      bullets: ["Periodization-aware programming", "Injury history integration", "Auto-deload detection", "Exercise substitution engine"],
      icon: <Bot className="w-8 h-8" />,
    },
    {
      title: "Complete Business Suite",
      subtitle: "Scale without the overhead",
      desc: "Everything you need to run a coaching business — from client onboarding flows to payment collection, session scheduling, and automated follow-ups. Replace 5+ tools with one platform.",
      bullets: ["Automated client onboarding", "Integrated payment processing", "Session scheduling & reminders", "Custom sales pages & funnels"],
      icon: <Megaphone className="w-8 h-8" />,
    },
    {
      title: "White-Label Experience",
      subtitle: "Your brand, front and center",
      desc: "Clients interact with your brand exclusively. Custom logos, color schemes, domains, and app branding mean your clients never see P2P — they only see you.",
      bullets: ["Custom app icon & splash", "Branded color scheme", "Custom domain support", "Branded email templates"],
      icon: <Palette className="w-8 h-8" />,
    },
  ];

  const stats = [
    { value: "2,000+", label: "Coaches & Clinics" },
    { value: "98%", label: "Completion Rate" },
    { value: "1M+", label: "Data Points Tracked" },
    { value: "1,500+", label: "Active Programs" },
  ];

  return (
    <div className={`min-h-screen ${pageBg} text-foreground font-sans overflow-x-hidden`}>
      <Navbar />

      {/* Hero */}
      <section className={`relative pt-32 pb-20 overflow-hidden ${pageBg} grid-bg`}>
        <div className="absolute top-[-5%] left-[-10%] w-[500px] h-[500px] bg-[#FF6B00] opacity-[0.06] blur-[180px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div {...fadeIn} className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#FF6B00]/30 bg-[#FF6B00]/10 text-[#FF6B00] text-sm font-medium mb-6">
              <Dumbbell className="w-4 h-4" /> Features
            </div>
            <h1 className={`text-4xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-6 ${headingColor}`}>
              Every tool you need,<br /><span className="gradient-text glow-text-orange">nothing you don't.</span>
            </h1>
            <p className={`text-lg ${subColor} max-w-2xl leading-relaxed`}>
              From AI-powered program design to white-label branding, payment processing, and remote coaching — P2P FitTech AI replaces your entire tool stack.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Feature Grid — 9 cards */}
      <section className={`py-24 ${altBg}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={`${cardBg} ${cardHover} border rounded-2xl p-7 group cursor-pointer transition-all duration-300`}
              >
                <div className="w-12 h-12 bg-[#FF6B00]/10 rounded-xl flex items-center justify-center mb-5 text-[#FF6B00] group-hover:bg-[#FF6B00] group-hover:text-white group-hover:shadow-[0_0_20px_rgba(255,107,0,0.4)] transition-all duration-300">
                  {f.icon}
                </div>
                <h3 className={`text-lg font-bold ${headingColor} mb-2`}>{f.title}</h3>
                <p className={`${subColor} text-sm leading-relaxed`}>{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Deep Dives — alternating */}
      <section className={`py-24 ${pageBg}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {deepDives.map((dd, i) => (
            <motion.div
              key={dd.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col ${i % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}
            >
              {/* Visual */}
              <div className={`flex-1 ${deepDiveBg} border rounded-2xl p-12 flex items-center justify-center`}>
                <div className="text-center">
                  <div className="w-20 h-20 bg-[#FF6B00]/10 rounded-2xl flex items-center justify-center mx-auto mb-4 text-[#FF6B00] shadow-[0_0_30px_rgba(255,107,0,0.15)]">
                    {dd.icon}
                  </div>
                  <p className={`text-sm font-semibold ${isDark ? 'text-gray-500' : 'text-gray-400'} uppercase tracking-wide`}>{dd.subtitle}</p>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3 className={`text-2xl md:text-3xl font-bold ${headingColor} mb-4`}>{dd.title}</h3>
                <p className={`${subColor} leading-relaxed mb-6`}>{dd.desc}</p>
                <ul className="space-y-3">
                  {dd.bullets.map((b, bi) => (
                    <li key={bi} className={`flex items-center gap-3 text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'} font-medium`}>
                      <CheckCircle2 className="w-4 h-4 text-[#FF6B00] shrink-0" /> {b}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats Bar */}
      <section className={`py-16 ${altBg}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`${statBg} border rounded-2xl p-6 text-center`}
              >
                <p className={`text-3xl md:text-4xl font-bold gradient-text mb-1`}>{s.value}</p>
                <p className={`text-sm ${subColor} font-medium`}>{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise — Coming Soon */}
      <section className={`py-24 ${pageBg}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`relative overflow-hidden rounded-2xl border ${isDark ? "bg-[#0d1117] border-white/8" : "bg-gray-900 border-white/10"} p-12 md:p-16`}
          >
            {/* Background glow */}
            <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] bg-[#FF6B00] opacity-[0.04] blur-[140px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[-20%] left-[-5%] w-[300px] h-[300px] bg-[#FF6B00] opacity-[0.03] blur-[120px] rounded-full pointer-events-none" />

            <div className="relative z-10 max-w-3xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#FF6B00]/15 border border-[#FF6B00]/25 rounded-xl flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-[#FF6B00]" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold tracking-widest text-[#FF6B00] uppercase">Enterprise</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FF6B00]/10 border border-[#FF6B00]/25 text-[#FF6B00] uppercase tracking-wider">Coming Soon</span>
                </div>
              </div>

              <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-5 leading-[1.15]">
                Enterprise Platform
              </h2>

              <p className="text-gray-400 leading-relaxed text-base mb-8 max-w-2xl">
                P2P FitTech AI is building enterprise-grade software designed to support fitness facilities, healthcare providers, and training organizations at scale. Our long-term mission is to create intelligent systems that improve training outcomes, operational efficiency, and patient wellness — precision-engineered for the institutions that demand it.
              </p>

              <div className="grid sm:grid-cols-3 gap-4 mb-8">
                {[
                  { label: "Fitness Facilities", desc: "Multi-location management, staff tools, client analytics at scale" },
                  { label: "Healthcare Providers", desc: "Clinical rehabilitation workflows, compliance tracking, outcome reporting" },
                  { label: "Training Organizations", desc: "Team performance systems, periodization at organizational level" },
                ].map((item) => (
                  <div key={item.label} className={`rounded-xl border p-4 ${isDark ? "bg-white/[0.03] border-white/5" : "bg-white/5 border-white/10"}`}>
                    <p className="text-sm font-semibold text-white mb-1">{item.label}</p>
                    <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>

              <p className="text-xs text-gray-600 flex items-center gap-1.5">
                <ArrowRight className="w-3.5 h-3.5 text-[#FF6B00]" />
                Enterprise development is ongoing. Current focus: mobile platform launch and consumer adoption.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className={`py-24 relative overflow-hidden ${isDark ? "bg-[#0d1117]" : "bg-gray-900"}`}>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#FF6B00] opacity-[0.08] blur-[150px] rounded-full pointer-events-none" />
        <motion.div {...fadeIn} className="max-w-3xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-white glow-text-orange">
            Ready to see it in action?
          </h2>
          <p className="text-lg text-gray-400 mb-10 max-w-lg mx-auto leading-relaxed">
            Start your free trial today and explore every feature with full access — no credit card required.
          </p>
          <Link href="/sign-in" className="gradient-btn text-white px-10 py-4 rounded-full font-semibold text-sm inline-block">
            Start Free Trial
          </Link>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
