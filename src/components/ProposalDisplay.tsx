"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import GlassCard from "./ui/GlassCard";
import Button from "./ui/Button";

interface ProposalDisplayProps {
  proposal: string;
  sourceUrl: string;
  scrapedContent: string;
  promptUsed: string;
  title: string;
  onSaved?: () => void;
}

export default function ProposalDisplay({
  proposal,
  sourceUrl,
  scrapedContent,
  promptUsed,
  title,
  onSaved,
}: ProposalDisplayProps) {
  const [saving, setSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  async function handleSave() {
    setSaving(true);
    try {
      const res = await fetch("/api/proposals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source_url: sourceUrl,
          scraped_content: scrapedContent,
          prompt_used: promptUsed,
          generated_proposal: proposal,
          title,
        }),
      });
      if (res.ok) {
        setIsSaved(true);
        onSaved?.();
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(proposal);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <GlassCard hover={false} className="animate-fade-in-up" style={{ animationDelay: "0.15s" } as React.CSSProperties}>
      {/* Header bar */}
      <div className="flex items-center justify-between mb-5 pb-4 border-b border-black/5">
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
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-foreground">생성된 제안서</h2>
            <p className="text-[11px] text-text-tertiary truncate max-w-[200px] sm:max-w-[400px]">
              {title}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" onClick={handleCopy} className="text-xs px-3">
            {copied ? (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-600">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                복사됨
              </>
            ) : (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                복사
              </>
            )}
          </Button>
          {!isSaved && (
            <Button variant="secondary" onClick={handleSave} loading={saving} className="text-xs">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                <polyline points="17 21 17 13 7 13 7 21" />
                <polyline points="7 3 7 8 15 8" />
              </svg>
              저장
            </Button>
          )}
          {isSaved && (
            <span className="text-xs text-emerald-600 font-medium px-3">저장 완료</span>
          )}
        </div>
      </div>

      {/* Markdown content */}
      <div className="prose-proposal">
        <ReactMarkdown>{proposal}</ReactMarkdown>
      </div>
    </GlassCard>
  );
}
