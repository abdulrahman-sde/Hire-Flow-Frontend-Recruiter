export interface Job {
  id: string;
  title: string;
  department: string;
  description: string;
  requirements: string[];
  qualifications: string[];
  location: string;
  type: "full-time" | "part-time" | "contract" | "remote" | "hybrid";
  experienceLevel: "entry" | "mid" | "senior" | "lead";
  salaryRange: string;
  deadline: string;
  postedAt: string;
  status: "draft" | "published" | "closed" | "archived";
  applicantCount: number;
  tags: string[];
}

export interface JobFormData {
  title: string;
  department: string;
  description: string;
  requirements: string[];
  qualifications: string[];
  location: string;
  type: Job["type"];
  experienceLevel: Job["experienceLevel"];
  salaryRange: string;
  deadline: string;
  tags: string[];
}

export interface JobFilters {
  keyword?: string;
  status?: Job["status"];
  department?: string;
}
