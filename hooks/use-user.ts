import { useQuery, useQueryClient } from "@tanstack/react-query";

export type RoleId = "student" | "alumni" | "tnp" | "hod" | "recruiter" | "admin";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: RoleId;
  phone?: string;
  rollNumber?: string;
  studentProfile?: {
    id: string;
    userId: string;
    department?: string;
    year?: string;
    batch?: string;
    location?: string;
    cgpa?: string;
    semester?: string;
    branch?: string;
    isEligible: boolean;
    about?: string;
    skills: string[];
    resumeName?: string;
    resumeDate?: string;
    resumeVerified: boolean;
    experience?: any;
    education?: any;
  } | null;
  alumniProfile?: any;
  tnpProfile?: any;
  hodProfile?: any;
  recruiterProfile?: any;
}

export function useUser() {
  const queryClient = useQueryClient();

  const { data: user, isLoading, error, refetch } = useQuery<UserProfile | null>({
    queryKey: ["currentUser"],
    queryFn: async () => {
      try {
        const res = await fetch("/api/auth/me");
        if (!res.ok) {
          if (res.status === 401) {
            return null; // Not authenticated
          }
          throw new Error("Failed to verify user session");
        }
        return await res.json();
      } catch (err) {
        console.error("useUser fetch error:", err);
        return null;
      }
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  const setRole = (newRole: RoleId) => {
    queryClient.setQueryData<UserProfile | null>(["currentUser"], (old) => {
      if (!old) return old;
      
      let newName = old.name;
      if (newRole === "student" && old.name === "Google Recruiter") newName = "Rahul";
      if (newRole === "alumni" && old.name === "Rahul") newName = "Priya Sharma";
      if (newRole === "tnp") newName = "Director TnP";
      if (newRole === "recruiter") newName = "Google Recruiter";
      if (newRole === "hod") newName = "Dr. Ananya Iyer";
      
      return { ...old, role: newRole, name: newName };
    });
  };

  const logout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      queryClient.setQueryData(["currentUser"], null);
      window.location.href = "/auth";
    } catch (err) {
      console.error("Logout request error:", err);
    }
  };

  return { 
    user: user as UserProfile, 
    isLoading, 
    error, 
    setRole, 
    logout,
    refetch,
    isAuthenticated: !!user 
  };
}

