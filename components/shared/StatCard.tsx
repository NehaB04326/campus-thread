import { Card, CardContent } from "@/components/ui/card";

interface StatCardProps {
  label: string;
  value: string;
}

export function StatCard({ label, value }: StatCardProps) {
  return (
    <div className="flex flex-col items-center justify-center p-6 text-center">
      <span className="text-3xl md:text-4xl font-black text-primary mb-1 tracking-tight">
        {value}
      </span>
      <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
        {label}
      </span>
    </div>
  );
}
