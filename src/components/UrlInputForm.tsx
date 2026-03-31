"use client";

import { useState } from "react";
import GlassCard from "./ui/GlassCard";
import Button from "./ui/Button";
import Spinner from "./ui/Spinner";

interface UrlInputFormProps {
  promptTemplate: string;
  onGenerate: (data: {
    url: string;
    scrapedContent: string;
    title: string;
    proposal: string;
  }) => void;
}

type Step = "idle" | "scraping" | "generating" | "done" | "error";

export default function UrlInputForm({ promptTemplate, onGenerate }: UrlInputFormProps) {
  const [url, setUrl] = useState("");
  const [step, setStep] = useState<Step>("idle");
  const [error, setError] = useState<string | null>(null);

  const stepLabels: Record<Step, string> = {
    idle: "",
    scraping: "웹사이트 콘텐츠를 분석하고 있습니다...",
    generating: "AI가 제안서를 작성하고 있습니다...",
    done: "제안서가 생성되었습니다!",
    error: "",
  };

  const isLoading = step === "scraping" || step === "generating";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!url.trim() || isLoading) return;

    setError(null);
    setStep("scraping");

    try {
      const scrapeRes = await fetch("/api/scrape", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim() }),
      });

      if (!scrapeRes.ok) {
        const data = await scrapeRes.json();
        throw new Error(data.error || "스크래핑에 실패했습니다.");
      }

      const { content, title } = await scrapeRes.json();

      setStep("generating");

      const genRes = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content, promptTemplate }),
      });

      if (!genRes.ok) {
        const data = await genRes.json();
        throw new Error(data.error || "제안서 생성에 실패했습니다.");
      }

      const { proposal } = await genRes.json();

      setStep("done");
      onGenerate({ url: url.trim(), scrapedContent: content, title, proposal });
    } catch (err) {
      setStep("error");
      setError(err instanceof Error ? err.message : "알 수 없는 오류가 발생했습니다.");
    }
  }

  return (
    <GlassCard hover={false} className="animate-fade-in-up">
      <form onSubmit={handleSubmit}>
        <div className="flex items-center gap-2 mb-4">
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
              <circle cx="12" cy="12" r="10" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
          </div>
          <h2 className="text-sm font-semibold text-foreground">URL 입력</h2>
        </div>

        <div className="flex gap-3">
          <div className="flex-1 relative">
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              disabled={isLoading}
              className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/60 text-sm text-foreground placeholder:text-text-tertiary focus:border-terracotta/40 focus:ring-2 focus:ring-terracotta/10 transition-all duration-200 disabled:opacity-50"
            />
          </div>
          <Button type="submit" loading={isLoading} disabled={!url.trim()}>
            {isLoading ? "생성 중" : "제안서 생성"}
          </Button>
        </div>

        {/* Status bar */}
        {(isLoading || step === "done") && (
          <div className="mt-4 flex items-center gap-2.5 text-xs">
            {isLoading && <Spinner size="sm" />}
            {step === "done" && (
              <div className="w-4 h-4 rounded-full bg-emerald-100 flex items-center justify-center">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-600">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
            )}
            <span className={step === "done" ? "text-emerald-700" : "text-text-secondary"}>
              {stepLabels[step]}
            </span>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="mt-4 px-4 py-3 rounded-xl bg-red-50/80 border border-red-200/60 text-sm text-red-700">
            {error}
          </div>
        )}
      </form>
    </GlassCard>
  );
}
