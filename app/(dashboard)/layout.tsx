import { DashboardLayout } from "@/components/layouts/DashboardLayout";

export default function RootDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardLayout>{children}</DashboardLayout>;
}
