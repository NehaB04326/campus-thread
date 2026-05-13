import Link from "next/link";
import Image from "next/image";
import { Earth } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-muted py-12 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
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
            <p className="text-sm text-muted-foreground max-w-xs transition-colors">
              Empowering students and alumni through meaningful connections, career guidance, and placement support.
            </p>
            {/* <div className="flex items-center gap-4">
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Earth className="w-5 h-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Earth className="w-5 h-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Earth className="w-5 h-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Earth className="w-5 h-5" />
              </Link>
            </div> */}
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Platform</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-primary transition-colors">Alumni Directory</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Job Board</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Mentorship</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Event Tracker</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Success Stories</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Contact</h4>
            <p className="text-sm text-muted-foreground mb-2">
              Campus Thread Inc.
            </p>
            <p className="text-sm text-muted-foreground">
              contact@campusthread.edu
            </p>
            <p className="text-sm text-muted-foreground">
              +91 9876543210
            </p>
          </div>
        </div>
        <div className="border-t border-border mt-12 pt-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} CampusThread. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
