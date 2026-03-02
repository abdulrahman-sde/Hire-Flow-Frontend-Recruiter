"use client";

import { Mail } from "lucide-react";

export function EmailsHeader() {
  return (
    <div className="space-y-1">
      <p className="text-xs font-medium uppercase tracking-wider text-primary">
        Email Assistant
      </p>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
        AI Email Drafts
      </h1>
      <p className="text-muted-foreground flex items-center gap-1.5">
        <Mail className="h-4 w-4" />
        Review and send AI-generated emails to candidates.
      </p>
    </div>
  );
}
