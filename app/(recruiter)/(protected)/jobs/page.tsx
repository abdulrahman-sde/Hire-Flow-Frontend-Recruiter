import { JobPostingsHeader } from "@/components/jobs/JobPostingsHeader";
import { JobPostingList } from "@/components/jobs/JobPostingList";

export const metadata = {
  title: "Job Postings — HireFlow Recruiter",
};

export default function JobsPage() {
  return (
    <div className="space-y-8">
      <JobPostingsHeader />
      <JobPostingList />
    </div>
  );
}
