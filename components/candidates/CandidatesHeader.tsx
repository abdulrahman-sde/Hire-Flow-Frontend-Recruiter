"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export function CandidatesHeader() {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="space-y-1">
        <p className="text-xs font-medium uppercase tracking-wider text-primary">
          Candidates
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
          Applicant Pipeline
        </h1>
        <p className="text-muted-foreground">
          Review, screen, and manage all candidates across your open positions.
        </p>
      </div>
      <div className="flex items-center gap-2">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search candidates..."
            className="pl-9 rounded-xl w-64"
          />
        </div>
        <Button variant="outline" className="rounded-xl">
          Filter
        </Button>
      </div>
    </div>
  );
}
