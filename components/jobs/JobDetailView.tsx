"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useJobDetail } from "@/hooks/useJobs";
import { useCandidates } from "@/hooks/useCandidates";
import {
  ArrowLeft,
  MapPin,
  Clock,
  Calendar,
  DollarSign,
  Users,
  Send,
  Briefcase,
  GraduationCap,
  ArrowRight,
} from "lucide-react";
import { use } from "react";

const statusConfig: Record<string, { label: string; className: string }> = {
  draft: { label: "Draft", className: "bg-muted text-muted-foreground" },
  published: { label: "Published", className: "bg-success/10 text-success" },
  closed: { label: "Closed", className: "bg-warning/10 text-warning" },
  archived: { label: "Archived", className: "bg-muted text-muted-foreground" },
};

export function JobDetailView({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { job, loading } = useJobDetail(id);
  const { candidates } = useCandidates({ jobId: id });

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-6 w-32 bg-muted animate-pulse rounded" />
        <div className="h-10 w-80 bg-muted animate-pulse rounded" />
        <div className="h-48 bg-muted/30 animate-pulse rounded-xl" />
      </div>
    );
  }

  if (!job) {
    return (
      <div className="text-center py-16">
        <h2 className="text-xl font-semibold mb-2">Job not found</h2>
        <Button variant="outline" asChild>
          <Link href="/jobs">Back to Jobs</Link>
        </Button>
      </div>
    );
  }

  const config = statusConfig[job.status];

  return (
    <div className="space-y-8">
      {/* Back */}
      <Link
        href="/jobs"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Jobs
      </Link>

      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <h1 className="text-2xl sm:text-3xl font-serif tracking-tight">
            {job.title}
          </h1>
          <Badge
            variant="outline"
            className={`rounded-full ${config.className}`}
          >
            {config.label}
          </Badge>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Briefcase className="h-3.5 w-3.5" />
            {job.department}
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" />
            {job.location}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {job.type}
          </span>
          <span className="flex items-center gap-1">
            <DollarSign className="h-3.5 w-3.5" />
            {job.salaryRange}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            Deadline:{" "}
            {new Date(job.deadline).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
        </div>
      </div>

      {/* Candidates CTA */}
      <Link
        href={`/jobs/${id}/candidates`}
        className="group flex items-center justify-between rounded-xl border border-primary/20 bg-primary/5 px-5 py-4 hover:bg-primary/10 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Users className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="text-sm font-semibold">
              See All Candidates Who Applied
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {candidates.length} applicant{candidates.length !== 1 ? "s" : ""}{" "}
              · View scores, AI analysis, schedule interviews
            </p>
          </div>
        </div>
        <ArrowRight className="h-5 w-5 text-primary/60 group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Description */}
          <section>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
              Description
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {job.description}
            </p>
          </section>

          {/* Requirements */}
          <section>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
              Requirements
            </h2>
            <ul className="space-y-2">
              {job.requirements.map((req, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-sm text-muted-foreground"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {req}
                </li>
              ))}
            </ul>
          </section>

          {/* Qualifications */}
          <section>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
              Qualifications
            </h2>
            <ul className="space-y-2">
              {job.qualifications.map((qual, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-sm text-muted-foreground"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {qual}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Sidebar */}
        <div>
          <div className="rounded-xl border border-border/40 p-5 space-y-5 sticky top-24">
            {/* Quick Info */}
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Department</span>
                <span className="font-medium">{job.department}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Experience</span>
                <span className="font-medium capitalize">
                  {job.experienceLevel}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Applicants</span>
                <span className="font-medium">{job.applicantCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Posted</span>
                <span className="font-medium">
                  {new Date(job.postedAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              </div>
            </div>

            <div className="border-t border-border/30" />

            {/* Tags */}
            <div className="space-y-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Skills
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {job.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="text-xs rounded-full"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="border-t border-border/30" />

            {/* Actions */}
            <div className="space-y-2">
              <Button className="w-full rounded-lg h-9 text-sm shadow-sm shadow-primary/20">
                <Send className="mr-2 h-4 w-4" />
                Share Job Link
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
