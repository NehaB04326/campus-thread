import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Placement Tracker",
};

export default function TrackerLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
