import { Upload, Search, Video, CheckCircle2 } from "lucide-react";

const steps = [
  {
    icon: Upload,
    title: "Post a Job",
    description:
      "Create a job posting with requirements, qualifications, and details. Publish instantly or save as draft.",
  },
  {
    icon: Search,
    title: "AI Screens CVs",
    description:
      "Candidates apply and our AI automatically parses their CVs, calculates match scores, and ranks applicants.",
  },
  {
    icon: Video,
    title: "AI Interviews",
    description:
      "Schedule AI-powered interviews for qualified candidates. Get scored transcripts and detailed evaluation reports.",
  },
  {
    icon: CheckCircle2,
    title: "Hire the Best",
    description:
      "Review comprehensive reports, compare candidates side-by-side, and make data-driven hiring decisions.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
            How It Works
          </p>
          <h2
            className="text-3xl sm:text-4xl font-serif tracking-tight"
            style={{ textWrap: "balance" }}
          >
            Four steps to your next hire
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            From posting to hiring — all powered by AI, all in one platform.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="relative group">
                {/* Connecting line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-px bg-gradient-to-r from-border to-border/30" />
                )}

                <div className="text-center">
                  {/* Icon */}
                  <div className="relative inline-flex mb-5">
                    <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/10 to-indigo-glow/5 border border-border/40 transition-transform duration-200 group-hover:scale-105">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <span className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold shadow-sm">
                      {index + 1}
                    </span>
                  </div>

                  <h3 className="text-base font-semibold mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
