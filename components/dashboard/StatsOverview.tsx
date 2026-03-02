"use client";

import { useJobs } from "@/hooks/useJobs";
import { useCandidates } from "@/hooks/useCandidates";
import { useInterviews } from "@/hooks/useInterviews";
import { Briefcase, Users, Video, CheckCircle2 } from "lucide-react";

export function StatsOverview() {
  const { jobs, loading: jobsLoading } = useJobs();
  const { stats, loading: candidatesLoading } = useCandidates();
  const { interviews, loading: interviewsLoading } = useInterviews();

  const loading = jobsLoading || candidatesLoading || interviewsLoading;

  const activeJobs = jobs.filter((j) => j.status === "published").length;
  const pendingInterviews = interviews.filter(
    (i) => i.status === "pending",
  ).length;

  const statItems = [
    {
      label: "Active Jobs",
      value: activeJobs,
      icon: Briefcase,
      color: "text-primary",
    },
    {
      label: "Candidates",
      value: stats.total,
      icon: Users,
      color: "text-chart-2",
    },
    {
      label: "Pending Interviews",
      value: pendingInterviews,
      icon: Video,
      color: "text-warning",
    },
    {
      label: "Shortlisted",
      value: stats.shortlisted,
      icon: CheckCircle2,
      color: "text-success",
    },
  ];

  return (
    <div className="flex flex-wrap items-center gap-y-4 rounded-xl border border-border/40 bg-muted/30 divide-x divide-border/40">
      {statItems.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.label}
            className="flex-1 min-w-[140px] flex items-center gap-3 px-5 py-4"
          >
            {loading ? (
              <div className="flex items-center gap-3 w-full">
                <div className="h-8 w-8 rounded-lg bg-muted animate-pulse" />
                <div className="space-y-1.5">
                  <div className="h-3 w-12 bg-muted animate-pulse rounded" />
                  <div className="h-5 w-8 bg-muted animate-pulse rounded" />
                </div>
              </div>
            ) : (
              <>
                <Icon className={`h-5 w-5 ${stat.color} shrink-0`} />
                <div>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                  <p className="text-xl font-bold leading-tight" data-tabular>
                    {stat.value}
                  </p>
                </div>
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}
