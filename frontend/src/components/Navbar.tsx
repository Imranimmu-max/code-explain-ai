"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0F1117]/80 backdrop-blur-xl border-b border-white/[0.06]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-7 h-7 rounded-lg bg-[#4F46E5] flex items-center justify-center">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="16 18 22 12 16 6" />
              <polyline points="8 6 2 12 8 18" />
            </svg>
          </div>
          <span className="text-[15px] font-semibold text-white tracking-tight">
            CodeExplain AI
          </span>
        </a>

        {/* Nav Links */}
        <div className="flex items-center gap-1">
          {["Features", "Pricing"].map((item) => (
            <a
              key={item}
              href="#"
              className="px-3 py-1.5 text-[13px] text-[#9CA3AF] hover:text-white transition-colors duration-200 rounded-lg hover:bg-white/[0.04]"
            >
              {item}
            </a>
          ))}
          <a
            href="#"
            className="ml-2 px-4 py-1.5 text-[13px] font-medium text-white bg-white/[0.06] hover:bg-white/[0.1] rounded-lg transition-colors duration-200 border border-white/[0.06]"
          >
            Login
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
