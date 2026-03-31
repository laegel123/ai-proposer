"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import ReactMarkdown from "react-markdown";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import Spinner from "@/components/ui/Spinner";
import type { Proposal } from "@/types";

export default function ProposalDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [proposal, setProposal] = useState<Proposal | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!params.id) return;
    fetch(`/api/proposals/${params.id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.id) setProposal(data);
      })
      .finally(() => setLoading(false));
  }, [params.id]);

  async function handleCopy() {
    if (!proposal) return;
    await navigator.clipboard.writeText(proposal.generated_proposal);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!proposal) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-text-secondary">제안서를 찾을 수 없습니다.</p>
        <Button variant="secondary" onClick={() => router.push("/")}>
          돌아가기
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top bar */}
      <header className="w-full py-5 px-6 md:px-10">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Button variant="ghost" onClick={() => router.push("/")} className="text-xs gap-1.5">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            돌아가기
          </Button>

          <Button variant="ghost" onClick={handleCopy} className="text-xs">
            {copied ? "복사됨" : "클립보드 복사"}
          </Button>
        </div>
      </header>

      <main className="flex-1 px-6 md:px-10 pb-16">
        <div className="max-w-4xl mx-auto">
          {/* Meta info */}
          <div className="mb-6">
            <h1 className="font-[family-name:var(--font-dm-serif)] text-2xl md:text-3xl text-foreground tracking-tight">
              {proposal.title}
            </h1>
            <div className="mt-2 flex items-center gap-3 text-xs text-text-tertiary">
              <span>{new URL(proposal.source_url).hostname}</span>
              <span>·</span>
              <span>
                {new Date(proposal.created_at).toLocaleDateString("ko-KR", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </div>
          </div>

          {/* Proposal content */}
          <GlassCard hover={false}>
            <div className="prose-proposal">
              <ReactMarkdown>{proposal.generated_proposal}</ReactMarkdown>
            </div>
          </GlassCard>
        </div>
      </main>
    </div>
  );
}
