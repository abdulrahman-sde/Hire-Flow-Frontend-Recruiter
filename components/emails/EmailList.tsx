"use client";

import { useEmails } from "@/hooks/useEmails";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Mail,
  Send,
  Clock,
  CheckCircle2,
  XCircle,
  CalendarCheck,
  FileCheck,
  AlertCircle,
} from "lucide-react";

function getTypeConfig(type: string) {
  switch (type) {
    case "invitation":
      return {
        icon: CalendarCheck,
        color: "text-blue-600",
        label: "Invitation",
      };
    case "confirmation":
      return {
        icon: FileCheck,
        color: "text-emerald-600",
        label: "Confirmation",
      };
    case "rejection":
      return {
        icon: XCircle,
        color: "text-red-500",
        label: "Rejection",
      };
    case "status-update":
      return {
        icon: AlertCircle,
        color: "text-amber-600",
        label: "Update",
      };
    default:
      return {
        icon: Mail,
        color: "text-muted-foreground",
        label: type,
      };
  }
}

function getStatusBadge(status: string) {
  switch (status) {
    case "sent":
      return {
        className: "bg-emerald-500/10 text-emerald-600 border-emerald-200",
        label: "Sent",
      };
    case "draft":
      return {
        className: "bg-muted text-muted-foreground border-border",
        label: "Draft",
      };
    case "pending-approval":
      return {
        className: "bg-amber-500/10 text-amber-600 border-amber-200",
        label: "Needs Approval",
      };
    default:
      return { className: "", label: status };
  }
}

export function EmailList() {
  const { emails, loading, sendEmail, approveEmail } = useEmails();

  if (loading) {
    return (
      <div className="divide-y divide-border/30 rounded-xl border border-border/40 overflow-hidden">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-18 bg-muted/20 animate-pulse" />
        ))}
      </div>
    );
  }

  if (emails.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="mx-auto w-12 h-12 rounded-xl bg-muted flex items-center justify-center mb-3">
          <Mail className="h-6 w-6 text-muted-foreground" />
        </div>
        <h3 className="font-semibold">No emails yet</h3>
        <p className="text-muted-foreground text-sm mt-1 max-w-sm mx-auto">
          AI-drafted emails will appear here as candidates progress through your
          pipeline.
        </p>
      </div>
    );
  }

  const drafts = emails.filter(
    (e) => e.status === "draft" || e.status === "pending-approval",
  );
  const sent = emails.filter((e) => e.status === "sent");

  return (
    <div className="space-y-8">
      {/* Action Required */}
      {drafts.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
            <Clock className="h-4 w-4 text-amber-500" />
            Action Required ({drafts.length})
          </h2>
          <div className="divide-y divide-border/30 rounded-xl border border-border/40 overflow-hidden">
            {drafts.map((email) => {
              const typeConfig = getTypeConfig(email.type);
              const statusConfig = getStatusBadge(email.status);
              const TypeIcon = typeConfig.icon;

              return (
                <div
                  key={email.id}
                  className="flex items-center gap-4 px-4 py-3.5 hover:bg-muted/20 transition-colors"
                >
                  <TypeIcon
                    className={`h-4.5 w-4.5 shrink-0 ${typeConfig.color}`}
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium truncate">
                        {email.subject}
                      </span>
                      <Badge
                        variant="outline"
                        className={`rounded-full text-[10px] shrink-0 ${statusConfig.className}`}
                      >
                        {statusConfig.label}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5 truncate">
                      To: {email.candidateName} · {typeConfig.label}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {email.status === "pending-approval" && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="rounded-lg h-7 text-xs px-2.5"
                        onClick={() => approveEmail(email.id)}
                      >
                        Approve
                      </Button>
                    )}
                    <Button
                      size="sm"
                      className="rounded-lg h-7 text-xs px-2.5"
                      onClick={() => sendEmail(email.id)}
                    >
                      <Send className="h-3 w-3 mr-1" />
                      Send
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Sent Emails */}
      {sent.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
            Sent ({sent.length})
          </h2>
          <div className="divide-y divide-border/30 rounded-xl border border-border/40 overflow-hidden">
            {sent.map((email) => {
              const typeConfig = getTypeConfig(email.type);
              const TypeIcon = typeConfig.icon;

              return (
                <div
                  key={email.id}
                  className="flex items-center gap-4 px-4 py-3.5 opacity-70"
                >
                  <TypeIcon
                    className={`h-4.5 w-4.5 shrink-0 ${typeConfig.color}`}
                  />

                  <div className="flex-1 min-w-0">
                    <span className="text-sm font-medium truncate block">
                      {email.subject}
                    </span>
                    <span className="text-xs text-muted-foreground truncate block mt-0.5">
                      To: {email.candidateName}
                    </span>
                  </div>

                  {email.sentAt && (
                    <span className="text-xs text-muted-foreground shrink-0">
                      {new Date(email.sentAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  )}

                  <Badge
                    variant="outline"
                    className="rounded-full text-[10px] bg-emerald-500/10 text-emerald-600 border-emerald-200 shrink-0"
                  >
                    Sent
                  </Badge>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
