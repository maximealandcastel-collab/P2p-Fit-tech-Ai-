import { Link, useLocation } from "wouter";
import { Menu, X, Sun, Moon, ChevronDown, Smartphone, UserCircle2, Dumbbell } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/context/ThemeContext";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isDark, toggle } = useTheme();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const logoSrc = `${import.meta.env.BASE_URL}images/p2p-logo.jpeg`;

  const isMobileActive = location === "/coach-app" || location === "/client-app";

  const staticLinks = [
    { label: "Home", href: "/" },
    { label: "Platform", href: "/platform" },
    { label: "Features", href: "/features" },
  ];

  const navBg = isDark
    ? scrolled
      ? "bg-[#0d1117]/95 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/20 py-3"
      : "bg-[#0d1117]/70 backdrop-blur-lg py-4"
    : scrolled
      ? "bg-white/95 backdrop-blur-xl border-b border-black/8 shadow-sm py-3"
      : "bg-white/80 backdrop-blur-lg py-4";

  const mobileBg = isDark
    ? "bg-[#0d1117]/98 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/30"
    : "bg-white/98 backdrop-blur-xl border-b border-black/8 shadow-md";

  const linkClass = isDark
    ? "text-sm font-medium text-gray-400 hover:text-[#FF6B00] transition-colors"
    : "text-sm font-medium text-gray-500 hover:text-[#FF6B00] transition-colors";

  const brandClass = isDark ? "text-white" : "text-gray-900";
  const mobileIconClass = isDark
    ? "md:hidden p-2 text-gray-400 hover:text-white transition-colors"
    : "md:hidden p-2 text-gray-500 hover:text-gray-900 transition-colors";

  const dropdownBg = isDark
    ? "bg-[#0d1117] border border-white/10 shadow-xl shadow-black/40"
    : "bg-white border border-black/8 shadow-xl shadow-black/10";

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-12">
          <Link href="/" className="flex items-center gap-3">
            <img src={logoSrc} alt="P2P FitTech AI" className="w-10 h-10 rounded-full object-cover" />
            <span className={`font-bold text-xl tracking-tight ${brandClass}`}>
              P2P FitTech AI
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {staticLinks.map((link) => (
              <Link key={link.href} href={link.href} className={linkClass}>
                {link.label}
              </Link>
            ))}

            {/* Mobile dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen((v) => !v)}
                className={`flex items-center gap-1 text-sm font-medium transition-colors ${
                  isMobileActive
                    ? "text-[#FF6B00]"
                    : isDark
                    ? "text-gray-400 hover:text-[#FF6B00]"
                    : "text-gray-500 hover:text-[#FF6B00]"
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                Mobile
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.15 }}
                    className={`absolute top-full left-1/2 -translate-x-1/2 mt-3 w-44 rounded-xl overflow-hidden ${dropdownBg}`}
                  >
                    <div className="p-1.5">
                      <Link
                        href="/coach-app"
                        onClick={() => setDropdownOpen(false)}
                        className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                          isDark
                            ? "text-gray-300 hover:text-[#FF6B00] hover:bg-[#FF6B00]/8"
                            : "text-gray-600 hover:text-[#FF6B00] hover:bg-orange-50"
                        }`}
                      >
                        <Dumbbell className="w-4 h-4 text-[#FF6B00]" />
                        Trainer
                      </Link>
                      <Link
                        href="/client-app"
                        onClick={() => setDropdownOpen(false)}
                        className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                          isDark
                            ? "text-gray-300 hover:text-[#FF6B00] hover:bg-[#FF6B00]/8"
                            : "text-gray-600 hover:text-[#FF6B00] hover:bg-orange-50"
                        }`}
                      >
                        <UserCircle2 className="w-4 h-4 text-[#FF6B00]" />
                        User
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={toggle}
              className={`p-2 rounded-full transition-colors ${
                isDark
                  ? "text-gray-400 hover:text-yellow-300 hover:bg-white/8"
                  : "text-gray-500 hover:text-[#FF6B00] hover:bg-orange-50"
              }`}
              aria-label="Toggle dark mode"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <Link
              href="/sign-in"
              className={`text-sm font-medium transition-colors ${
                isDark ? "text-gray-400 hover:text-white" : "text-gray-500 hover:text-gray-900"
              }`}
            >
              Sign In
            </Link>
            <Link href="/sign-in">
              <button className="gradient-btn text-white px-6 py-2.5 rounded-full text-sm font-semibold">
                Get Started
              </button>
            </Link>
          </div>

          <button
            className={mobileIconClass}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile hamburger menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className={`md:hidden absolute top-full left-0 w-full ${mobileBg}`}
          >
            <div className="flex flex-col p-6 gap-5">
              {staticLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={linkClass}
                >
                  {link.label}
                </Link>
              ))}

              {/* Mobile accordion for Mobile apps */}
              <div>
                <button
                  onClick={() => setMobileExpanded((v) => !v)}
                  className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
                    isMobileActive
                      ? "text-[#FF6B00]"
                      : isDark
                      ? "text-gray-400"
                      : "text-gray-500"
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  Mobile
                  <ChevronDown className={`w-3.5 h-3.5 ml-auto transition-transform duration-200 ${mobileExpanded ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {mobileExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="pl-5 pt-3 flex flex-col gap-3">
                        <Link
                          href="/coach-app"
                          onClick={() => { setMobileMenuOpen(false); setMobileExpanded(false); }}
                          className={`flex items-center gap-2 text-sm font-medium transition-colors ${isDark ? "text-gray-400 hover:text-[#FF6B00]" : "text-gray-500 hover:text-[#FF6B00]"}`}
                        >
                          <Dumbbell className="w-3.5 h-3.5 text-[#FF6B00]" /> Trainer
                        </Link>
                        <Link
                          href="/client-app"
                          onClick={() => { setMobileMenuOpen(false); setMobileExpanded(false); }}
                          className={`flex items-center gap-2 text-sm font-medium transition-colors ${isDark ? "text-gray-400 hover:text-[#FF6B00]" : "text-gray-500 hover:text-[#FF6B00]"}`}
                        >
                          <UserCircle2 className="w-3.5 h-3.5 text-[#FF6B00]" /> User
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className={`h-px w-full ${isDark ? "bg-white/5" : "bg-black/8"}`} />
              <div className="flex items-center justify-between">
                <Link
                  href="/sign-in"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-sm font-medium transition-colors ${
                    isDark ? "text-gray-400 hover:text-white" : "text-gray-500 hover:text-gray-900"
                  }`}
                >
                  Sign In
                </Link>
                <button
                  onClick={toggle}
                  className={`p-2 rounded-full transition-colors ${
                    isDark
                      ? "text-gray-400 hover:text-yellow-300"
                      : "text-gray-500 hover:text-[#FF6B00]"
                  }`}
                  aria-label="Toggle dark mode"
                >
                  {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>
              </div>
              <Link href="/sign-in" onClick={() => setMobileMenuOpen(false)}>
                <button className="gradient-btn text-white px-6 py-3 rounded-full text-sm font-semibold w-full">
                  Get Started
                </button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
