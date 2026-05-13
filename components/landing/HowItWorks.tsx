import { UserPlus, Zap, TrendingUp } from "lucide-react";

const STEPS = [
  {
    icon: <UserPlus className="w-8 h-8" />,
    title: "Create your profile",
    description: "Join as a Student or Alumni and highlight your skills, experience, and interests.",
    step: 1
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: "Get matched",
    description: "Our AI matches you with the right mentors, job opportunities, or industry experts.",
    step: 2
  },
  {
    icon: <TrendingUp className="w-8 h-8" />,
    title: "Track your journey",
    description: "Manage your growth and placement journey end-to-end with real-time analytics.",
    step: 3
  }
];

export function HowItWorks() {
  return (
    <section className="py-24 bg-muted/50 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
          <h2 className="text-sm font-black uppercase tracking-widest text-primary">How it Works</h2>
          <h3 className="text-3xl md:text-5xl font-black text-foreground">Your Path to <span className="text-primary italic font-serif">Success</span></h3>
          <p className="text-lg text-muted-foreground">
            A simple 3-step process to get started with the most powerful college network.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-[2.75rem] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-primary/20 via-primary to-primary/20 -z-0" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
            {STEPS.map((step, index) => (
              <div key={index} className="flex flex-col items-center text-center space-y-6 group">
                <div className="relative">
                  <div className="w-20 h-20 bg-background border-2 border-primary/20 rounded-2xl flex items-center justify-center text-primary shadow-xl group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500 transform group-hover:rotate-6">
                    {step.icon}
                  </div>
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold border-2 border-white">
                    {step.step}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h4 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {step.title}
                  </h4>
                  <p className="text-muted-foreground leading-relaxed max-w-[280px]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
