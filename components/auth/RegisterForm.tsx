"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Briefcase, ArrowRight, Github } from "lucide-react";

export function RegisterForm() {
  return (
    <div className="grid lg:grid-cols-2 min-h-[calc(100vh-4rem)]">
      {/* Form Side */}
      <div className="flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8 animate-in fade-in duration-500">
        <div className="w-full max-w-sm space-y-8">
          {/* Header */}
          <div className="space-y-2">
            <Link href="/" className="flex items-center gap-2.5 mb-8">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-indigo-glow shadow-sm shadow-primary/20">
                <Briefcase className="h-4.5 w-4.5 text-primary-foreground" />
              </div>
              <span className="text-lg font-semibold tracking-tight">
                Hire<span className="text-primary">Flow</span>
              </span>
            </Link>
            <h1 className="text-2xl font-bold tracking-tight">
              Start hiring with AI
            </h1>
            <p className="text-sm text-muted-foreground">
              Create your recruiter account and post your first job
            </p>
          </div>

          {/* Form */}
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <label className="text-sm font-medium">Full Name</label>
                <Input placeholder="John Doe" className="rounded-xl h-11" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Company</label>
                <Input placeholder="Acme Inc" className="rounded-xl h-11" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Work Email</label>
              <Input
                type="email"
                placeholder="you@company.com"
                className="rounded-xl h-11"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Password</label>
              <Input
                type="password"
                placeholder="••••••••"
                className="rounded-xl h-11"
              />
            </div>
            <Button
              className="w-full rounded-xl h-11 shadow-sm shadow-primary/20"
              asChild
            >
              <Link href="/dashboard">
                Create Account
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border/60" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-background px-3 text-muted-foreground">
                Or continue with
              </span>
            </div>
          </div>

          {/* Social */}
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="rounded-xl h-11">
              <Github className="mr-2 h-4 w-4" />
              Github
            </Button>
            <Button variant="outline" className="rounded-xl h-11">
              <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Google
            </Button>
          </div>

          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-primary hover:text-primary/80 transition-colors"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>

      {/* Art Panel */}
      <div className="hidden lg:flex items-center justify-center relative overflow-hidden bg-gradient-to-bl from-primary via-primary/90 to-indigo-glow">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-indigo-glow/30 rounded-full blur-3xl" />
          <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-warm-highlight/20 rounded-full blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
              backgroundSize: "24px 24px",
            }}
          />
        </div>

        <div className="relative z-10 max-w-md text-center px-8">
          <div className="mx-auto mb-8 flex items-center justify-center">
            {/* Stacked avatars */}
            <div className="flex -space-x-3">
              {["S", "M", "P", "J"].map((initial, i) => (
                <div
                  key={i}
                  className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white/20 bg-white/15 backdrop-blur-sm text-white font-medium text-sm"
                >
                  {initial}
                </div>
              ))}
              <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white/20 bg-white/15 backdrop-blur-sm text-white font-medium text-xs">
                +2k
              </div>
            </div>
          </div>
          <h2 className="text-3xl font-serif text-white mb-4">
            Join 2,000+ recruiters
          </h2>
          <p className="text-white/70 text-sm leading-relaxed">
            Companies like yours use HireFlow to screen thousands of applicants
            in minutes, not weeks. Let AI handle the initial screening while you
            focus on the best candidates.
          </p>
        </div>
      </div>
    </div>
  );
}
