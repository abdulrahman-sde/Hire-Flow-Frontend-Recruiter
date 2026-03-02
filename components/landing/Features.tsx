import { FileText, Users, Zap } from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "AI CV Screening",
    description:
      "Automatically parse, analyze, and rank candidates against job requirements. Get match scores instantly for every applicant.",
    color: "text-primary bg-primary/10",
  },
  {
    icon: Users,
    title: "Pipeline Management",
    description:
      "Visual applicant pipeline with drag-and-drop. Track candidates from application through screening to interview and hire.",
    color: "text-warm-highlight bg-warm-highlight/10",
  },
  {
    icon: Zap,
    title: "AI Interviews",
    description:
      "Automated AI interviews with real-time transcription and scoring. Get detailed reports with strengths, weaknesses, and recommendations.",
    color: "text-chart-2 bg-chart-2/10",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
            Features
          </p>
          <h2
            className="text-3xl sm:text-4xl font-serif tracking-tight"
            style={{ textWrap: "balance" }}
          >
            Everything you need to hire better
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            From job posting to final selection, HireFlow streamlines every step
            of your recruitment process with intelligent automation.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group relative rounded-2xl border border-border/40 bg-card p-8 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
              >
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative">
                  <div
                    className={`inline-flex items-center justify-center rounded-xl p-3 ${feature.color} mb-5`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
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
