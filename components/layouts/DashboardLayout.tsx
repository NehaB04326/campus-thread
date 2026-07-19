"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { AppSidebar } from "@/components/app-sidebar"
import { TopNavBar } from "@/components/shared/TopNavBar"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { useUser } from "@/hooks/use-user"
import { Loader2 } from "lucide-react"
import { ProfileSetup } from "@/components/modules/profile/ProfileSetup"
import { StudentProfileSetupForm } from "@/components/modules/student/StudentProfileSetupForm"

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  const { user, isLoading, isAuthenticated, refetch } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/auth");
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const role = user.role;
  const studentProfile = user?.studentProfile;
  const alumniProfile = user?.alumniProfile;
  const tnpProfile = user?.tnpProfile;
  const hodProfile = user?.hodProfile;
  const recruiterProfile = user?.recruiterProfile;

  let isProfileIncomplete = false;

  if (role === "student") {
    isProfileIncomplete = !studentProfile ||
      !studentProfile.department ||
      !studentProfile.batch ||
      !studentProfile.branch ||
      !studentProfile.location ||
      !studentProfile.about ||
      !user.phone ||
      !user.rollNumber;
  } else if (role === "alumni") {
    isProfileIncomplete = !alumniProfile ||
      !alumniProfile.company ||
      !alumniProfile.designation ||
      !alumniProfile.batch ||
      !alumniProfile.location;
  } else if (role === "tnp") {
    isProfileIncomplete = !tnpProfile ||
      !tnpProfile.organization ||
      !tnpProfile.position ||
      !tnpProfile.location;
  } else if (role === "hod") {
    isProfileIncomplete = !hodProfile ||
      !hodProfile.department ||
      !hodProfile.location;
  } else if (role === "recruiter") {
    isProfileIncomplete = !recruiterProfile ||
      !recruiterProfile.company ||
      !recruiterProfile.location;
  }

  return (
    <SidebarProvider>
      <AppSidebar role={role} user={user} />
      <SidebarInset className="bg-background shadow-sm border-l border-t border-border/40 md:rounded-tl-2xl">
        <TopNavBar />
        <main className="flex flex-1 flex-col gap-4 p-4 lg:p-8">
          <div className="flex-1">
            {isProfileIncomplete ? (
              role === "student" ? (
                <StudentProfileSetupForm user={user} onComplete={refetch} />
              ) : (
                <ProfileSetup initialName={user.name} role={role} onComplete={refetch} />
              )
            ) : (
              children
            )}
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}

