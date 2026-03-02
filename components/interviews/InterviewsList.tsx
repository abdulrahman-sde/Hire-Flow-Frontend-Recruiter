"use client";

import { useInterviews } from "@/hooks/useInterviews";
import { Badge } from "@/components/ui/badge";
import { Clock, CheckCircle2, Video, Calendar, ArrowRight } from "lucide-react";
import Link from "next/link";

export function InterviewsList() {
  const { interviews, loading } = useInterviews();

  if (loading) {
    return (
      <div className="divide-y divide-border/30 rounded-xl border border-border/40 overflow-hidden">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-18 bg-muted/20 animate-pulse" />
        ))}
      </div>
    );
  }

  if (interviews.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="mx-auto w-12 h-12 rounded-xl bg-muted flex items-center justify-center mb-3">
          <Video className="h-6 w-6 text-muted-foreground" />
        </div>
        <h3 className="font-semibold">No interviews yet</h3>
        <p className="text-muted-foreground text-sm mt-1 max-w-sm mx-auto">
          Interviews will appear here once candidates are scheduled for AI
          interviews.
        </p>
      </div>
    );
  }

  const pending = interviews.filter((i) => i.status === "pending");
  const completed = interviews.filter((i) => i.status === "completed");

  return (
    <div className="space-y-8">
      {/* Pending Interviews */}
      {pending.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
            <Clock className="h-4 w-4 text-amber-500" />
            Pending ({pending.length})
          </h2>
          <div className="divide-y divide-border/30 rounded-xl border border-border/40 overflow-hidden">
            {pending.map((interview) => {
              const date = new Date(interview.scheduledAt);
              return (
                <div
                  key={interview.id}
                  className="flex items-center gap-4 px-4 py-3.5 hover:bg-muted/20 transition-colors"
                >
                  <div className="flex flex-col items-center min-w-[36px]">
                    <span className="text-[10px] font-medium uppercase text-muted-foreground leading-none">
                      {date.toLocaleDateString("en-US", { month: "short" })}
                    </span>
                    <span className="text-base font-bold leading-tight">
                      {date.getDate()}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-sm font-medium truncate block">
                      {interview.candidateName}
                    </span>
                    <span className="text-xs text-muted-foreground truncate block">
                      {interview.jobTitle}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground shrink-0 flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {date.toLocaleString("en-US", {
                      weekday: "short",
                      hour: "numeric",
                      minute: "2-digit",
                    })}
                  </span>
                  <span className="text-xs text-muted-foreground shrink-0 hidden sm:block">
                    {interview.duration} min
                  </span>
                  <Badge
                    variant="outline"
                    className="rounded-full text-[10px] bg-amber-500/10 text-amber-600 border-amber-200 shrink-0"
                  >
                    Pending
                  </Badge>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Completed Interviews */}
      {completed.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
            Completed ({completed.length})
          </h2>
          <div className="divide-y divide-border/30 rounded-xl border border-border/40 overflow-hidden">
            {completed.map((interview) => (
              <Link
                key={interview.id}
                href={`/interviews/${interview.id}`}
                className="group flex items-center gap-4 px-4 py-3.5 hover:bg-muted/20 transition-colors"
              >
                <div className="h-8 w-8 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-sm font-medium truncate block group-hover:text-primary transition-colors">
                    {interview.candidateName}
                  </span>
                  <span className="text-xs text-muted-foreground truncate block">
                    {interview.jobTitle}
                  </span>
                </div>
                <span className="text-xs text-muted-foreground shrink-0 hidden sm:block">
                  {new Date(interview.completedAt!).toLocaleDateString(
                    "en-US",
                    { month: "short", day: "numeric" },
                  )}
                </span>
                {interview.report && (
                  <span className="text-sm font-bold tabular-nums text-emerald-600 shrink-0">
                    {interview.report.overallScore}
                  </span>
                )}
                <ArrowRight className="h-4 w-4 text-muted-foreground/40 group-hover:text-primary transition-colors shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
