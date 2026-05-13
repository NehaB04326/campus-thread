import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentees",
};

export default function MenteesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
