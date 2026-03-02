import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Rachel Kim",
    role: "VP of People, DataStream",
    quote:
      "We used to spend weeks screening resumes. HireFlow does it in minutes with better accuracy than our manual process. It's been a game-changer.",
    initials: "RK",
  },
  {
    name: "Omar Vasquez",
    role: "Head of Engineering, NexaLabs",
    quote:
      "The AI interview system saved us hundreds of hours. The evaluation reports are detailed and help us make confident hiring decisions.",
    initials: "OV",
  },
  {
    name: "Linda Okafor",
    role: "Talent Acquisition Lead, FinBridge",
    quote:
      "HireFlow's match scoring is remarkably accurate. We've improved our quality-of-hire by 40% since adopting the platform.",
    initials: "LO",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 sm:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/2 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
            Testimonials
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif tracking-tight">
            Trusted by hiring teams everywhere
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <Card
              key={t.name}
              className="border-border/40 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg rounded-2xl"
            >
              <CardContent className="p-8">
                <p className="text-sm text-muted-foreground leading-relaxed italic mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-indigo-glow text-primary-foreground text-sm font-medium">
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
