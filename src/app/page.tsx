"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import UrlInputForm from "@/components/UrlInputForm";
import PromptEditor from "@/components/PromptEditor";
import ProposalDisplay from "@/components/ProposalDisplay";
import ProposalList from "@/components/ProposalList";
import { DEFAULT_PROMPT_TEMPLATE } from "@/lib/constants";

export default function Home() {
  const [promptTemplate, setPromptTemplate] = useState(DEFAULT_PROMPT_TEMPLATE);
  const [proposal, setProposal] = useState<string | null>(null);
  const [sourceUrl, setSourceUrl] = useState("");
  const [scrapedContent, setScrapedContent] = useState("");
  const [title, setTitle] = useState("");
  const [listRefreshKey, setListRefreshKey] = useState(0);

  useEffect(() => {
    fetch("/api/prompt-template")
      .then((res) => res.json())
      .then((data) => {
        if (data.template) setPromptTemplate(data.template);
      })
      .catch(() => {});
  }, []);

  function handleGenerate(data: {
    url: string;
    scrapedContent: string;
    title: string;
    proposal: string;
  }) {
    setSourceUrl(data.url);
    setScrapedContent(data.scrapedContent);
    setTitle(data.title);
    setProposal(data.proposal);
  }

  function handleSaved() {
    setListRefreshKey((k) => k + 1);
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 px-6 md:px-10 pb-12">
        <div className="max-w-7xl mx-auto">
          {/* Hero text */}
          <div className="mb-8 mt-2">
            <h2 className="font-[family-name:var(--font-dm-serif)] text-3xl md:text-4xl text-foreground tracking-tight leading-tight">
              URL 하나로,<br />
              <span className="text-terracotta">전문 제안서</span>를 만듭니다.
            </h2>
            <p className="mt-3 text-sm text-text-secondary max-w-md leading-relaxed">
              웹사이트 URL을 입력하면 AI가 콘텐츠를 분석하여 맞춤형 제안서를 자동으로 생성합니다.
            </p>
          </div>

          {/* Two-column layout */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6">
            {/* Left column */}
            <div className="space-y-6">
              <UrlInputForm
                promptTemplate={promptTemplate}
                onGenerate={handleGenerate}
              />

              <PromptEditor
                template={promptTemplate}
                onTemplateChange={setPromptTemplate}
              />

              {proposal && (
                <ProposalDisplay
                  proposal={proposal}
                  sourceUrl={sourceUrl}
                  scrapedContent={scrapedContent}
                  promptUsed={promptTemplate}
                  title={title}
                  onSaved={handleSaved}
                />
              )}
            </div>

            {/* Right column */}
            <div className="lg:sticky lg:top-6 lg:self-start">
              <ProposalList refreshKey={listRefreshKey} />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center">
        <p className="text-[11px] text-text-tertiary">
          Proposer — Powered by Claude Opus 4.6 via OpenRouter
        </p>
      </footer>
    </div>
  );
}
