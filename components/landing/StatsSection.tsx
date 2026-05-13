import { StatCard } from "@/components/shared/StatCard";
import { Separator } from "@/components/ui/separator";

const STATS = [
  { label: "Alumni Connected", value: "5,000+" },
  { label: "Placement Rate", value: "92%" },
  { label: "Companies", value: "300+" },
  { label: "Departments", value: "15" },
];

export function StatsSection() {
  return (
    <section className="bg-primary/5 py-12 border-y border-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 divide-x divide-border">
          {STATS.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
