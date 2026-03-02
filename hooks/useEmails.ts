"use client";

import { useState, useEffect } from "react";
import { Email } from "@/types/email";

const mockEmails: Email[] = [
  {
    id: "e-1",
    to: "sarah.chen@gmail.com",
    candidateName: "Sarah Chen",
    subject: "Interview Invitation — Senior Frontend Engineer at TechCorp",
    body: "Dear Sarah,\n\nCongratulations! After reviewing your application for the Senior Frontend Engineer position, we are impressed with your qualifications and would like to invite you to an AI-powered interview.\n\nPlease click the link below to schedule your interview at a convenient time.\n\nBest regards,\nTechCorp Recruiting Team",
    type: "invitation",
    status: "sent",
    createdAt: "2026-02-23T10:00:00Z",
    sentAt: "2026-02-23T10:05:00Z",
    jobTitle: "Senior Frontend Engineer",
  },
  {
    id: "e-2",
    to: "james.w@gmail.com",
    candidateName: "James Wilson",
    subject: "Application Received — AI/ML Engineer",
    body: "Dear James,\n\nThank you for applying to the AI/ML Engineer position at TechCorp Solutions. We have received your application and our AI system is currently reviewing your qualifications.\n\nYou will hear from us within 5 business days.\n\nBest regards,\nTechCorp Recruiting Team",
    type: "confirmation",
    status: "sent",
    createdAt: "2026-02-28T17:00:00Z",
    sentAt: "2026-02-28T17:02:00Z",
    jobTitle: "AI/ML Engineer",
  },
  {
    id: "e-3",
    to: "ahmed.h@gmail.com",
    candidateName: "Ahmed Hassan",
    subject: "Application Update — Senior Frontend Engineer",
    body: "Dear Ahmed,\n\nThank you for your interest in the Senior Frontend Engineer position at TechCorp Solutions. After careful review, we have decided to move forward with other candidates whose experience more closely matches our current requirements.\n\nWe encourage you to apply for future openings.\n\nBest regards,\nTechCorp Recruiting Team",
    type: "rejection",
    status: "pending-approval",
    createdAt: "2026-02-25T14:00:00Z",
    jobTitle: "Senior Frontend Engineer",
  },
  {
    id: "e-4",
    to: "priya.s@protonmail.com",
    candidateName: "Priya Sharma",
    subject: "Interview Scheduled — AI/ML Engineer",
    body: "Dear Priya,\n\nYour AI interview for the AI/ML Engineer position has been scheduled for March 6, 2026 at 10:00 AM.\n\nPlease ensure you have a stable internet connection and a quiet environment. The interview will take approximately 30 minutes.\n\nBest regards,\nTechCorp Recruiting Team",
    type: "invitation",
    status: "draft",
    createdAt: "2026-03-01T09:00:00Z",
    jobTitle: "AI/ML Engineer",
  },
  {
    id: "e-5",
    to: "marcus.j@outlook.com",
    candidateName: "Marcus Johnson",
    subject: "Status Update — Your Application",
    body: "Dear Marcus,\n\nWe wanted to update you on the status of your application for the Senior Frontend Engineer role. You have been moved to the interview stage, and we will be reaching out shortly with scheduling details.\n\nBest regards,\nTechCorp Recruiting Team",
    type: "status-update",
    status: "sent",
    createdAt: "2026-02-27T11:00:00Z",
    sentAt: "2026-02-27T11:03:00Z",
    jobTitle: "Senior Frontend Engineer",
  },
];

export function useEmails() {
  const [emails, setEmails] = useState<Email[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setEmails(mockEmails);
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const sendEmail = (emailId: string) => {
    setEmails((prev) =>
      prev.map((e) =>
        e.id === emailId
          ? { ...e, status: "sent" as const, sentAt: new Date().toISOString() }
          : e,
      ),
    );
  };

  const approveEmail = (emailId: string) => {
    setEmails((prev) =>
      prev.map((e) =>
        e.id === emailId
          ? { ...e, status: "sent" as const, sentAt: new Date().toISOString() }
          : e,
      ),
    );
  };

  return { emails, loading, sendEmail, approveEmail };
}
