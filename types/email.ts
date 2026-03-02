export interface Email {
  id: string;
  to: string;
  candidateName: string;
  subject: string;
  body: string;
  type: "confirmation" | "invitation" | "rejection" | "status-update";
  status: "draft" | "sent" | "pending-approval";
  createdAt: string;
  sentAt?: string;
  jobTitle: string;
}

export interface EmailTemplate {
  id: string;
  name: string;
  type: Email["type"];
  subject: string;
  body: string;
}
