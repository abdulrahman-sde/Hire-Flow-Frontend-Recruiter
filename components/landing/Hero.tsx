import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/6 via-background to-warm-highlight/4" />
        <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-primary/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-20 right-1/4 w-[400px] h-[400px] bg-warm-highlight/8 rounded-full blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle, currentColor 1px, transparent 1px)`,
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-medium text-primary mb-8">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            AI-Powered Recruitment
          </div>

          {/* Headline */}
          <h1
            className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1]"
            style={{ textWrap: "balance" }}
          >
            Hire the{" "}
            <span className="font-serif italic text-primary relative">
              right talent
              <span className="absolute -bottom-1 left-0 right-0 h-3 bg-primary/10 rounded-full -z-10" />
            </span>
            <br />
            in half the time
          </h1>

          <p
            className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto"
            style={{ textWrap: "balance" }}
          >
            Automate CV screening, candidate ranking, and initial interviews.
            Focus on the best candidates while AI handles the rest.
          </p>

          {/* CTA */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="rounded-xl h-12 px-8 shadow-lg shadow-primary/20 text-base"
              asChild
            >
              <Link href="/register">
                Start Hiring Free
                <Search className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="rounded-xl h-12 px-8 text-base"
              asChild
            >
              <Link href="#how-it-works">See How It Works</Link>
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="mt-12 flex items-center justify-center gap-8 text-xs text-muted-foreground">
            <span>Free 14-day trial</span>
            <span className="h-1 w-1 rounded-full bg-border" />
            <span>No credit card required</span>
            <span className="h-1 w-1 rounded-full bg-border" />
            <span>Setup in 5 minutes</span>
          </div>
        </div>
      </div>
    </section>
  );
}
