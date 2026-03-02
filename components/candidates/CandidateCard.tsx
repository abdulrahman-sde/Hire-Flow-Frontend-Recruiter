"use client";

import { Badge } from "@/components/ui/badge";
import { Candidate } from "@/types/candidate";
import { MapPin, Briefcase } from "lucide-react";
import Link from "next/link";

interface CandidateCardProps {
  candidate: Candidate;
}

function getScoreColor(score: number) {
  if (score >= 80) return "text-emerald-600";
  if (score >= 60) return "text-amber-600";
  return "text-red-500";
}

function getStatusVariant(status: string) {
  switch (status) {
    case "new":
      return "bg-blue-500/10 text-blue-600 border-blue-200";
    case "screening":
      return "bg-amber-500/10 text-amber-600 border-amber-200";
    case "interviewed":
      return "bg-purple-500/10 text-purple-600 border-purple-200";
    case "shortlisted":
      return "bg-emerald-500/10 text-emerald-600 border-emerald-200";
    case "rejected":
      return "bg-red-500/10 text-red-500 border-red-200";
    default:
      return "";
  }
}

export function CandidateCard({ candidate }: CandidateCardProps) {
  return (
    <Link
      href={`/candidates/${candidate.id}`}
      className="group flex items-center gap-4 px-4 py-3.5 hover:bg-muted/30 transition-colors cursor-pointer"
    >
      {/* Avatar */}
      <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
        <span className="text-xs font-semibold text-primary">
          {candidate.name
            .split(" ")
            .map((n) => n[0])
            .join("")}
        </span>
      </div>

      {/* Name + meta */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium truncate group-hover:text-primary transition-colors">
            {candidate.name}
          </span>
          <Badge
            variant="outline"
            className={`rounded-full text-[10px] capitalize shrink-0 ${getStatusVariant(candidate.status)}`}
          >
            {candidate.status}
          </Badge>
        </div>
        <div className="flex items-center gap-3 mt-0.5 text-xs text-muted-foreground">
          <span className="truncate">{candidate.jobTitle}</span>
          {candidate.experience && (
            <>
              <span className="h-3 w-px bg-border/60 shrink-0" />
              <span className="flex items-center gap-1 shrink-0">
                <Briefcase className="h-3 w-3" />
                {candidate.experience}
              </span>
            </>
          )}
          {candidate.location && (
            <>
              <span className="h-3 w-px bg-border/60 shrink-0 hidden sm:block" />
              <span className="items-center gap-1 shrink-0 hidden sm:flex">
                <MapPin className="h-3 w-3" />
                {candidate.location}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Skills (hidden on mobile) */}
      <div className="hidden md:flex flex-wrap gap-1 max-w-[200px] justify-end">
        {candidate.skills.slice(0, 2).map((skill) => (
          <Badge
            key={skill}
            variant="secondary"
            className="rounded-full text-[10px] px-2 py-0"
          >
            {skill}
          </Badge>
        ))}
        {candidate.skills.length > 2 && (
          <Badge
            variant="secondary"
            className="rounded-full text-[10px] px-2 py-0"
          >
            +{candidate.skills.length - 2}
          </Badge>
        )}
      </div>

      {/* Match Score */}
      <div className="shrink-0 text-right min-w-[40px]">
        <span
          className={`text-sm font-bold tabular-nums ${getScoreColor(candidate.matchScore)}`}
        >
          {candidate.matchScore}%
        </span>
      </div>
    </Link>
  );
}
