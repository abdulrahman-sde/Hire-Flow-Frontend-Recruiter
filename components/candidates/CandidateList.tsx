"use client";

import { useCandidates } from "@/hooks/useCandidates";
import { CandidateCard } from "./CandidateCard";
import { Users, Briefcase, ArrowRight } from "lucide-react";
import Link from "next/link";

export function CandidateList() {
  const { candidates, loading, stats } = useCandidates();

  if (loading) {
    return (
      <div className="space-y-8">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="space-y-3">
            <div className="h-5 w-48 bg-muted/30 animate-pulse rounded" />
            <div className="divide-y divide-border/30 rounded-xl border border-border/40 overflow-hidden">
              {Array.from({ length: 2 }).map((_, j) => (
                <div key={j} className="h-16 bg-muted/20 animate-pulse" />
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (candidates.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="h-12 w-12 rounded-xl bg-muted flex items-center justify-center mb-3">
          <Users className="h-6 w-6 text-muted-foreground" />
        </div>
        <h3 className="font-semibold">No candidates found</h3>
        <p className="text-muted-foreground text-sm mt-1 max-w-sm">
          Candidates will appear here once they apply to your job postings.
        </p>
      </div>
    );
  }

  // Group candidates by job
  const grouped = candidates.reduce(
    (acc, candidate) => {
      if (!acc[candidate.jobId]) {
        acc[candidate.jobId] = {
          jobId: candidate.jobId,
          jobTitle: candidate.jobTitle,
          candidates: [],
        };
      }
      acc[candidate.jobId].candidates.push(candidate);
      return acc;
    },
    {} as Record<
      string,
      {
        jobId: string;
        jobTitle: string;
        candidates: typeof candidates;
      }
    >,
  );

  const groups = Object.values(grouped);

  return (
    <div className="space-y-6">
      {/* Pipeline Stats — inline bar */}
      {stats && (
        <div className="flex flex-wrap items-center gap-y-2 text-sm">
          {[
            { label: "New", value: stats.new, color: "text-blue-600" },
            {
              label: "Screening",
              value: stats.screening,
              color: "text-amber-600",
            },
            {
              label: "Interviewed",
              value: stats.interviewed,
              color: "text-purple-600",
            },
            {
              label: "Shortlisted",
              value: stats.shortlisted,
              color: "text-emerald-600",
            },
            { label: "Rejected", value: stats.rejected, color: "text-red-500" },
          ].map((stage, i) => (
            <div key={stage.label} className="flex items-center">
              {i > 0 && <span className="mx-3 h-4 w-px bg-border/60" />}
              <span className={`font-bold tabular-nums ${stage.color}`}>
                {stage.value}
              </span>
              <span className="ml-1.5 text-muted-foreground text-xs">
                {stage.label}
              </span>
            </div>
          ))}
          <span className="mx-3 h-4 w-px bg-border/60 hidden sm:block" />
          <span className="text-xs text-muted-foreground hidden sm:block">
            {stats.total} total
          </span>
        </div>
      )}

      {/* Grouped by Job */}
      <div className="space-y-8">
        {groups.map((group) => (
          <div key={group.jobId}>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-primary" />
                {group.jobTitle} ({group.candidates.length})
              </h2>
              <Link
                href={`/jobs/${group.jobId}/candidates`}
                className="text-xs text-primary hover:underline flex items-center gap-1"
              >
                View with actions
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
            <div className="divide-y divide-border/30 rounded-xl border border-border/40 overflow-hidden">
              {group.candidates.map((candidate) => (
                <CandidateCard key={candidate.id} candidate={candidate} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
