"use client";

import { useState } from "react";
import GlassCard from "./ui/GlassCard";
import Button from "./ui/Button";

interface PromptEditorProps {
  template: string;
  onTemplateChange: (template: string) => void;
}

export default function PromptEditor({ template, onTemplateChange }: PromptEditorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [draft, setDraft] = useState(template);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  async function handleSave() {
    setSaving(true);
    setSaved(false);
    try {
      const res = await fetch("/api/prompt-template", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ template: draft }),
      });
      if (res.ok) {
        onTemplateChange(draft);
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <GlassCard hover={false} className="animate-fade-in-up" style={{ animationDelay: "0.1s" } as React.CSSProperties}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between cursor-pointer"
      >
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-terracotta/10 flex items-center justify-center flex-shrink-0">
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-terracotta"
            >
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
          </div>
          <h2 className="text-sm font-semibold text-foreground">프롬프트 설정</h2>
        </div>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`text-text-tertiary transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      <div
        className={`overflow-hidden transition-all duration-400 ease-in-out ${
          isOpen ? "max-h-[600px] opacity-100 mt-4" : "max-h-0 opacity-0"
        }`}
      >
        <p className="text-xs text-text-secondary mb-3">
          <code className="px-1.5 py-0.5 bg-terracotta/8 text-terracotta rounded text-[11px]">
            {"{{content}}"}
          </code>{" "}
          부분에 스크래핑된 웹사이트 콘텐츠가 삽입됩니다.
        </p>

        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          rows={10}
          className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/60 text-sm text-foreground leading-relaxed resize-y focus:border-terracotta/40 focus:ring-2 focus:ring-terracotta/10 transition-all duration-200 font-mono text-[13px]"
        />

        <div className="flex items-center justify-between mt-3">
          <p className="text-[11px] text-text-tertiary">
            {saved && "저장되었습니다."}
          </p>
          <Button
            variant="secondary"
            onClick={handleSave}
            loading={saving}
            className="text-xs"
          >
            프롬프트 저장
          </Button>
        </div>
      </div>
    </GlassCard>
  );
}
