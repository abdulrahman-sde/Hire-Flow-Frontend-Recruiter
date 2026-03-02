"use client";

import { useState, useEffect } from "react";
import { Candidate, CandidateFilters, PipelineStats } from "@/types/candidate";

const mockCandidates: Candidate[] = [
  {
    id: "c-1",
    name: "Sarah Chen",
    email: "sarah.chen@gmail.com",
    jobId: "j-1",
    jobTitle: "Senior Frontend Engineer",
    status: "shortlisted",
    matchScore: 92,
    appliedAt: "2026-02-22T14:30:00Z",
    skills: ["React", "TypeScript", "Next.js", "GraphQL", "Tailwind CSS"],
    experience: "6 years in frontend development",
    education: "BS Computer Science, Stanford University",
    location: "San Francisco, CA",
  },
  {
    id: "c-2",
    name: "Marcus Johnson",
    email: "marcus.j@outlook.com",
    jobId: "j-1",
    jobTitle: "Senior Frontend Engineer",
    status: "interviewed",
    matchScore: 85,
    appliedAt: "2026-02-23T09:15:00Z",
    skills: ["React", "JavaScript", "Vue.js", "CSS", "Node.js"],
    experience: "5 years in web development",
    education: "BS Software Engineering, MIT",
    location: "Boston, MA",
  },
  {
    id: "c-3",
    name: "Priya Sharma",
    email: "priya.s@protonmail.com",
    jobId: "j-2",
    jobTitle: "AI/ML Engineer",
    status: "screening",
    matchScore: 88,
    appliedAt: "2026-02-20T11:00:00Z",
    skills: ["Python", "PyTorch", "TensorFlow", "NLP", "Deep Learning"],
    experience: "4 years in ML research and engineering",
    education: "MS Artificial Intelligence, Carnegie Mellon",
    location: "Remote",
  },
  {
    id: "c-4",
    name: "James Wilson",
    email: "james.w@gmail.com",
    jobId: "j-2",
    jobTitle: "AI/ML Engineer",
    status: "new",
    matchScore: 73,
    appliedAt: "2026-02-28T16:45:00Z",
    skills: ["Python", "scikit-learn", "Data Analysis", "SQL"],
    experience: "2 years in data science",
    education: "BS Mathematics, UCLA",
    location: "Los Angeles, CA",
  },
  {
    id: "c-5",
    name: "Emma Davis",
    email: "emma.d@yahoo.com",
    jobId: "j-3",
    jobTitle: "Product Designer",
    status: "shortlisted",
    matchScore: 95,
    appliedAt: "2026-02-17T08:30:00Z",
    skills: [
      "Figma",
      "Sketch",
      "User Research",
      "Prototyping",
      "Design Systems",
    ],
    experience: "5 years in product design",
    education: "BFA Interaction Design, RISD",
    location: "New York, NY",
  },
  {
    id: "c-6",
    name: "Ahmed Hassan",
    email: "ahmed.h@gmail.com",
    jobId: "j-1",
    jobTitle: "Senior Frontend Engineer",
    status: "rejected",
    matchScore: 42,
    appliedAt: "2026-02-24T13:20:00Z",
    skills: ["HTML", "CSS", "jQuery", "WordPress"],
    experience: "2 years in web development",
    education: "Bootcamp Graduate",
    location: "Chicago, IL",
  },
  {
    id: "c-7",
    name: "Yuki Tanaka",
    email: "yuki.t@gmail.com",
    jobId: "j-5",
    jobTitle: "Junior QA Engineer",
    status: "screening",
    matchScore: 78,
    appliedAt: "2026-03-01T10:00:00Z",
    skills: ["Selenium", "Jest", "Manual Testing", "Python"],
    experience: "1 year in QA",
    education: "BS Computer Science, Tokyo University",
    location: "Remote",
  },
  {
    id: "c-8",
    name: "Carlos Rivera",
    email: "carlos.r@gmail.com",
    jobId: "j-2",
    jobTitle: "AI/ML Engineer",
    status: "interviewed",
    matchScore: 81,
    appliedAt: "2026-02-19T15:30:00Z",
    skills: ["Python", "TensorFlow", "Computer Vision", "MLOps"],
    experience: "3 years in ML engineering",
    education: "MS Computer Science, Georgia Tech",
    location: "Atlanta, GA",
  },
  {
    id: "c-9",
    name: "Lisa Park",
    email: "lisa.park@gmail.com",
    jobId: "j-3",
    jobTitle: "Product Designer",
    status: "new",
    matchScore: 67,
    appliedAt: "2026-02-26T12:00:00Z",
    skills: ["Figma", "Adobe XD", "Illustration", "UI Design"],
    experience: "3 years in visual design",
    education: "BA Graphic Design, Parsons",
    location: "Brooklyn, NY",
  },
  {
    id: "c-10",
    name: "David Kim",
    email: "david.k@outlook.com",
    jobId: "j-6",
    jobTitle: "DevOps Lead",
    status: "shortlisted",
    matchScore: 90,
    appliedAt: "2026-02-12T09:45:00Z",
    skills: ["Kubernetes", "Docker", "AWS", "Terraform", "CI/CD"],
    experience: "7 years in DevOps/SRE",
    education: "BS Computer Engineering, UC Berkeley",
    location: "San Francisco, CA",
  },
];

export function useCandidates(filters?: CandidateFilters) {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      let filtered = [...mockCandidates];

      if (filters?.keyword) {
        const kw = filters.keyword.toLowerCase();
        filtered = filtered.filter(
          (c) =>
            c.name.toLowerCase().includes(kw) ||
            c.email.toLowerCase().includes(kw) ||
            c.skills.some((s) => s.toLowerCase().includes(kw)),
        );
      }

      if (filters?.status) {
        filtered = filtered.filter((c) => c.status === filters.status);
      }

      if (filters?.minScore) {
        filtered = filtered.filter((c) => c.matchScore >= filters.minScore!);
      }

      if (filters?.jobId) {
        filtered = filtered.filter((c) => c.jobId === filters.jobId);
      }

      setCandidates(filtered);
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [filters?.keyword, filters?.status, filters?.minScore, filters?.jobId]);

  const stats: PipelineStats = {
    total: mockCandidates.length,
    new: mockCandidates.filter((c) => c.status === "new").length,
    screening: mockCandidates.filter((c) => c.status === "screening").length,
    interviewed: mockCandidates.filter((c) => c.status === "interviewed")
      .length,
    shortlisted: mockCandidates.filter((c) => c.status === "shortlisted")
      .length,
    rejected: mockCandidates.filter((c) => c.status === "rejected").length,
  };

  return { candidates, loading, stats };
}

export function useCandidateDetail(candidateId: string) {
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      const found = mockCandidates.find((c) => c.id === candidateId) || null;
      setCandidate(found);
      setLoading(false);
    }, 400);

    return () => clearTimeout(timer);
  }, [candidateId]);

  return { candidate, loading };
}
