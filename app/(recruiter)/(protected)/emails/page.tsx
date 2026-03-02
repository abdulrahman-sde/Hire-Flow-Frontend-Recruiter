import { EmailsHeader } from "@/components/emails/EmailsHeader";
import { EmailList } from "@/components/emails/EmailList";

export const metadata = {
  title: "Email Assistant — HireFlow Recruiter",
};

export default function EmailsPage() {
  return (
    <div className="space-y-8">
      <EmailsHeader />
      <EmailList />
    </div>
  );
}
