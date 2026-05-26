"use client";

import { useState } from "react";
import Editor from "@monaco-editor/react";
import { motion } from "framer-motion";

const LANGUAGES = [
  { value: "cpp", label: "C++" },
  { value: "c", label: "C" },
  { value: "python", label: "Python" },
  { value: "java", label: "Java" },
];

const DEFAULT_CODE: Record<string, string> = {
  cpp: `#include <iostream>
using namespace std;

int main() {
    for(int i = 0; i < 5; i++) {
        cout << i << " ";
    }
    return 0;
}`,
  c: `#include <stdio.h>

int main() {
    for(int i = 0; i < 5; i++) {
        printf("%d ", i);
    }
    return 0;
}`,
  python: `for i in range(5):
    print(i, end=" ")`,
  java: `public class Main {
    public static void main(String[] args) {
        for(int i = 0; i < 5; i++) {
            System.out.print(i + " ");
        }
    }
}`,
};

interface CodeEditorProps {
  onExplain: (code: string, language: string) => void;
  isLoading: boolean;
}

export default function CodeEditor({ onExplain, isLoading }: CodeEditorProps) {
  const [language, setLanguage] = useState("cpp");
  const [code, setCode] = useState(DEFAULT_CODE["cpp"]);

  const handleLanguageChange = (lang: string) => {
    setLanguage(lang);
    setCode(DEFAULT_CODE[lang]);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="flex flex-col bg-[#161B22] rounded-2xl border border-white/[0.06] overflow-hidden h-full"
    >
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.06]">
        <div className="flex items-center gap-2">
          {/* Language selector */}
          <div className="relative">
            <select
              id="language-selector"
              value={language}
              onChange={(e) => handleLanguageChange(e.target.value)}
              className="appearance-none bg-white/[0.04] border border-white/[0.06] text-[13px] text-white rounded-lg px-3 py-1.5 pr-8 cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#4F46E5]/50 transition-all"
            >
              {LANGUAGES.map((lang) => (
                <option
                  key={lang.value}
                  value={lang.value}
                  className="bg-[#161B22]"
                >
                  {lang.label}
                </option>
              ))}
            </select>
            <svg
              className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none"
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#9CA3AF"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>
          <span className="text-[11px] text-[#9CA3AF] hidden sm:inline">
            Paste or edit your code
          </span>
        </div>

        {/* Explain button */}
        <button
          id="explain-button"
          onClick={() => onExplain(code, language)}
          disabled={isLoading || !code.trim()}
          className="flex items-center gap-2 px-4 py-1.5 text-[13px] font-medium text-white bg-[#4F46E5] hover:bg-[#6366F1] disabled:opacity-40 disabled:cursor-not-allowed rounded-lg transition-colors duration-200 cursor-pointer"
        >
          {isLoading ? (
            <>
              <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Thinking...
            </>
          ) : (
            <>
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
              Explain
            </>
          )}
        </button>
      </div>

      {/* Editor */}
      <div className="flex-1 min-h-[400px]">
        <Editor
          height="100%"
          language={language === "cpp" ? "cpp" : language}
          value={code}
          onChange={(value) => setCode(value || "")}
          theme="vs-dark"
          options={{
            fontSize: 14,
            fontFamily: "'JetBrains Mono', monospace",
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            padding: { top: 16, bottom: 16 },
            lineNumbers: "on",
            renderLineHighlight: "none",
            overviewRulerLanes: 0,
            hideCursorInOverviewRuler: true,
            overviewRulerBorder: false,
            scrollbar: {
              verticalScrollbarSize: 6,
              horizontalScrollbarSize: 6,
            },
            wordWrap: "on",
            contextmenu: false,
            tabSize: 4,
          }}
        />
      </div>
    </motion.div>
  );
}
