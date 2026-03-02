"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export function JobPostingsHeader() {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="space-y-1">
        <p className="text-xs font-medium uppercase tracking-wider text-primary">
          Job Postings
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
          Manage Jobs
        </h1>
        <p className="text-muted-foreground">
          Create, edit, and manage your job postings.
        </p>
      </div>
      <Button className="rounded-xl shadow-sm shadow-primary/20" asChild>
        <Link href="/jobs/new">
          <Plus className="mr-2 h-4 w-4" />
          Post New Job
        </Link>
      </Button>
    </div>
  );
}
