import { JobCandidatesList } from "@/components/jobs/JobCandidatesList";

export const metadata = {
  title: "Job Candidates — HireFlow Recruiter",
};

export default function JobCandidatesPage(props: {
  params: Promise<{ id: string }>;
}) {
  return <JobCandidatesList params={props.params} />;
}
