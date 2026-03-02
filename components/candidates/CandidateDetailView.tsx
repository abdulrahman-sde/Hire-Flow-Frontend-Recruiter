"use client";

import { use } from "react";
import { useCandidateDetail } from "@/hooks/useCandidates";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  Mail,
  FileText,
  Briefcase,
  GraduationCap,
  MapPin,
  Calendar,
  Star,
  CheckCircle2,
  XCircle,
  Clock,
  UserCheck,
} from "lucide-react";
import Link from "next/link";

interface CandidateDetailViewProps {
  params: Promise<{ id: string }>;
}

function getScoreColor(score: number) {
  if (score >= 80) return "text-emerald-600";
  if (score >= 60) return "text-amber-600";
  return "text-red-500";
}

function getScoreLabel(score: number) {
  if (score >= 80) return "Excellent Match";
  if (score >= 60) return "Good Match";
  if (score >= 40) return "Fair Match";
  return "Low Match";
}

function getStatusConfig(status: string) {
  switch (status) {
    case "new":
      return {
        icon: Clock,
        color: "bg-blue-500/10 text-blue-600 border-blue-200",
        label: "New",
      };
    case "screening":
      return {
        icon: FileText,
        color: "bg-amber-500/10 text-amber-600 border-amber-200",
        label: "Screening",
      };
    case "interviewed":
      return {
        icon: UserCheck,
        color: "bg-purple-500/10 text-purple-600 border-purple-200",
        label: "Interviewed",
      };
    case "shortlisted":
      return {
        icon: CheckCircle2,
        color: "bg-emerald-500/10 text-emerald-600 border-emerald-200",
        label: "Shortlisted",
      };
    case "rejected":
      return {
        icon: XCircle,
        color: "bg-red-500/10 text-red-500 border-red-200",
        label: "Rejected",
      };
    default:
      return {
        icon: Clock,
        color: "",
        label: status,
      };
  }
}

export function CandidateDetailView({ params }: CandidateDetailViewProps) {
  const { id } = use(params);
  const { candidate, loading } = useCandidateDetail(id);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 rounded-xl bg-muted/50 animate-pulse" />
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <div className="h-64 rounded-2xl bg-muted/50 animate-pulse" />
            <div className="h-48 rounded-2xl bg-muted/50 animate-pulse" />
          </div>
          <div className="h-80 rounded-2xl bg-muted/50 animate-pulse" />
        </div>
      </div>
    );
  }

  if (!candidate) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <h2 className="text-xl font-semibold">Candidate not found</h2>
        <p className="text-muted-foreground mt-1">
          This candidate may have been removed.
        </p>
        <Button asChild variant="outline" className="mt-4 rounded-xl">
          <Link href="/candidates">Back to Candidates</Link>
        </Button>
      </div>
    );
  }

  const statusConfig = getStatusConfig(candidate.status);
  const StatusIcon = statusConfig.icon;

  return (
    <div className="space-y-6">
      {/* Back link */}
      <Link
        href="/candidates"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        All Candidates
      </Link>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Card */}
          <Card className="rounded-2xl border-border/30 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-start gap-5">
                <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="text-xl font-bold text-primary">
                    {candidate.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h1 className="text-2xl font-bold">{candidate.name}</h1>
                      <p className="text-muted-foreground mt-0.5">
                        {candidate.email}
                      </p>
                    </div>
                    <Badge
                      variant="outline"
                      className={`rounded-lg capitalize shrink-0 ${statusConfig.color}`}
                    >
                      <StatusIcon className="h-3 w-3 mr-1" />
                      {statusConfig.label}
                    </Badge>
                  </div>

                  <div className="flex flex-wrap gap-x-5 gap-y-2 mt-4 text-sm text-muted-foreground">
                    {candidate.experience && (
                      <span className="flex items-center gap-1.5">
                        <Briefcase className="h-4 w-4" />
                        {candidate.experience}
                      </span>
                    )}
                    {candidate.education && (
                      <span className="flex items-center gap-1.5">
                        <GraduationCap className="h-4 w-4" />
                        {candidate.education}
                      </span>
                    )}
                    {candidate.location && (
                      <span className="flex items-center gap-1.5">
                        <MapPin className="h-4 w-4" />
                        {candidate.location}
                      </span>
                    )}
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-4 w-4" />
                      Applied{" "}
                      {new Date(candidate.appliedAt).toLocaleDateString(
                        "en-US",
                        {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        },
                      )}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Match Score Breakdown */}
          <Card className="rounded-2xl border-border/30 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Star className="h-5 w-5 text-primary" />
                AI Match Score
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="flex items-center gap-4">
                <div
                  className={`text-5xl font-bold font-serif ${getScoreColor(candidate.matchScore)}`}
                >
                  {candidate.matchScore}%
                </div>
                <div>
                  <p className="font-medium">
                    {getScoreLabel(candidate.matchScore)}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Based on CV analysis and job requirements
                  </p>
                </div>
              </div>

              <Separator />

              {/* Score breakdown bars */}
              <div className="space-y-4">
                {[
                  {
                    label: "Skills Match",
                    value: Math.min(candidate.matchScore + 5, 100),
                  },
                  {
                    label: "Experience Relevance",
                    value: Math.max(candidate.matchScore - 8, 0),
                  },
                  {
                    label: "Education Fit",
                    value: Math.min(candidate.matchScore + 12, 100),
                  },
                  {
                    label: "Overall Compatibility",
                    value: candidate.matchScore,
                  },
                ].map((metric) => (
                  <div key={metric.label} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">
                        {metric.label}
                      </span>
                      <span className="font-medium">{metric.value}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          metric.value >= 80
                            ? "bg-emerald-500"
                            : metric.value >= 60
                              ? "bg-amber-500"
                              : "bg-red-400"
                        }`}
                        style={{ width: `${metric.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Skills */}
          <Card className="rounded-2xl border-border/30 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Skills</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {candidate.skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="rounded-lg px-3 py-1.5 text-sm"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card className="rounded-2xl border-border/30 shadow-sm sticky top-24">
            <CardHeader>
              <CardTitle className="text-lg">Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full rounded-xl" asChild>
                <Link href={`/interviews?candidateId=${candidate.id}`}>
                  <UserCheck className="h-4 w-4 mr-2" />
                  Schedule Interview
                </Link>
              </Button>
              <Button variant="outline" className="w-full rounded-xl">
                <Mail className="h-4 w-4 mr-2" />
                Send Email
              </Button>
              {candidate.cvUrl && (
                <Button variant="outline" className="w-full rounded-xl">
                  <FileText className="h-4 w-4 mr-2" />
                  View CV
                </Button>
              )}

              <Separator className="my-2" />

              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Update Status
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {["screening", "interviewed", "shortlisted", "rejected"].map(
                    (status) => {
                      const config = getStatusConfig(status);
                      return (
                        <Button
                          key={status}
                          variant="outline"
                          size="sm"
                          className={`rounded-lg text-xs capitalize ${
                            candidate.status === status
                              ? config.color
                              : "opacity-60 hover:opacity-100"
                          }`}
                          disabled={candidate.status === status}
                        >
                          {status}
                        </Button>
                      );
                    },
                  )}
                </div>
              </div>

              <Separator className="my-2" />

              {/* Applied Job */}
              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Applied For
                </p>
                <Link
                  href={`/jobs/${candidate.jobId}`}
                  className="block text-sm font-medium text-primary hover:underline"
                >
                  View Job Posting →
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
