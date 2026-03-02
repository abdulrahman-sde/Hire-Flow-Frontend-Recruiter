import { JobDetailView } from "@/components/jobs/JobDetailView";

export const metadata = {
  title: "Job Details — HireFlow Recruiter",
};

export default function JobDetailPage(props: {
  params: Promise<{ id: string }>;
}) {
  return <JobDetailView params={props.params} />;
}
