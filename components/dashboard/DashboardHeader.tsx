"use client";

import { useAuth } from "@/hooks/useAuth";

export function DashboardHeader() {
  const { user } = useAuth();

  return (
    <div className="space-y-1">
      <p className="text-xs font-medium uppercase tracking-wider text-primary">
        Dashboard
      </p>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
        Welcome back, {user?.name?.split(" ")[0] || "Recruiter"}
      </h1>
      <p className="text-muted-foreground">
        Here&apos;s an overview of your hiring pipeline today.
      </p>
    </div>
  );
}
