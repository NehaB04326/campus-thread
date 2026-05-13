"use client"

import { StudentDashboardView } from "@/components/modules/student/StudentDashboardView";
import { AlumniDashboardView } from "@/components/modules/alumni/AlumniDashboardView";
import { TnpDashboardView } from "@/components/modules/tnp/TnpDashboardView";
import { HodDashboardView } from "@/components/modules/hod/HodDashboardView";
import { RecruiterDashboardView } from "@/components/modules/recruiter/RecruiterDashboardView";
import { PageHeader } from "@/components/shared/PageHeader";
import { useUser } from "@/hooks/use-user";

export default function DashboardPage() {
  const { user } = useUser();
  const role = user.role;

  return (
    <div className="flex flex-col gap-4">
      <PageHeader 
        title="Dashboard" 
        description={`Welcome back, ${user.name}. Here's what's happening in your portal.`}
      />
      {role === "student" ? (
        <StudentDashboardView />
      ) : role === "alumni" ? (
        <AlumniDashboardView />
      ) : role === "tnp" ? (
        <TnpDashboardView />
      ) : role === "hod" ? (
        <HodDashboardView />
      ) : role === "recruiter" ? (
        <RecruiterDashboardView />
      ) : (
        <div className="flex-1 rounded-xl border-2 border-dashed border-border/60 bg-white/50 min-h-[500px] flex items-center justify-center p-8">
            <div className="max-w-md text-center space-y-4">
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto shadow-sm">
                    <span className="text-2xl font-black capitalize">{role[0]}</span>
                </div>
                <h3 className="text-xl font-bold">Portal Content for <span className="capitalize text-primary">{role}</span></h3>
                <p className="text-muted-foreground">
                    This module is currently under development. The specific analytical widgets, quick actions, and data tables for the <strong>{role}</strong> role will appear here soon.
                </p>
            </div>
        </div>
      )}
    </div>
  );
}
