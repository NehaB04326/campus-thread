"use client"

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/shared/ModeToggle";

export function NavBar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 flex items-center justify-center overflow-hidden rounded-lg border">
            <Image 
              src="/Logo.png" 
              alt="CampusThread Logo" 
              width={36} 
              height={36} 
              className="object-contain"
            />
          </div>
          <span className="text-xl font-bold tracking-tighter text-foreground">
            Campus<span className="text-primary">Thread</span>
          </span>
        </div>

        <nav className="hidden md:flex flex-1 justify-center items-center gap-8">
          <Link href="#features" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            Features
          </Link>
          <Link href="#about" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            About
          </Link>
          <Link href="#community" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            Community
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <ModeToggle />
          <Button asChild className="font-semibold shadow-sm">
            <Link href="/auth">Portal Login</Link>
          </Button>
        </div>

        {/* Mobile Menu Button - simplified for landing */}
        <div className="md:hidden">
            <Button variant="ghost" size="icon">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
            </Button>
        </div>
      </div>
    </header>
  );
}
