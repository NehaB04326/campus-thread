import { RoleCard } from "@/components/shared/RoleCard";
import { GraduationCap, Briefcase, Building2, UserCog, Users, Landmark } from "lucide-react";

const ROLES = [
  {
    title: "Students",
    icon: <GraduationCap />,
    description: "Launch your career with personalized guidance and networking.",
    features: [
      "AI-powered mentor matching",
      "End-to-end placement tracking",
      "Exclusive peer-to-peer feed",
      "Skill-based job alerts"
    ]
  },
  {
    title: "Alumni",
    icon: <Users />,
    description: "Give back to your alma mater while growing your network.",
    features: [
      "Mentor junior students",
      "Post job referrals easily",
      "Direct messaging with peers",
      "Professional networking tools"
    ]
  },
  {
    title: "TnP Cell",
    icon: <Briefcase />,
    description: "Streamline the entire campus recruitment process.",
    features: [
      "Centralized placement tracker",
      "Company visit coordination",
      "Student performance analytics",
      "Direct recruiter bridge"
    ]
  },
  {
    title: "HOD / Principal",
    icon: <Landmark />,
    description: "Get high-level insights into your institution's success.",
    features: [
      "Department-level analytics",
      "Placement success dashboards",
      "Alumni reach-out reports",
      "Institutional growth metrics"
    ]
  },
  {
    title: "Recruiters",
    icon: <Building2 />,
    description: "Connect with the best talent your college has to offer.",
    features: [
      "Talent search with filters",
      "Bulk job posting tools",
      "Campus drive management",
      "Direct student interaction"
    ]
  },
  {
    title: "Super Admin",
    icon: <UserCog />,
    description: "Full control over the platform's security and users.",
    features: [
      "Role-based access control",
      "System-wide log monitoring",
      "Custom platform configuration",
      "Bulk user management"
    ]
  }
];

export function RoleCardsSection() {
  return (
    <section id="features" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-sm font-black uppercase tracking-widest text-primary">Key Roles</h2>
          <h3 className="text-3xl md:text-5xl font-black text-foreground">
            A Tailored Experience for <span className="text-primary italic">Everyone</span>
          </h3>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Our platform is designed to cater to every stakeholder in the college ecosystem, ensuring specialized tools for every need.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ROLES.map((role, index) => (
            <RoleCard key={index} {...role} />
          ))}
        </div>
      </div>
    </section>
  );
}
