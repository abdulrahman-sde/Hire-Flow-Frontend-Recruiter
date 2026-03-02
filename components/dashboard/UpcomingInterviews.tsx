"use client";

import Link from "next/link";
import { useInterviews } from "@/hooks/useInterviews";
import { Calendar, Video, ArrowRight } from "lucide-react";

export function UpcomingInterviews() {
  const { interviews, loading } = useInterviews();

  const upcoming = interviews
    .filter((i) => i.status === "pending")
    .sort(
      (a, b) =>
        new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime(),
    )
    .slice(0, 3);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Upcoming Interviews
        </h2>
        <Link
          href="/interviews"
          className="text-xs text-primary hover:underline inline-flex items-center gap-1"
        >
          View All
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>

      {loading ? (
        <div className="space-y-0 divide-y divide-border/40">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-16 bg-muted/30 animate-pulse" />
          ))}
        </div>
      ) : upcoming.length === 0 ? (
        <p className="text-sm text-muted-foreground py-6 text-center">
          No upcoming interviews scheduled
        </p>
      ) : (
        <div className="divide-y divide-border/30 rounded-xl border border-border/40 overflow-hidden">
          {upcoming.map((interview) => {
            const date = new Date(interview.scheduledAt);
            return (
              <div
                key={interview.id}
                className="flex items-center gap-4 px-4 py-3 hover:bg-muted/20 transition-colors"
              >
                <div className="flex flex-col items-center justify-center min-w-[40px]">
                  <span className="text-[10px] font-medium uppercase text-muted-foreground leading-none">
                    {date.toLocaleDateString("en-US", { month: "short" })}
                  </span>
                  <span className="text-lg font-bold leading-tight">
                    {date.getDate()}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">
                    {interview.candidateName}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {interview.jobTitle}
                  </p>
                </div>
                <span className="text-xs text-muted-foreground shrink-0 flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {date.toLocaleTimeString("en-US", {
                    hour: "numeric",
                    minute: "2-digit",
                  })}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
