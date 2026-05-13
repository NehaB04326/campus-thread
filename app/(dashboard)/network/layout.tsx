import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Alumni Network",
};

export default function NetworkLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
