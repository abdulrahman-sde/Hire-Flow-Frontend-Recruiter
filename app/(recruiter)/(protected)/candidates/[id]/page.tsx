import { CandidateDetailView } from "@/components/candidates/CandidateDetailView";

export const metadata = {
  title: "Candidate Details — HireFlow Recruiter",
};

export default function CandidateDetailPage(props: {
  params: Promise<{ id: string }>;
}) {
  return <CandidateDetailView params={props.params} />;
}
