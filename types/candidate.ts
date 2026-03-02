export interface Candidate {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  jobId: string;
  jobTitle: string;
  status: "new" | "screening" | "interviewed" | "shortlisted" | "rejected";
  matchScore: number;
  appliedAt: string;
  skills: string[];
  experience: string;
  education: string;
  location: string;
  cvUrl?: string;
}

export interface CandidateFilters {
  keyword?: string;
  status?: Candidate["status"];
  minScore?: number;
  jobId?: string;
}

export interface PipelineStats {
  total: number;
  new: number;
  screening: number;
  interviewed: number;
  shortlisted: number;
  rejected: number;
}
