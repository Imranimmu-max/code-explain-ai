"use client";

import { motion } from "framer-motion";

export default function Hero({ onTryNow }: { onTryNow: () => void }) {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-[1200px] mx-auto text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4F46E5]/10 border border-[#4F46E5]/20 mb-6"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-[#4F46E5]" />
          <span className="text-[12px] font-medium text-[#4F46E5]">
            AI-Powered Code Understanding
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-[56px] font-bold text-white leading-tight tracking-tight"
        >
          Understand Code Faster
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="mt-4 text-[17px] text-[#9CA3AF] max-w-md mx-auto leading-relaxed"
        >
          Paste your code and get instant AI explanations.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="mt-8 flex items-center justify-center gap-3"
        >
          <button
            onClick={onTryNow}
            className="px-5 py-2.5 text-[14px] font-medium text-white bg-[#4F46E5] hover:bg-[#6366F1] rounded-xl transition-colors duration-200 cursor-pointer"
          >
            Try Now
          </button>
          <button
            onClick={onTryNow}
            className="px-5 py-2.5 text-[14px] font-medium text-[#9CA3AF] hover:text-white bg-white/[0.04] hover:bg-white/[0.08] rounded-xl transition-colors duration-200 border border-white/[0.06] cursor-pointer"
          >
            View Demo
          </button>
        </motion.div>
      </div>
    </section>
  );
}
