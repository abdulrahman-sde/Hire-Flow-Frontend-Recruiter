"use client";

import { useCandidates } from "@/hooks/useCandidates";

const stages = [
  { key: "new", label: "New", color: "bg-info" },
  { key: "screening", label: "Screening", color: "bg-warning" },
  { key: "interviewed", label: "Interviewed", color: "bg-primary" },
  { key: "shortlisted", label: "Shortlisted", color: "bg-success" },
  { key: "rejected", label: "Rejected", color: "bg-destructive" },
] as const;

export function PipelineOverview() {
  const { stats, loading } = useCandidates();

  return (
    <div>
      <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
        Pipeline Overview
      </h2>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-6 bg-muted/30 animate-pulse rounded" />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {stages.map((stage) => {
            const count = stats[stage.key as keyof typeof stats] as number;
            const percentage =
              stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;

            return (
              <div key={stage.key} className="flex items-center gap-3">
                <span className="text-xs text-muted-foreground w-20 shrink-0">
                  {stage.label}
                </span>
                <div className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden">
                  <div
                    className={`h-full rounded-full ${stage.color} transition-all duration-500`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="text-xs font-medium tabular-nums w-6 text-right">
                  {count}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
