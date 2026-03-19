import { motion } from "framer-motion";
import { Plus, Users, Activity, Settings, ArrowRight, CheckCircle2, Zap, Globe, CreditCard, Smartphone, Heart, BarChart3, Shield, Layers } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useTheme } from "@/context/ThemeContext";
import { Link } from "wouter";

const fadeIn = { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-50px" } };

export default function PlatformPage() {
  const { isDark } = useTheme();

  const pageBg = isDark ? "bg-[#0a0e14]" : "bg-background";
  const altBg = isDark ? "bg-[#0d1117]" : "bg-gray-50/80";
  const headingColor = isDark ? "text-white" : "text-gray-900";
  const subColor = isDark ? "text-gray-400" : "text-gray-600";
  const cardBg = isDark ? "bg-[#12161d] border-white/5" : "bg-white border-gray-200/80";
  const cardHover = isDark ? "hover:border-[#FF6B00]/20" : "hover:border-[#FF6B00]/30 hover:shadow-md";
  const mutedText = isDark ? "text-gray-500" : "text-gray-400";
  const archBg = isDark ? "bg-[#12161d] border-white/8" : "bg-white border-gray-200";
  const archLevelBg = isDark ? "bg-[#0d1117] border-white/5" : "bg-gray-50 border-gray-200";
  const integBg = isDark ? "bg-[#0d1117] border-white/5" : "bg-gray-50 border-gray-200";

  const pillars = [
    { icon: <Plus className="w-7 h-7" />, title: "Create", desc: "Build personalized training programs in seconds with AI that adapts to goals, injuries, equipment, and history.", bullets: ["AI-generated programs", "Body-area targeting", "Periodization templates", "Custom exercise library"] },
    { icon: <Users className="w-7 h-7" />, title: "Assign", desc: "Deploy plans to individuals, groups, or entire facilities. Programs auto-update as clients progress.", bullets: ["Individual & group assignment", "Facility-wide rollouts", "Tier-based difficulty", "Remote client delivery"] },
    { icon: <Activity className="w-7 h-7" />, title: "Track", desc: "Monitor every workout, compliance metric, and recovery signal in real time — zero spreadsheets.", bullets: ["Live workout feeds", "Compliance dashboards", "Performance trend charts", "Recovery scoring"] },
    { icon: <Settings className="w-7 h-7" />, title: "Adjust", desc: "The system auto-refines programs based on performance data, pain signals, and plateau detection.", bullets: ["Auto-adjusting intensity", "Plateau detection", "Injury-safe modifications", "Recovery-aware scheduling"] },
  ];

  const integrations = [
    { icon: <Heart className="w-6 h-6" />, name: "Apple Health" },
    { icon: <Activity className="w-6 h-6" />, name: "Google Fit" },
    { icon: <Smartphone className="w-6 h-6" />, name: "Wearables" },
    { icon: <CreditCard className="w-6 h-6" />, name: "Stripe" },
    { icon: <Zap className="w-6 h-6" />, name: "Zapier" },
    { icon: <Globe className="w-6 h-6" />, name: "Webhooks" },
    { icon: <BarChart3 className="w-6 h-6" />, name: "Analytics" },
    { icon: <Shield className="w-6 h-6" />, name: "HIPAA" },
  ];

  return (
    <div className={`min-h-screen ${pageBg} text-foreground font-sans overflow-x-hidden`}>
      <Navbar />

      {/* Hero */}
      <section className={`relative pt-32 pb-20 overflow-hidden ${pageBg} grid-bg`}>
        <div className="absolute top-[-5%] right-[-10%] w-[500px] h-[500px] bg-[#FF6B00] opacity-[0.06] blur-[180px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div {...fadeIn} className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#FF6B00]/30 bg-[#FF6B00]/10 text-[#FF6B00] text-sm font-medium mb-6">
              <Layers className="w-4 h-4" /> Platform Overview
            </div>
            <h1 className={`text-4xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-6 ${headingColor}`}>
              The Complete Coaching<br /><span className="gradient-text glow-text-orange">Operating System</span>
            </h1>
            <p className={`text-lg ${subColor} max-w-2xl leading-relaxed mb-8`}>
              P2P FitTech AI unifies program creation, client management, performance tracking, and intelligent auto-adjustment into one seamless platform built for coaches who scale.
            </p>
            <Link href="/sign-in" className="gradient-btn text-white px-8 py-3.5 rounded-full text-sm font-semibold inline-flex items-center gap-2">
              Start Building <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 4 Pillars */}
      <section className={`py-24 ${altBg}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeIn} className="text-center mb-16">
            <p className="text-sm font-semibold text-[#FF6B00] tracking-wide uppercase mb-3">Core Workflow</p>
            <h2 className={`text-3xl md:text-4xl font-bold ${headingColor} tracking-tight`}>
              Four pillars. <span className="gradient-text">One system.</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className={`${cardBg} ${cardHover} border rounded-2xl p-8 group cursor-pointer transition-all duration-300 glow-border-orange`}
              >
                <div className="w-14 h-14 bg-[#FF6B00]/10 rounded-xl flex items-center justify-center mb-6 text-[#FF6B00] group-hover:bg-[#FF6B00] group-hover:text-white group-hover:shadow-[0_0_25px_rgba(255,107,0,0.4)] transition-all duration-300">
                  {p.icon}
                </div>
                <h3 className={`text-xl font-bold ${headingColor} mb-3`}>{p.title}</h3>
                <p className={`${subColor} text-sm leading-relaxed mb-5`}>{p.desc}</p>
                <ul className="space-y-2.5">
                  {p.bullets.map((b, bi) => (
                    <li key={bi} className={`flex items-center gap-2.5 text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'} font-medium`}>
                      <CheckCircle2 className="w-4 h-4 text-[#FF6B00] shrink-0" /> {b}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Grid */}
      <section className={`py-24 ${pageBg}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeIn} className="text-center mb-16">
            <p className="text-sm font-semibold text-[#FF6B00] tracking-wide uppercase mb-3">Ecosystem</p>
            <h2 className={`text-3xl md:text-4xl font-bold ${headingColor} tracking-tight`}>
              Connects to what you <span className="gradient-text">already use</span>
            </h2>
            <p className={`mt-4 text-base ${subColor} max-w-lg mx-auto`}>
              Seamless integration with health platforms, payment systems, and automation tools.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {integrations.map((integ, i) => (
              <motion.div
                key={integ.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className={`${integBg} border rounded-xl p-6 flex flex-col items-center gap-3 text-center transition-all hover:border-[#FF6B00]/30 hover:shadow-sm`}
              >
                <div className="text-[#FF6B00]">{integ.icon}</div>
                <span className={`text-sm font-semibold ${headingColor}`}>{integ.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Diagram */}
      <section className={`py-24 ${altBg}`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeIn} className="text-center mb-16">
            <p className="text-sm font-semibold text-[#FF6B00] tracking-wide uppercase mb-3">Architecture</p>
            <h2 className={`text-3xl md:text-4xl font-bold ${headingColor} tracking-tight`}>
              Three layers. <span className="gradient-text">Infinite scale.</span>
            </h2>
          </motion.div>

          <motion.div {...fadeIn} className={`${archBg} border rounded-2xl p-8 md:p-12 space-y-6`}>
            {[
              { label: "Coach Layer", desc: "Program creation, client management, analytics dashboard, business automation", color: "bg-[#FF6B00]" },
              { label: "Platform Layer", desc: "AI engine, data pipeline, scheduling, notifications, payment processing", color: "bg-[#FF8C00]" },
              { label: "Client Layer", desc: "Mobile app, workout execution, progress tracking, habit coaching, recovery", color: "bg-[#FFB347]" },
            ].map((layer, i) => (
              <motion.div
                key={layer.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className={`${archLevelBg} border rounded-xl p-6 flex items-center gap-6`}
              >
                <div className={`${layer.color} w-3 h-16 rounded-full shrink-0 shadow-[0_0_12px_rgba(255,107,0,0.4)]`} />
                <div>
                  <h4 className={`font-bold text-lg mb-1 ${headingColor}`}>{layer.label}</h4>
                  <p className={`text-sm ${subColor}`}>{layer.desc}</p>
                </div>
              </motion.div>
            ))}

            <div className="flex justify-center gap-2 pt-4">
              {[0, 1].map((i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="w-px h-8 bg-[#FF6B00]/30" />
                  <div className="w-2 h-2 rounded-full bg-[#FF6B00]/50" />
                </div>
              ))}
            </div>
            <p className={`text-center text-xs ${mutedText} uppercase tracking-wider font-semibold`}>
              Data flows bidirectionally between all layers in real time
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className={`py-24 relative overflow-hidden ${isDark ? "bg-[#0d1117]" : "bg-gray-900"}`}>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#FF6B00] opacity-[0.08] blur-[150px] rounded-full pointer-events-none" />
        <motion.div {...fadeIn} className="max-w-3xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-white glow-text-orange">
            Start building your system
          </h2>
          <p className="text-lg text-gray-400 mb-10 max-w-lg mx-auto leading-relaxed">
            Join 2,000+ coaches and clinics already using P2P FitTech AI to scale their practice.
          </p>
          <Link href="/sign-in" className="gradient-btn text-white px-10 py-4 rounded-full font-semibold text-sm inline-block">
            Get Started Free
          </Link>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
