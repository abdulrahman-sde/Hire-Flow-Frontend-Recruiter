"use client";

import { use } from "react";
import { useInterviewDetail } from "@/hooks/useInterviews";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Star,
  TrendingUp,
  TrendingDown,
  MessageSquare,
  Clock,
} from "lucide-react";
import Link from "next/link";

interface InterviewReportViewProps {
  params: Promise<{ id: string }>;
}

export function InterviewReportView({ params }: InterviewReportViewProps) {
  const { id } = use(params);
  const { interview, loading } = useInterviewDetail(id);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 rounded-xl bg-muted/50 animate-pulse" />
        <div className="h-40 rounded-2xl bg-muted/50 animate-pulse" />
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="h-32 rounded-2xl bg-muted/50 animate-pulse"
            />
          ))}
        </div>
      </div>
    );
  }

  if (!interview || !interview.report) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <h2 className="text-xl font-semibold">Interview report not found</h2>
        <p className="text-muted-foreground mt-1">
          This report may not be available yet.
        </p>
        <Button asChild variant="outline" className="mt-4 rounded-xl">
          <Link href="/interviews">Back to Interviews</Link>
        </Button>
      </div>
    );
  }

  const report = interview.report;
  const isPassed = report.recommendation === "pass";

  return (
    <div className="space-y-6">
      {/* Back link */}
      <Link
        href="/interviews"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        All Interviews
      </Link>

      {/* Header Card */}
      <Card className="rounded-2xl border-border/30 shadow-sm overflow-hidden">
        <div className={`h-1 ${isPassed ? "bg-emerald-500" : "bg-red-400"}`} />
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                <span className="text-lg font-bold text-primary">
                  {interview.candidateName
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
              </div>
              <div>
                <h1 className="text-2xl font-bold">
                  {interview.candidateName}
                </h1>
                <p className="text-muted-foreground">{interview.jobTitle}</p>
                <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  Completed{" "}
                  {new Date(interview.completedAt!).toLocaleDateString(
                    "en-US",
                    {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    },
                  )}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-center">
                <p
                  className={`text-4xl font-bold font-serif ${isPassed ? "text-emerald-600" : "text-red-500"}`}
                >
                  {report.overallScore}
                </p>
                <p className="text-xs text-muted-foreground">Overall Score</p>
              </div>
              <Badge
                variant="outline"
                className={`rounded-lg text-sm px-3 py-1 ${
                  isPassed
                    ? "bg-emerald-500/10 text-emerald-600 border-emerald-200"
                    : "bg-red-500/10 text-red-500 border-red-200"
                }`}
              >
                {isPassed ? (
                  <CheckCircle2 className="h-4 w-4 mr-1" />
                ) : (
                  <XCircle className="h-4 w-4 mr-1" />
                )}
                {isPassed ? "Recommended" : "Not Recommended"}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Questions & Answers */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-primary" />
            Questions & Responses ({report.questions.length})
          </h2>
          {report.questions.map((q, index) => (
            <Card key={q.id} className="rounded-2xl border-border/30 shadow-sm">
              <CardContent className="p-5 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <span className="h-7 w-7 rounded-lg bg-primary/10 flex items-center justify-center text-xs font-bold text-primary shrink-0">
                      {index + 1}
                    </span>
                    <p className="font-medium text-sm">{q.question}</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <Star className="h-4 w-4 text-amber-400 fill-amber-400" />
                    <span className="text-sm font-bold">{q.score ?? 0}/10</span>
                  </div>
                </div>

                <div className="ml-10">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {q.answer}
                  </p>
                  <div className="mt-3">
                    <Progress
                      value={(q.score ?? 0) * 10}
                      className="h-1.5 rounded-full"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Sidebar - Summary */}
        <div className="space-y-6">
          {/* Strengths */}
          <Card className="rounded-2xl border-border/30 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-emerald-500" />
                Strengths
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {report.strengths.map((strength, i) => (
                <div key={i} className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{strength}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Weaknesses */}
          <Card className="rounded-2xl border-border/30 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <TrendingDown className="h-4 w-4 text-red-400" />
                Areas for Improvement
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {report.weaknesses.map((weakness, i) => (
                <div key={i} className="flex items-start gap-2 text-sm">
                  <XCircle className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
                  <span>{weakness}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Summary */}
          <Card className="rounded-2xl border-border/30 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {report.summary}
              </p>
              <Separator className="my-4" />
              <div className="flex gap-2">
                <Button className="flex-1 rounded-xl" size="sm" asChild>
                  <Link href={`/candidates/${interview.candidateId}`}>
                    View Candidate
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 rounded-xl"
                  size="sm"
                  asChild
                >
                  <Link href={`/jobs/${interview.jobId}`}>View Job</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
