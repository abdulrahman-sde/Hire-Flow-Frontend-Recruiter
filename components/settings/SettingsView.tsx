"use client";

import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { User, Bell, Shield } from "lucide-react";

export function SettingsView() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <p className="text-xs font-medium uppercase tracking-wider text-primary">
          Settings
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
          Account Settings
        </h1>
        <p className="text-muted-foreground">
          Manage your profile, notifications, and preferences.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
          {/* Profile */}
          <section>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4 flex items-center gap-2">
              <User className="h-4 w-4 text-primary" />
              Profile Information
            </h2>
            <div className="rounded-xl border border-border/40 p-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="name" className="text-xs">
                    Full Name
                  </Label>
                  <Input
                    id="name"
                    defaultValue={user?.name || ""}
                    className="rounded-lg h-9"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="email" className="text-xs">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    defaultValue={user?.email || ""}
                    className="rounded-lg h-9"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="company" className="text-xs">
                    Company
                  </Label>
                  <Input
                    id="company"
                    defaultValue={user?.company || ""}
                    className="rounded-lg h-9"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="role" className="text-xs">
                    Role
                  </Label>
                  <Input
                    id="role"
                    defaultValue={user?.role || ""}
                    className="rounded-lg h-9"
                  />
                </div>
              </div>
              <div className="flex justify-end">
                <Button size="sm" className="rounded-lg h-8 text-xs px-3">
                  Save Changes
                </Button>
              </div>
            </div>
          </section>

          {/* Notifications */}
          <section>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4 flex items-center gap-2">
              <Bell className="h-4 w-4 text-primary" />
              Notifications
            </h2>
            <div className="divide-y divide-border/30 rounded-xl border border-border/40 overflow-hidden">
              {[
                {
                  label: "New Applications",
                  description:
                    "Get notified when candidates apply to your jobs.",
                  defaultChecked: true,
                },
                {
                  label: "Interview Completed",
                  description:
                    "Receive alerts when AI interviews are completed.",
                  defaultChecked: true,
                },
                {
                  label: "Email Drafts Ready",
                  description:
                    "Notify when AI-drafted emails need your approval.",
                  defaultChecked: true,
                },
                {
                  label: "Weekly Summary",
                  description:
                    "Receive a weekly digest of your hiring pipeline.",
                  defaultChecked: false,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-4 px-5 py-3.5"
                >
                  <div>
                    <p className="text-sm font-medium">{item.label}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {item.description}
                    </p>
                  </div>
                  <Switch defaultChecked={item.defaultChecked} />
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar — Security */}
        <section>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4 flex items-center gap-2">
            <Shield className="h-4 w-4 text-primary" />
            Security
          </h2>
          <div className="rounded-xl border border-border/40 p-5 space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="current-password" className="text-xs">
                Current Password
              </Label>
              <Input
                id="current-password"
                type="password"
                className="rounded-lg h-9"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="new-password" className="text-xs">
                New Password
              </Label>
              <Input
                id="new-password"
                type="password"
                className="rounded-lg h-9"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="confirm-password" className="text-xs">
                Confirm Password
              </Label>
              <Input
                id="confirm-password"
                type="password"
                className="rounded-lg h-9"
              />
            </div>
            <Button
              variant="outline"
              size="sm"
              className="w-full rounded-lg h-8 text-xs"
            >
              Update Password
            </Button>
            <div className="border-t border-border/30 pt-4">
              <Button
                variant="destructive"
                size="sm"
                className="w-full rounded-lg h-8 text-xs"
              >
                Delete Account
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
