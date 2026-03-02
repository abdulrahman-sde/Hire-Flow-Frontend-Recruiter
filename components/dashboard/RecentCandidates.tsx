"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { useCandidates } from "@/hooks/useCandidates";
import { ArrowRight } from "lucide-react";

const statusConfig: Record<string, { label: string; className: string }> = {
  new: { label: "New", className: "bg-info/10 text-info border-info/20" },
  screening: {
    label: "Screening",
    className: "bg-warning/10 text-warning border-warning/20",
  },
  interviewed: {
    label: "Interviewed",
    className: "bg-primary/10 text-primary border-primary/20",
  },
  shortlisted: {
    label: "Shortlisted",
    className: "bg-success/10 text-success border-success/20",
  },
  rejected: {
    label: "Rejected",
    className: "bg-destructive/10 text-destructive border-destructive/20",
  },
};

export function RecentCandidates() {
  const { candidates, loading } = useCandidates();

  const recent = candidates
    .sort(
      (a, b) =>
        new Date(b.appliedAt).getTime() - new Date(a.appliedAt).getTime(),
    )
    .slice(0, 5);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Recent Candidates
        </h2>
        <Link
          href="/candidates"
          className="text-xs text-primary hover:underline inline-flex items-center gap-1"
        >
          View All
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>

      {loading ? (
        <div className="space-y-0 divide-y divide-border/40">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-14 bg-muted/30 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border/40">
          <table className="w-full">
            <thead>
              <tr className="bg-muted/30">
                <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground">
                  Candidate
                </th>
                <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground hidden sm:table-cell">
                  Job
                </th>
                <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground">
                  Match
                </th>
                <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {recent.map((c) => {
                const config = statusConfig[c.status];
                return (
                  <tr
                    key={c.id}
                    className="hover:bg-muted/20 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-[10px] font-semibold">
                          {c.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                        <span className="text-sm font-medium truncate">
                          {c.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden sm:table-cell">
                      <span className="text-sm text-muted-foreground truncate">
                        {c.jobTitle}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm font-semibold tabular-nums">
                        {c.matchScore}%
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <Badge
                        variant="outline"
                        className={`text-[10px] rounded-full ${config.className}`}
                      >
                        {config.label}
                      </Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
