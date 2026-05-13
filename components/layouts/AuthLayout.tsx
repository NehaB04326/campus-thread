import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen">
      {/* Left side: Branding and Features */}
      <div className="hidden lg:flex flex-1 bg-neutral-950 relative overflow-hidden flex-col justify-between p-12">
        {/* Mesh Gradient */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[160px] transform translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[140px] transform -translate-x-1/4 translate-y-1/4" />

        <Link href={"/"}>
          <div className="relative z-10 flex items-center gap-2">
              <div className="w-10 h-10 flex items-center justify-center overflow-hidden rounded-xl">
                  <Image 
                    src="/Logo.png" 
                    alt="CampusThread Logo" 
                    width={40} 
                    height={40} 
                    className="object-contain"
                  />
              </div>
              <span className="text-2xl font-black tracking-tighter text-white">
                  Campus<span className="text-primary">Thread</span>
              </span>
          </div>
        </Link>

        <div className="relative z-10 max-w-lg space-y-8">
            <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.1] text-white">
                Your Network, <br/><span className="text-primary italic">clearly.</span>
            </h1>
            <p className="text-xl text-neutral-400 font-medium">
                A powerful institutional network platform built for clarity, career mentorship, and connection.
            </p>
            
            <div className="space-y-6 pt-4">
                {[
                    "Verified Alumni Network",
                    "Career Mentorship Matching",
                    "Direct Placement Support"
                ].map((feature, i) => (
                    <div key={i} className="flex items-center gap-4 text-neutral-300">
                        <CheckCircle2 className="w-6 h-6 text-primary" />
                        <span className="text-lg font-semibold">{feature}</span>
                    </div>
                ))}
            </div>
        </div>

        <div className="relative z-10 text-neutral-500 text-sm font-medium">
            © {new Date().getFullYear()} CampusThread. For institutional use only.
        </div>
      </div>

      {/* Right side: Auth Form */}
      <div className="flex-1 flex items-center justify-center bg-background p-4 md:p-8">
        <div className="w-full max-w-md">
            {children}
        </div>
      </div>
    </div>
  );
}
