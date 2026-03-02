"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Job } from "@/types/job";
import { MapPin, Clock, Users, ArrowRight } from "lucide-react";

const statusConfig: Record<
  Job["status"],
  { label: string; className: string }
> = {
  draft: {
    label: "Draft",
    className: "bg-muted text-muted-foreground border-border",
  },
  published: {
    label: "Published",
    className: "bg-success/10 text-success border-success/20",
  },
  closed: {
    label: "Closed",
    className: "bg-warning/10 text-warning border-warning/20",
  },
  archived: {
    label: "Archived",
    className: "bg-muted text-muted-foreground border-border",
  },
};

export function JobPostingCard({ job }: { job: Job }) {
  const config = statusConfig[job.status];

  return (
    <Link
      href={`/jobs/${job.id}`}
      className="group flex items-center gap-4 px-4 py-4 hover:bg-muted/30 transition-colors"
    >
      {/* Title & department */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="text-sm font-semibold truncate group-hover:text-primary transition-colors">
            {job.title}
          </span>
          <Badge
            variant="outline"
            className={`text-[10px] rounded-full shrink-0 ${config.className}`}
          >
            {config.label}
          </Badge>
        </div>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span>{job.department}</span>
          <span className="h-3 w-px bg-border/60" />
          <span className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            {job.location}
          </span>
          <span className="h-3 w-px bg-border/60 hidden sm:block" />
          <span className="items-center gap-1 hidden sm:flex">
            <Clock className="h-3 w-3" />
            {job.type}
          </span>
        </div>
      </div>

      {/* Tags (hidden on mobile) */}
      <div className="hidden lg:flex gap-1 max-w-[200px] justify-end">
        {job.tags.slice(0, 3).map((tag) => (
          <Badge
            key={tag}
            variant="secondary"
            className="text-[10px] rounded-full px-2 py-0"
          >
            {tag}
          </Badge>
        ))}
      </div>

      {/* Applicants */}
      <div className="flex items-center gap-1 text-xs text-muted-foreground shrink-0">
        <Users className="h-3.5 w-3.5" />
        <span className="tabular-nums">{job.applicantCount}</span>
      </div>

      {/* Salary */}
      <span className="text-xs text-muted-foreground shrink-0 hidden sm:block min-w-[100px] text-right">
        {job.salaryRange}
      </span>

      <ArrowRight className="h-4 w-4 text-muted-foreground/40 group-hover:text-primary transition-colors shrink-0" />
    </Link>
  );
}
