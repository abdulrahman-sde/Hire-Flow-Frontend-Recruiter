"use client";

import { useState, useEffect } from "react";
import { Interview, InterviewReport } from "@/types/interview";

const mockReport: InterviewReport = {
  overallScore: 78,
  questions: [
    {
      id: "q-1",
      question:
        "Explain the difference between server-side and client-side rendering in Next.js.",
      type: "technical",
      answer:
        "Server-side rendering generates HTML on the server for each request, which improves SEO and initial load time. Client-side rendering happens in the browser using JavaScript. Next.js supports both with its App Router...",
      score: 8,
      feedback:
        "Strong understanding of SSR vs CSR concepts with practical Next.js knowledge.",
    },
    {
      id: "q-2",
      question:
        "Describe a challenging project you worked on and how you overcame obstacles.",
      type: "behavioral",
      answer:
        "I led a migration from a legacy jQuery codebase to React for a financial dashboard. The main challenge was maintaining backward compatibility while introducing new features...",
      score: 7,
      feedback:
        "Good problem-solving approach, demonstrated leadership and technical decision-making.",
    },
    {
      id: "q-3",
      question:
        "How would you optimize the performance of a React application with 10,000+ items in a list?",
      type: "technical",
      answer:
        "I would use virtualization with a library like react-window or TanStack Virtual. Combined with memoization using React.memo and useMemo for expensive computations...",
      score: 9,
      feedback:
        "Excellent answer covering virtualization, memoization, and practical optimization strategies.",
    },
    {
      id: "q-4",
      question:
        "How would you handle a situation where a team member disagrees with your technical approach?",
      type: "situational",
      answer:
        "I would first listen to their perspective to understand their concerns. Then I would present my reasoning with data or examples, and suggest we prototype both approaches...",
      score: 7,
      feedback:
        "Mature approach to conflict resolution with collaboration focus.",
    },
    {
      id: "q-5",
      question:
        "Explain how you would implement authentication in a Next.js application.",
      type: "technical",
      answer:
        "I would use JWT tokens stored in httpOnly cookies for security. The middleware in Next.js can check authentication on every request. For the login flow, I would use server actions...",
      score: 8,
      feedback:
        "Solid understanding of authentication best practices in Next.js.",
    },
  ],
  strengths: [
    "Strong technical knowledge of React and Next.js ecosystem",
    "Excellent problem-solving and optimization skills",
    "Good communication and articulation",
  ],
  weaknesses: [
    "Could elaborate more on testing strategies",
    "Limited experience with infrastructure/DevOps mentioned",
  ],
  recommendation: "pass",
  summary:
    "The candidate demonstrated strong frontend engineering skills with deep knowledge of React, Next.js, and performance optimization. Good behavioral responses indicating team collaboration ability. Recommended for next round.",
};

const mockInterviews: Interview[] = [
  {
    id: "i-1",
    candidateId: "c-2",
    candidateName: "Marcus Johnson",
    jobId: "j-1",
    jobTitle: "Senior Frontend Engineer",
    scheduledAt: "2026-03-05T14:00:00Z",
    duration: 30,
    status: "pending",
    interviewLink: "/interviews/i-1/room",
  },
  {
    id: "i-2",
    candidateId: "c-3",
    candidateName: "Priya Sharma",
    jobId: "j-2",
    jobTitle: "AI/ML Engineer",
    scheduledAt: "2026-03-06T10:00:00Z",
    duration: 30,
    status: "pending",
    interviewLink: "/interviews/i-2/room",
  },
  {
    id: "i-3",
    candidateId: "c-8",
    candidateName: "Carlos Rivera",
    jobId: "j-2",
    jobTitle: "AI/ML Engineer",
    scheduledAt: "2026-02-28T15:00:00Z",
    completedAt: "2026-02-28T15:35:00Z",
    duration: 30,
    status: "completed",
    score: 78,
    report: mockReport,
  },
  {
    id: "i-4",
    candidateId: "c-1",
    candidateName: "Sarah Chen",
    jobId: "j-1",
    jobTitle: "Senior Frontend Engineer",
    scheduledAt: "2026-02-25T11:00:00Z",
    completedAt: "2026-02-25T11:28:00Z",
    duration: 30,
    status: "completed",
    score: 91,
    report: {
      ...mockReport,
      overallScore: 91,
      recommendation: "pass",
      summary:
        "Exceptional candidate with outstanding frontend skills. Highly recommended for hire.",
    },
  },
  {
    id: "i-5",
    candidateId: "c-5",
    candidateName: "Emma Davis",
    jobId: "j-3",
    jobTitle: "Product Designer",
    scheduledAt: "2026-03-08T09:00:00Z",
    duration: 30,
    status: "pending",
    interviewLink: "/interviews/i-5/room",
  },
];

export function useInterviews() {
  const [interviews, setInterviews] = useState<Interview[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setInterviews(mockInterviews);
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return { interviews, loading };
}

export function useInterviewDetail(interviewId: string) {
  const [interview, setInterview] = useState<Interview | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      const found = mockInterviews.find((i) => i.id === interviewId) || null;
      setInterview(found);
      setLoading(false);
    }, 400);

    return () => clearTimeout(timer);
  }, [interviewId]);

  return { interview, loading };
}

export function useInterviewsByCandidateIds(candidateIds: string[]) {
  const [interviewMap, setInterviewMap] = useState<
    Record<string, Interview | undefined>
  >({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      const map: Record<string, Interview | undefined> = {};
      for (const cid of candidateIds) {
        map[cid] = mockInterviews.find((i) => i.candidateId === cid);
      }
      setInterviewMap(map);
      setLoading(false);
    }, 300);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [candidateIds.join(",")]);

  return { interviewMap, loading };
}
