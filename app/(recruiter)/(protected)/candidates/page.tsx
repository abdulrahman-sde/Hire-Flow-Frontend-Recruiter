import { CandidatesHeader } from "@/components/candidates/CandidatesHeader";
import { CandidateList } from "@/components/candidates/CandidateList";

export const metadata = {
  title: "Candidates — HireFlow Recruiter",
};

export default function CandidatesPage() {
  return (
    <div className="space-y-8">
      <CandidatesHeader />
      <CandidateList />
    </div>
  );
}
