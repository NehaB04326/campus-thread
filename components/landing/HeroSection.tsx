import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Users, GraduationCap } from "lucide-react";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative pt-20 pb-20 md:pt-32 md:pb-32 overflow-hidden">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="flex flex-col items-center text-center space-y-12">
          <div className="space-y-8 animate-in fade-in duration-1000">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mx-auto">
              <Sparkles className="w-4 h-4" />
              <span>Smart Networking for Smart Colleges</span>
            </div>
            
            <h1 className="text-4xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1.05] text-foreground max-w-4xl">
                Bridge the Gap Between <span className="text-primary italic">Students</span> & <span className="text-primary underline decoration-primary/30">Alumni</span>
            </h1>
            
            <p className="text-lg md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                AI-powered career guidance, placement tracking, and alumni networking — all in one platform tailored for your college ecosystem.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button asChild size="lg" className="h-14 px-10 text-lg font-bold shadow-xl shadow-primary/20 hover:shadow-primary/30 transition-all gap-2 rounded-full">
                    <Link href="/auth">
                        <GraduationCap className="w-5 h-5" />
                        I&apos;m a Student
                    </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-14 px-10 text-lg font-bold border-2 hover:bg-muted transition-all gap-2 rounded-full">
                    <Link href="/auth">
                        <Users className="w-5 h-5" />
                        I&apos;m an Alumni
                    </Link>
                </Button>
            </div>

            <div className="flex flex-col items-center gap-4 pt-8 text-sm font-medium text-muted-foreground">
                <div className="flex -space-x-3">
                    {[1,2,3,4,5].map(i => (
                        <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-muted overflow-hidden shadow-sm">
                            <Image src={`https://i.pravatar.cc/150?u=${i + 10}`} alt="Avatar" width={48} height={48} />
                        </div>
                    ))}
                    <div className="w-12 h-12 rounded-full border-4 border-white bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold shadow-sm">
                        500+
                    </div>
                </div>
                <span className="bg-muted px-4 py-1 rounded-full">Trusted by <span className="text-primary font-bold">5,000+</span> seekers and mentors</span>
            </div>
          </div>

          {/* Decorative Background Elements */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 bg-primary/5 w-full max-w-5xl aspect-square rounded-full blur-[120px]" />
        </div>
      </div>
    </section>
  );
}
