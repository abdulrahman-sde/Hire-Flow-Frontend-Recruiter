import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { StatsOverview } from "@/components/dashboard/StatsOverview";
import { RecentCandidates } from "@/components/dashboard/RecentCandidates";
import { UpcomingInterviews } from "@/components/dashboard/UpcomingInterviews";
import { PipelineOverview } from "@/components/dashboard/PipelineOverview";

export const metadata = {
  title: "Dashboard — HireFlow Recruiter",
};

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <DashboardHeader />
      <StatsOverview />
      <div className="grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <RecentCandidates />
        </div>
        <div className="lg:col-span-2 space-y-8">
          <UpcomingInterviews />
          <PipelineOverview />
        </div>
      </div>
    </div>
  );
}
