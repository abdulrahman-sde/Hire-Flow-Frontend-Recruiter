"use client";

import { useState, useEffect } from "react";
import { Job, JobFilters } from "@/types/job";

const mockJobs: Job[] = [
  {
    id: "j-1",
    title: "Senior Frontend Engineer",
    department: "Engineering",
    description:
      "We are looking for a Senior Frontend Engineer to lead our web application development. You will work closely with designers and backend engineers to build beautiful, performant user interfaces.",
    requirements: [
      "5+ years of experience with React/Next.js",
      "Strong TypeScript skills",
      "Experience with design systems",
      "Familiarity with CI/CD pipelines",
    ],
    qualifications: [
      "BS in Computer Science or equivalent",
      "Experience leading frontend teams",
      "Open source contributions a plus",
    ],
    location: "San Francisco, CA",
    type: "full-time",
    experienceLevel: "senior",
    salaryRange: "$140k - $180k",
    deadline: "2026-04-15",
    postedAt: "2026-02-20T10:00:00Z",
    status: "published",
    applicantCount: 34,
    tags: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
  },
  {
    id: "j-2",
    title: "AI/ML Engineer",
    department: "Data Science",
    description:
      "Join our AI team to build intelligent systems that power our recruitment platform. You will develop and deploy machine learning models for NLP, candidate matching, and interview analysis.",
    requirements: [
      "3+ years ML/AI experience",
      "Proficiency in Python and PyTorch/TensorFlow",
      "Experience with NLP and LLMs",
      "Strong mathematical foundations",
    ],
    qualifications: [
      "MS/PhD in Computer Science, AI, or related field",
      "Published research papers a plus",
      "Experience with production ML systems",
    ],
    location: "Remote",
    type: "remote",
    experienceLevel: "mid",
    salaryRange: "$130k - $170k",
    deadline: "2026-04-01",
    postedAt: "2026-02-18T10:00:00Z",
    status: "published",
    applicantCount: 56,
    tags: ["Python", "Machine Learning", "NLP", "PyTorch"],
  },
  {
    id: "j-3",
    title: "Product Designer",
    department: "Design",
    description:
      "We need a talented Product Designer to craft intuitive and visually stunning user experiences for our recruitment platform.",
    requirements: [
      "4+ years of product design experience",
      "Strong portfolio with SaaS products",
      "Proficiency in Figma",
      "Understanding of design systems",
    ],
    qualifications: [
      "Degree in Design, HCI, or related field",
      "Experience with user research",
      "Motion design skills a plus",
    ],
    location: "New York, NY",
    type: "hybrid",
    experienceLevel: "mid",
    salaryRange: "$110k - $140k",
    deadline: "2026-03-30",
    postedAt: "2026-02-15T10:00:00Z",
    status: "published",
    applicantCount: 22,
    tags: ["Figma", "UI/UX", "Design Systems", "Prototyping"],
  },
  {
    id: "j-4",
    title: "Backend Engineer",
    department: "Engineering",
    description:
      "Build and maintain scalable backend services to power our recruitment platform.",
    requirements: [
      "3+ years backend development",
      "Experience with Node.js or Python",
      "Database design and optimization",
      "RESTful API design",
    ],
    qualifications: [
      "BS in Computer Science",
      "Experience with cloud platforms",
      "Knowledge of microservices architecture",
    ],
    location: "Austin, TX",
    type: "full-time",
    experienceLevel: "mid",
    salaryRange: "$120k - $155k",
    deadline: "2026-04-10",
    postedAt: "2026-02-25T10:00:00Z",
    status: "draft",
    applicantCount: 0,
    tags: ["Node.js", "PostgreSQL", "AWS", "Docker"],
  },
  {
    id: "j-5",
    title: "Junior QA Engineer",
    department: "Quality Assurance",
    description:
      "Join our QA team to ensure the quality and reliability of our products through comprehensive testing.",
    requirements: [
      "1+ year of QA experience",
      "Knowledge of testing methodologies",
      "Basic scripting skills",
      "Attention to detail",
    ],
    qualifications: [
      "BS in Computer Science or related field",
      "ISTQB certification a plus",
    ],
    location: "Remote",
    type: "remote",
    experienceLevel: "entry",
    salaryRange: "$60k - $80k",
    deadline: "2026-05-01",
    postedAt: "2026-02-28T10:00:00Z",
    status: "published",
    applicantCount: 78,
    tags: ["Testing", "Selenium", "Jest", "Cypress"],
  },
  {
    id: "j-6",
    title: "DevOps Lead",
    department: "Infrastructure",
    description:
      "Lead our infrastructure and DevOps practices to ensure reliable, scalable, and secure deployments.",
    requirements: [
      "6+ years DevOps/SRE experience",
      "Expert in Kubernetes and Docker",
      "CI/CD pipeline design",
      "Cloud infrastructure (AWS/GCP)",
    ],
    qualifications: [
      "BS in Computer Science",
      "AWS/GCP certifications",
      "Experience managing teams",
    ],
    location: "San Francisco, CA",
    type: "full-time",
    experienceLevel: "lead",
    salaryRange: "$160k - $200k",
    deadline: "2026-03-25",
    postedAt: "2026-02-10T10:00:00Z",
    status: "closed",
    applicantCount: 41,
    tags: ["Kubernetes", "Docker", "AWS", "Terraform"],
  },
];

export function useJobs(filters?: JobFilters) {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        let filtered = [...mockJobs];

        if (filters?.keyword) {
          const kw = filters.keyword.toLowerCase();
          filtered = filtered.filter(
            (j) =>
              j.title.toLowerCase().includes(kw) ||
              j.department.toLowerCase().includes(kw) ||
              j.tags.some((t) => t.toLowerCase().includes(kw)),
          );
        }

        if (filters?.status) {
          filtered = filtered.filter((j) => j.status === filters.status);
        }

        if (filters?.department) {
          filtered = filtered.filter(
            (j) => j.department === filters.department,
          );
        }

        setJobs(filtered);
      } catch {
        setError("Failed to fetch jobs");
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [filters?.keyword, filters?.status, filters?.department]);

  const refetch = () => {
    setLoading(true);
    setTimeout(() => {
      setJobs([...mockJobs]);
      setLoading(false);
    }, 500);
  };

  return { jobs, loading, error, refetch };
}

export function useJobDetail(jobId: string) {
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      const found = mockJobs.find((j) => j.id === jobId) || null;
      setJob(found);
      setLoading(false);
    }, 400);

    return () => clearTimeout(timer);
  }, [jobId]);

  return { job, loading };
}
