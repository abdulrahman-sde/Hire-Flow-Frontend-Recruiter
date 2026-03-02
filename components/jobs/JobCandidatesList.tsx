"use client";

import { use } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useJobDetail } from "@/hooks/useJobs";
import { useCandidates } from "@/hooks/useCandidates";
import { useInterviewsByCandidateIds } from "@/hooks/useInterviews";
import {
  ArrowLeft,
  FileSearch,
  Mail,
  Video,
  ClipboardCheck,
  Users,
  Star,
  CheckCircle2,
  XCircle,
  Clock,
  ArrowRight,
} from "lucide-react";

function getScoreColor(score: number) {
  if (score >= 80) return "text-emerald-600";
  if (score >= 60) return "text-amber-600";
  return "text-red-500";
}

function getScoreBg(score: number) {
  if (score >= 80) return "bg-emerald-500/10";
  if (score >= 60) return "bg-amber-500/10";
  return "bg-red-500/10";
}

function getRecommendation(score: number) {
  if (score >= 80)
    return { label: "Strongly Recommended", color: "text-emerald-600" };
  if (score >= 60) return { label: "Recommended", color: "text-amber-600" };
  if (score >= 40) return { label: "Consider", color: "text-muted-foreground" };
  return { label: "Not Recommended", color: "text-red-500" };
}

function getStatusConfig(status: string) {
  switch (status) {
    case "new":
      return {
        label: "New",
        className: "bg-blue-500/10 text-blue-600 border-blue-200",
      };
    case "screening":
      return {
        label: "Resume Analyzed",
        className: "bg-amber-500/10 text-amber-600 border-amber-200",
      };
    case "interviewed":
      return {
        label: "Interviewed",
        className: "bg-purple-500/10 text-purple-600 border-purple-200",
      };
    case "shortlisted":
      return {
        label: "Shortlisted",
        className: "bg-emerald-500/10 text-emerald-600 border-emerald-200",
      };
    case "rejected":
      return {
        label: "Rejected",
        className: "bg-red-500/10 text-red-500 border-red-200",
      };
    default:
      return { label: status, className: "" };
  }
}

export function JobCandidatesList({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { job, loading: jobLoading } = useJobDetail(id);
  const { candidates, loading: candidatesLoading } = useCandidates({
    jobId: id,
  });
  const { interviewMap, loading: interviewsLoading } =
    useInterviewsByCandidateIds(candidates.map((c) => c.id));

  const loading = jobLoading || candidatesLoading || interviewsLoading;

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-6 w-32 bg-muted animate-pulse rounded" />
        <div className="h-8 w-64 bg-muted animate-pulse rounded" />
        <div className="divide-y divide-border/30 rounded-xl border border-border/40 overflow-hidden">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-24 bg-muted/20 animate-pulse" />
          ))}
        </div>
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

  return (
    <div className="space-y-6">
      {/* Back */}
      <Link
        href={`/jobs/${id}`}
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to {job.title}
      </Link>

      {/* Header */}
      <div>
        <h1 className="text-2xl font-serif tracking-tight">
          Candidates for {job.title}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          {candidates.length} applicant{candidates.length !== 1 ? "s" : ""} ·{" "}
          {job.department}
        </p>
      </div>

      {/* Candidate List */}
      {candidates.length === 0 ? (
        <div className="text-center py-16">
          <div className="mx-auto w-12 h-12 rounded-xl bg-muted flex items-center justify-center mb-3">
            <Users className="h-6 w-6 text-muted-foreground" />
          </div>
          <h3 className="font-semibold">No candidates yet</h3>
          <p className="text-muted-foreground text-sm mt-1 max-w-sm mx-auto">
            Candidates will appear here once they apply to this position.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-border/30 rounded-xl border border-border/40 overflow-hidden">
          {candidates.map((candidate) => {
            const interview = interviewMap[candidate.id];
            const hasInterview = !!interview;
            const interviewCompleted = interview?.status === "completed";
            const resumeAnalyzed =
              candidate.status !== "new" || candidate.matchScore > 0;
            const statusConfig = getStatusConfig(candidate.status);
            const recommendation = getRecommendation(candidate.matchScore);

            return (
              <div
                key={candidate.id}
                className="px-5 py-4 hover:bg-muted/20 transition-colors"
              >
                {/* Row 1: Name + status + score */}
                <div className="flex items-center gap-4">
                  {/* Avatar */}
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <span className="text-xs font-semibold text-primary">
                      {candidate.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>

                  {/* Name & meta */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold truncate">
                        {candidate.name}
                      </span>
                      <Badge
                        variant="outline"
                        className={`rounded-full text-[10px] shrink-0 ${statusConfig.className}`}
                      >
                        {statusConfig.label}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 mt-0.5 text-xs text-muted-foreground">
                      <span>{candidate.experience}</span>
                      <span className="h-3 w-px bg-border/60" />
                      <span>{candidate.location}</span>
                    </div>
                  </div>

                  {/* Score */}
                  {resumeAnalyzed && (
                    <div className="shrink-0 text-right hidden sm:block">
                      <div className="flex items-center gap-2">
                        <div
                          className={`px-2.5 py-1 rounded-lg ${getScoreBg(candidate.matchScore)}`}
                        >
                          <span
                            className={`text-lg font-bold tabular-nums ${getScoreColor(candidate.matchScore)}`}
                          >
                            {candidate.matchScore}
                          </span>
                          <span className="text-[10px] text-muted-foreground ml-0.5">
                            /100
                          </span>
                        </div>
                      </div>
                      <p
                        className={`text-[10px] font-medium mt-0.5 ${recommendation.color}`}
                      >
                        {recommendation.label}
                      </p>
                    </div>
                  )}
                </div>

                {/* Row 2: Skills */}
                <div className="flex flex-wrap gap-1 mt-2.5 ml-14">
                  {candidate.skills.slice(0, 4).map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="rounded-full text-[10px] px-2 py-0"
                    >
                      {skill}
                    </Badge>
                  ))}
                  {candidate.skills.length > 4 && (
                    <Badge
                      variant="secondary"
                      className="rounded-full text-[10px] px-2 py-0"
                    >
                      +{candidate.skills.length - 4}
                    </Badge>
                  )}
                </div>

                {/* Row 3: Actions */}
                <div className="flex flex-wrap items-center gap-2 mt-3 ml-14">
                  {/* Always: View AI Analysis */}
                  {resumeAnalyzed && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="rounded-lg h-7 text-xs px-2.5"
                      asChild
                    >
                      <Link href={`/candidates/${candidate.id}`}>
                        <FileSearch className="h-3 w-3 mr-1" />
                        View AI Analysis
                      </Link>
                    </Button>
                  )}

                  {/* Auto Draft Email */}
                  {resumeAnalyzed && candidate.status !== "rejected" && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="rounded-lg h-7 text-xs px-2.5"
                    >
                      <Mail className="h-3 w-3 mr-1" />
                      Auto Draft Email
                    </Button>
                  )}

                  {/* Schedule Interview (if not yet interviewed) */}
                  {!hasInterview && candidate.status !== "rejected" && (
                    <Button size="sm" className="rounded-lg h-7 text-xs px-2.5">
                      <Video className="h-3 w-3 mr-1" />
                      Schedule AI Interview
                    </Button>
                  )}

                  {/* Interview scheduled but not done */}
                  {hasInterview && !interviewCompleted && (
                    <Badge
                      variant="outline"
                      className="rounded-full text-[10px] bg-amber-500/10 text-amber-600 border-amber-200"
                    >
                      <Clock className="h-3 w-3 mr-1" />
                      Interview Scheduled
                    </Badge>
                  )}

                  {/* Interview completed */}
                  {interviewCompleted && (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        className="rounded-lg h-7 text-xs px-2.5"
                        asChild
                      >
                        <Link href={`/interviews/${interview.id}`}>
                          <ClipboardCheck className="h-3 w-3 mr-1" />
                          Interview Report
                          {interview.score && (
                            <span className="ml-1 font-bold text-emerald-600">
                              {interview.score}
                            </span>
                          )}
                        </Link>
                      </Button>
                      {interview.report?.recommendation === "pass" ? (
                        <Badge
                          variant="outline"
                          className="rounded-full text-[10px] bg-emerald-500/10 text-emerald-600 border-emerald-200"
                        >
                          <CheckCircle2 className="h-3 w-3 mr-1" />
                          Passed
                        </Badge>
                      ) : interview.report?.recommendation === "fail" ? (
                        <Badge
                          variant="outline"
                          className="rounded-full text-[10px] bg-red-500/10 text-red-500 border-red-200"
                        >
                          <XCircle className="h-3 w-3 mr-1" />
                          Failed
                        </Badge>
                      ) : null}
                    </>
                  )}

                  {/* Rejected */}
                  {candidate.status === "rejected" && (
                    <Badge
                      variant="outline"
                      className="rounded-full text-[10px] bg-red-500/10 text-red-500 border-red-200"
                    >
                      <XCircle className="h-3 w-3 mr-1" />
                      Rejected
                    </Badge>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
