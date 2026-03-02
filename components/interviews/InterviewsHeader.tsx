"use client";

import { Calendar } from "lucide-react";

export function InterviewsHeader() {
  return (
    <div className="space-y-1">
      <p className="text-xs font-medium uppercase tracking-wider text-primary">
        Interviews
      </p>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
        AI Interviews
      </h1>
      <p className="text-muted-foreground flex items-center gap-1.5">
        <Calendar className="h-4 w-4" />
        Track scheduled and completed AI-powered interviews.
      </p>
    </div>
  );
}
