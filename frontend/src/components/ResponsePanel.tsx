"use client";

import { motion, AnimatePresence } from "framer-motion";

export interface ExplanationData {
  summary: string;
  lineByLineExplanation: string[];
  output: string;
  complexity: string;
}

interface ResponsePanelProps {
  data: ExplanationData | null;
  isLoading: boolean;
}

function SkeletonBlock({ width = "100%" }: { width?: string }) {
  return (
    <div
      className="h-3 bg-white/[0.04] rounded animate-pulse"
      style={{ width }}
    />
  );
}

function LoadingSkeleton() {
  return (
    <div className="space-y-6 p-5">
      <div className="space-y-3">
        <SkeletonBlock width="40%" />
        <SkeletonBlock width="100%" />
        <SkeletonBlock width="85%" />
      </div>
      <div className="space-y-3">
        <SkeletonBlock width="50%" />
        <SkeletonBlock width="95%" />
        <SkeletonBlock width="80%" />
        <SkeletonBlock width="90%" />
      </div>
      <div className="space-y-3">
        <SkeletonBlock width="35%" />
        <SkeletonBlock width="60%" />
      </div>
    </div>
  );
}

function SectionTitle({
  icon,
  title,
}: {
  icon: React.ReactNode;
  title: string;
}) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <div className="w-6 h-6 rounded-md bg-[#4F46E5]/10 flex items-center justify-center text-[#4F46E5]">
        {icon}
      </div>
      <h3 className="text-[13px] font-semibold text-white uppercase tracking-wider">
        {title}
      </h3>
    </div>
  );
}

export default function ResponsePanel({ data, isLoading }: ResponsePanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="flex flex-col bg-[#161B22] rounded-2xl border border-white/[0.06] overflow-hidden h-full"
    >
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06]">
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#4F46E5"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16v-4" />
          <path d="M12 8h.01" />
        </svg>
        <span className="text-[13px] font-medium text-white">
          AI Explanation
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto min-h-[400px]">
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <LoadingSkeleton />
            </motion.div>
          ) : data ? (
            <motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="p-5 space-y-6"
            >
              {/* Summary */}
              <div>
                <SectionTitle
                  icon={
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                    </svg>
                  }
                  title="Summary"
                />
                <p className="text-[14px] text-[#9CA3AF] leading-relaxed">
                  {data.summary}
                </p>
              </div>

              {/* Line-by-line */}
              <div>
                <SectionTitle
                  icon={
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="8" y1="6" x2="21" y2="6" />
                      <line x1="8" y1="12" x2="21" y2="12" />
                      <line x1="8" y1="18" x2="21" y2="18" />
                      <line x1="3" y1="6" x2="3.01" y2="6" />
                      <line x1="3" y1="12" x2="3.01" y2="12" />
                      <line x1="3" y1="18" x2="3.01" y2="18" />
                    </svg>
                  }
                  title="Line-by-Line"
                />
                <div className="space-y-2">
                  {data.lineByLineExplanation.map((explanation, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -4 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2, delay: index * 0.05 }}
                      className="flex gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]"
                    >
                      <div className="flex-shrink-0 w-5 h-5 mt-0.5 rounded-md bg-[#4F46E5]/10 flex items-center justify-center">
                        <span className="text-[10px] font-mono font-bold text-[#4F46E5]">
                          {index + 1}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <p className="text-[13px] text-[#9CA3AF] leading-relaxed">
                          {explanation}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Output */}
              <div>
                <SectionTitle
                  icon={
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="4 17 10 11 4 5" />
                      <line x1="12" y1="19" x2="20" y2="19" />
                    </svg>
                  }
                  title="Output"
                />
                <div className="bg-white/[0.02] border border-white/[0.04] rounded-xl p-3">
                  <code className="text-[13px] font-mono text-emerald-400">
                    {data.output}
                  </code>
                </div>
              </div>

              {/* Complexity */}
              <div>
                <SectionTitle
                  icon={
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  }
                  title="Complexity"
                />
                <div className="inline-flex items-center gap-2 bg-white/[0.02] border border-white/[0.04] rounded-xl px-3 py-2">
                  <span className="text-[13px] font-mono font-semibold text-amber-400">
                    {data.complexity}
                  </span>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center h-full min-h-[400px] text-center px-6"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center mb-4">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#9CA3AF"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
              <p className="text-[14px] text-[#9CA3AF] mb-1">
                No explanation yet
              </p>
              <p className="text-[12px] text-[#9CA3AF]/60">
                Write or paste code, then click{" "}
                <span className="text-[#4F46E5] font-medium">Explain</span>
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
