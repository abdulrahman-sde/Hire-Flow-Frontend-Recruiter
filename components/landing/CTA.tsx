import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      {/* Dark background */}
      <div className="absolute inset-0 bg-foreground" />

      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] -translate-y-1/2 bg-primary/20 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] -translate-y-1/2 bg-warm-highlight/15 rounded-full blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        <h2
          className="text-3xl sm:text-5xl font-serif text-white tracking-tight leading-tight"
          style={{ textWrap: "balance" }}
        >
          Ready to transform
          <br />
          your hiring process?
        </h2>
        <p className="mt-6 text-white/60 text-lg leading-relaxed max-w-xl mx-auto">
          Join hundreds of companies using AI to find the best talent faster.
          Start screening candidates in minutes.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            className="rounded-full bg-white text-foreground hover:bg-white/90 h-12 px-8 shadow-2xl text-base"
            asChild
          >
            <Link href="/register">
              Get Started Free
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="rounded-full border-white/20 bg-white/10 text-white hover:bg-white/20 h-12 px-8 text-base"
            asChild
          >
            <Link href="#features">Learn More</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
