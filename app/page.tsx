import { NavBar } from "@/components/shared/NavBar";
import { Footer } from "@/components/shared/Footer";
import { HeroSection } from "@/components/landing/HeroSection";
import { RoleCardsSection } from "@/components/landing/RoleCardsSection";
import { StatsSection } from "@/components/landing/StatsSection";
import { HowItWorks } from "@/components/landing/HowItWorks";
import Link from "next/link";

export default function Page() {
  return (
    <main className="flex min-h-screen flex-col bg-background selection:bg-primary/30 selection:text-primary-foreground">
      <NavBar />
      
      <div className="h-16 shrink-0" />

      <div className="flex-grow">
        <div id="about">
          <HeroSection />
        </div>
        <div id="community">
          <StatsSection />
        </div>
        <RoleCardsSection />
        <div id="features">
          <HowItWorks />
        </div>
        
        {/* Final CTA Section */}
        <section className="py-24 bg-primary text-white">
            <div className="container mx-auto px-4 text-center space-y-8">
                <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight max-w-4xl mx-auto leading-tight">
                    Ready to Transform Your College <span className="underline decoration-white/30 italic">Networking</span> Experience?
                </h2>
                <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto">
                    Join thousands of students and alumni today and start building your institution's digital legacy.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link href="/auth" className="h-14 px-10 rounded-full bg-white text-primary font-black text-lg shadow-2xl hover:bg-white/90 transform hover:scale-105 transition-all flex items-center justify-center">
                        Get Started Now
                    </Link>
                    <button className="h-14 px-10 rounded-full bg-transparent border-2 border-white/40 text-white font-black text-lg hover:bg-white/10 transition-all">
                        Contact Sales
                    </button>
                </div>
            </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
