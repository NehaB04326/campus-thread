import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentorship",
};

export default function MentorshipLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
