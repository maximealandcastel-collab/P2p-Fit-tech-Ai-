import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Zap, Check, Loader2, Phone } from "lucide-react";

const API = import.meta.env.BASE_URL?.replace(/\/p2p-website\/?$/, "") || "";

const PLANS = [
  {
    tier: "free",
    label: "Free",
    badge: "ALWAYS FREE",
    badgeColor: "bg-zinc-600",
    price: "$0",
    perks: [
      "Join the waitlist",
      "Early access notification",
      "Basic platform access",
      "Community membership",
    ],
    highlight: false,
    isFree: true,
  },
  {
    tier: "one_month",
    label: "1 Month",
    badge: "MOST POPULAR",
    badgeColor: "bg-[#FF6B00]",
    price: "$1.99",
    amountCents: 199,
    perks: [
      "Full AI coaching platform",
      "Access to 30+ AI trainer personas",
      "Personalized workout plans",
      "Personal trainer fees waived",
    ],
    highlight: true,
    isFree: false,
  },
] as const;

export default function WaitlistModal({ onClose }: { onClose: () => void }) {
  const [selected, setSelected] = useState<(typeof PLANS)[number]>(PLANS[0]);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return setError("Please enter your email");
    setLoading(true);
    setError("");

    try {
      fetch(`${API}/api/analytics/saas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event_type: "checkout_click",
          email: email.trim(),
          plan: selected.tier,
          amount_cents: selected.isFree ? 0 : (selected as { amountCents: number }).amountCents,
          page: "/",
        }),
      }).catch(() => {});
    } catch (_) {}

    if (selected.isFree) {
      await new Promise((r) => setTimeout(r, 800));
      setLoading(false);
      setDone(true);
      return;
    }

    const params = new URLSearchParams({ email: email.trim(), tier: selected.tier });
    if (phone.trim()) params.set("phone", phone.trim());
    window.location.href = `${API}/api/stripe/checkout?${params.toString()}`;
  }

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />

        <motion.div
          className="relative w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl"
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#FF6B00]/5 via-transparent to-transparent pointer-events-none" />

          <div className="relative px-6 pt-6 pb-4 border-b border-zinc-800 flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Zap className="w-4 h-4 text-[#FF6B00]" fill="currentColor" />
                <span className="text-xs font-bold tracking-widest text-[#FF6B00] uppercase">Join the Waitlist</span>
              </div>
              <h2 className="text-xl font-black text-white">Get Early Access</h2>
              <p className="text-zinc-500 text-xs mt-0.5">Lock in your spot before launch.</p>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-full text-zinc-500 hover:text-white hover:bg-zinc-800 transition mt-0.5">
              <X className="w-4 h-4" />
            </button>
          </div>

          {done ? (
            <div className="px-6 py-12 text-center">
              <div className="w-14 h-14 rounded-full bg-[#FF6B00]/15 flex items-center justify-center mx-auto mb-4">
                <Check className="w-7 h-7 text-[#FF6B00]" />
              </div>
              <h3 className="text-white font-black text-lg mb-2">You're on the list!</h3>
              <p className="text-zinc-400 text-sm">We'll notify you at <span className="text-white font-semibold">{email}</span> when we launch.</p>
              <button onClick={onClose} className="mt-6 text-xs text-zinc-500 hover:text-white transition">Close</button>
            </div>
          ) : (
            <>
              <div className="px-6 pt-5">
                <div className="grid grid-cols-2 gap-3 mb-5">
                  {PLANS.map((plan) => (
                    <button
                      key={plan.tier}
                      onClick={() => setSelected(plan)}
                      className={`relative rounded-xl border-2 p-4 text-left transition-all ${
                        selected.tier === plan.tier
                          ? "border-[#FF6B00] bg-[#FF6B00]/10"
                          : "border-zinc-700 bg-zinc-900 hover:border-zinc-500"
                      }`}
                    >
                      <span className={`absolute -top-2.5 left-1/2 -translate-x-1/2 ${plan.badgeColor} text-white text-[8px] font-black px-2 py-0.5 rounded-full tracking-wider uppercase whitespace-nowrap`}>
                        {plan.badge}
                      </span>
                      <div className="text-white font-black text-sm mb-0.5 mt-1">{plan.label}</div>
                      <div className="mt-2 text-2xl font-black text-white">{plan.price}</div>
                      <div className="text-zinc-500 text-[9px] mt-0.5">{plan.isFree ? "forever" : "one-time"}</div>
                    </button>
                  ))}
                </div>

                <ul className="space-y-1.5 mb-5">
                  {selected.perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-2 text-sm text-zinc-300">
                      <Check className="w-3.5 h-3.5 text-[#FF6B00] shrink-0" />
                      {perk}
                    </li>
                  ))}
                </ul>
              </div>

              <form onSubmit={handleSubmit} className="px-6 pb-6 space-y-3">
                <input
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 text-white text-sm placeholder-zinc-500 focus:outline-none focus:border-[#FF6B00] transition"
                />

                <div className="relative">
                  <Phone className="absolute left-3.5 top-3.5 w-3.5 h-3.5 text-zinc-600 pointer-events-none" />
                  <input
                    type="tel"
                    placeholder="Phone number (optional)"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl pl-10 pr-4 py-3 text-white text-sm placeholder-zinc-500 focus:outline-none focus:border-[#FF6B00] transition"
                  />
                </div>

                {error && <p className="text-red-400 text-xs">{error}</p>}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#FF6B00] hover:bg-[#FF7A10] text-white font-black py-3.5 rounded-xl text-sm tracking-wide transition-all disabled:opacity-60 flex items-center justify-center gap-2 shadow-lg shadow-[#FF6B00]/20"
                >
                  {loading ? (
                    <><Loader2 className="w-4 h-4 animate-spin" /> {selected.isFree ? "Joining…" : "Going to checkout…"}</>
                  ) : (
                    selected.isFree ? "Join for Free" : `Get Access — ${selected.price}`
                  )}
                </button>

                <p className="text-center text-zinc-600 text-[11px]">
                  {selected.isFree ? "No credit card required · No spam, ever" : "Secured by Stripe · No spam, ever"}
                </p>
              </form>
            </>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
