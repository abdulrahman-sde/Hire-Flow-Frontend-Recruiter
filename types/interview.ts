export interface Interview {
  id: string;
  candidateId: string;
  candidateName: string;
  jobId: string;
  jobTitle: string;
  scheduledAt: string;
  completedAt?: string;
  duration: number; // in minutes
  status: "pending" | "in-progress" | "completed" | "expired" | "cancelled";
  interviewLink?: string;
  score?: number;
  report?: InterviewReport;
}

export interface InterviewQuestion {
  id: string;
  question: string;
  type: "technical" | "behavioral" | "situational";
  answer?: string;
  score?: number;
  feedback?: string;
}

export interface InterviewReport {
  overallScore: number;
  questions: InterviewQuestion[];
  strengths: string[];
  weaknesses: string[];
  recommendation: "pass" | "fail";
  summary: string;
}
