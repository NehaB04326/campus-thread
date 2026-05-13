"use client"

import Link from "next/link"
import { ArrowLeft, Home, Search } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="relative w-full max-w-lg text-center space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
        
        {/* Large 404 Background Text */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 -z-10 select-none">
          <span className="text-[12rem] md:text-[20rem] font-black text-primary/[0.03] leading-none">404</span>
        </div>

        <div className="space-y-4 relative">
          <div className="w-24 h-24 bg-primary/10 text-primary rounded-[2.5rem] flex items-center justify-center mx-auto shadow-2xl border border-primary/20 rotate-3">
            <Search className="size-10" />
          </div>
          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-foreground italic">
              Page <span className="text-primary not-italic">Missing.</span>
            </h1>
            <p className="text-muted-foreground font-medium text-lg max-w-sm mx-auto leading-relaxed">
              We've searched every corner of the <span className="text-foreground font-bold italic">CampusThread</span> network, but couldn't find what you're looking for.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Button asChild size="lg" className="h-14 px-8 rounded-2xl font-black text-lg shadow-xl hover:scale-105 transition-transform">
            <Link href="/">
              <Home className="mr-2 size-5" />
              Back to Home
            </Link>
          </Button>
          <Button variant="outline" size="lg" onClick={() => window.history.back()} className="h-14 px-8 rounded-2xl font-black text-lg border-2 hover:bg-white/10 dark:hover:bg-white/5 hover:scale-105 transition-transform">
            <ArrowLeft className="mr-2 size-5" />
            Go Back
          </Button>
        </div>

        <div className="pt-8 text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-black">
          Development Team • Institutional Portal
        </div>
      </div>
    </div>
  )
}
