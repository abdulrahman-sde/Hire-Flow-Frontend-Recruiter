import { InterviewsHeader } from "@/components/interviews/InterviewsHeader";
import { InterviewsList } from "@/components/interviews/InterviewsList";

export const metadata = {
  title: "Interviews — HireFlow Recruiter",
};

export default function InterviewsPage() {
  return (
    <div className="space-y-8">
      <InterviewsHeader />
      <InterviewsList />
    </div>
  );
}
