"use client";

import { useState, useRef, useCallback } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CodeEditor from "@/components/CodeEditor";
import ResponsePanel from "@/components/ResponsePanel";
import { ExplanationData } from "@/components/ResponsePanel";

export default function Home() {
  const [explanation, setExplanation] = useState<ExplanationData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const editorRef = useRef<HTMLDivElement>(null);

  const scrollToEditor = useCallback(() => {
    editorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const handleExplain = useCallback(
    async (code: string, language: string) => {
      setIsLoading(true);
      setExplanation(null);

      try {
        const response = await fetch("http://localhost:5000/api/explain", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ code, language }),
        });

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.error || errorData.summary || `Failed to fetch explanation from server: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        setExplanation(data);
      } catch (error: any) {
        console.error("Error fetching explanation:", error);
        setExplanation({
          summary: error.message || "Error occurred while analyzing your code. Please check your backend server.",
          lineByLineExplanation: [],
          output: "Error",
          complexity: "Unknown"
        });
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  return (
    <main className="flex-1">
      <Navbar />
      <Hero onTryNow={scrollToEditor} />

      {/* Explainer Section */}
      <section
        ref={editorRef}
        id="explainer"
        className="px-6 pb-24 scroll-mt-20"
      >
        <div className="max-w-[1200px] mx-auto">
          {/* Section label */}
          <div className="flex items-center gap-2 mb-6">
            <div className="w-1 h-4 bg-[#4F46E5] rounded-full" />
            <span className="text-[13px] font-medium text-[#9CA3AF] uppercase tracking-wider">
              Code Explainer
            </span>
          </div>

          {/* Split layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <CodeEditor onExplain={handleExplain} isLoading={isLoading} />
            <ResponsePanel data={explanation} isLoading={isLoading} />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] py-8 px-6">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between">
          <span className="text-[12px] text-[#9CA3AF]/60">
            © 2026 CodeExplain AI
          </span>
          <span className="text-[12px] text-[#9CA3AF]/40">
            Built for learners
          </span>
        </div>
      </footer>
    </main>
  );
}
