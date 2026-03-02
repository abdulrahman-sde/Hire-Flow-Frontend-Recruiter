"use client";

import { useJobs } from "@/hooks/useJobs";
import { JobPostingCard } from "./JobPostingCard";
import { Briefcase } from "lucide-react";

export function JobPostingList() {
  const { jobs, loading } = useJobs();

  if (loading) {
    return (
      <div className="space-y-0 divide-y divide-border/30 rounded-xl border border-border/40 overflow-hidden">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-20 bg-muted/20 animate-pulse" />
        ))}
      </div>
    );
  }

  if (jobs.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="mx-auto w-12 h-12 rounded-xl bg-muted flex items-center justify-center mb-3">
          <Briefcase className="h-6 w-6 text-muted-foreground" />
        </div>
        <h3 className="font-semibold mb-1">No job postings yet</h3>
        <p className="text-sm text-muted-foreground">
          Create your first job posting to start receiving applications.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">
        {jobs.length} job{jobs.length !== 1 ? "s" : ""} found
      </p>
      <div className="divide-y divide-border/30 rounded-xl border border-border/40 overflow-hidden">
        {jobs.map((job) => (
          <JobPostingCard key={job.id} job={job} />
        ))}
      </div>
    </div>
  );
}
