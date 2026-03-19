import { useState } from "react";
import { motion } from "framer-motion";
import { X, Copy, CheckCheck, Star, Smartphone } from "lucide-react";

const ACCESS_CODE = "MAXP210";

export default function WaitlistSuccess({ tier, onClose }: { tier: string; onClose: () => void }) {
  const [copied, setCopied] = useState(false);

  function copy() {
    navigator.clipboard.writeText(ACCESS_CODE).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  const tierLabel =
    tier === "two_year" ? "2 Years Access" :
    tier === "one_month" ? "1 Month Access" :
    "2 Months Access";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/85 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        className="relative w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl text-center"
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: "spring", damping: 20, stiffness: 280 }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#FF6B00]/8 via-transparent to-transparent pointer-events-none" />
        <button onClick={onClose} className="absolute top-4 right-4 p-1.5 rounded-full text-zinc-500 hover:text-white hover:bg-zinc-800 transition z-10">
          <X className="w-4 h-4" />
        </button>

        <div className="relative px-8 pt-10 pb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.15, type: "spring", damping: 15 }}
            className="w-16 h-16 bg-[#FF6B00]/15 border border-[#FF6B00]/30 rounded-2xl flex items-center justify-center mx-auto mb-5"
          >
            <Star className="w-8 h-8 text-[#FF6B00]" fill="currentColor" />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <p className="text-xs font-bold tracking-widest text-[#FF6B00] uppercase mb-2">You're In!</p>
            <h2 className="text-2xl font-black text-white mb-1">Payment Confirmed</h2>
            <p className="text-zinc-400 text-sm mb-6">{tierLabel} — your spot is locked.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-zinc-900 border border-zinc-700 rounded-xl p-5 mb-5"
          >
            <p className="text-zinc-400 text-xs mb-3">Your exclusive access code</p>
            <div className="flex items-center justify-center gap-3 mb-3">
              <span className="text-4xl font-black text-white tracking-[0.2em]">{ACCESS_CODE}</span>
            </div>
            <button
              onClick={copy}
              className="flex items-center gap-2 mx-auto text-sm font-semibold text-[#FF6B00] hover:text-[#FF8C00] transition"
            >
              {copied ? <CheckCheck className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? "Copied!" : "Copy code"}
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4 mb-6 flex items-start gap-3 text-left"
          >
            <Smartphone className="w-5 h-5 text-[#FF6B00] shrink-0 mt-0.5" />
            <p className="text-zinc-400 text-xs leading-relaxed">
              <span className="text-white font-semibold">Save this code.</span> When the P2P FitTech AI app launches and you download it, enter <span className="text-[#FF6B00] font-bold">{ACCESS_CODE}</span> to activate your access.
            </p>
          </motion.div>

          <button
            onClick={onClose}
            className="w-full bg-[#FF6B00] hover:bg-[#FF7A10] text-white font-black py-3 rounded-xl text-sm transition"
          >
            Done
          </button>
        </div>
      </motion.div>
    </div>
  );
}
