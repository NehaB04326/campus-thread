import { useQuery, useQueryClient } from "@tanstack/react-query";

export type RoleId = "student" | "alumni" | "tnp" | "hod" | "recruiter" | "admin";

interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  role: RoleId;
}

const DEFAULT_USER: UserProfile = {
  name: "Rahul",
  email: "rahul@college.edu",
  avatar: "/avatars/default.jpg",
  role: "student", // Default role
};

export function useUser() {
  const queryClient = useQueryClient();

  // We use initialData to populate the cache immediately with our mock user
  const { data: user } = useQuery<UserProfile>({
    queryKey: ["currentUser"],
    queryFn: () => Promise.resolve(DEFAULT_USER), 
    initialData: DEFAULT_USER,
    staleTime: Infinity, // For mock data, it never goes stale
  });

  // A convenient setter to quickly switch roles in our UI for demonstration purposes
  const setRole = (newRole: RoleId) => {
    queryClient.setQueryData<UserProfile>(["currentUser"], (old) => {
      if (!old) return old;
      
      // Also update the name contextually for better demo immersion
      let newName = old.name;
      if (newRole === "student") newName = "Rahul";
      if (newRole === "alumni") newName = "Priya Sharma";
      if (newRole === "tnp") newName = "Director TnP";
      
      return { ...old, role: newRole, name: newName };
    });
  };

  return { user: user as UserProfile, setRole };
}
