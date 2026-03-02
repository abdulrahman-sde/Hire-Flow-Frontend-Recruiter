import { InterviewReportView } from "@/components/interviews/InterviewReportView";

export const metadata = {
  title: "Interview Report — HireFlow Recruiter",
};

export default function InterviewDetailPage(props: {
  params: Promise<{ id: string }>;
}) {
  return <InterviewReportView params={props.params} />;
}
