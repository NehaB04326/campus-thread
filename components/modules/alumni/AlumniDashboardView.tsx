"use client"

import { StatCard } from "@/components/modules/student/StatCard"
import { MenteeCard } from "@/components/modules/alumni/MenteeCard"
import { ReferralCTA } from "@/components/modules/alumni/ReferralCTA"
import { ActivityFeed } from "@/components/modules/alumni/ActivityFeed"
import { ConnectionRequest } from "@/components/modules/alumni/ConnectionRequest"
import { ProfileSnapshot } from "@/components/modules/alumni/ProfileSnapshot"
import { Button } from "@/components/ui/button"
import { useUser } from "@/hooks/use-user"
import { 
    GraduationCap, 
    Briefcase, 
    Eye, 
    Link, 
    X,
    Users,
    UserPlus,
    Newspaper
} from "lucide-react"
import { useState } from "react"

export function AlumniDashboardView() {
  const { user } = useUser()
  const [showBanner, setShowBanner] = useState(true)

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      {/* 1. PROFILE COMPLETION BANNER */}
      {showBanner && (
          <div className="relative overflow-hidden rounded-2xl bg-muted/40 border-2 border-border/50 p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="space-y-1">
                  <h3 className="font-black text-lg text-foreground tracking-tight">Your profile is 80% complete 🚀</h3>
                  <p className="text-sm font-medium text-muted-foreground">
                      Add your current projects to inspire students and increase visibility!
                  </p>
              </div>
              <div className="flex items-center gap-3 w-full md:w-auto">
                  <Button className="w-full md:w-auto font-bold rounded-xl shadow-sm">
                      Complete Profile
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="shrink-0 rounded-full text-muted-foreground hover:bg-muted"
                    onClick={() => setShowBanner(false)}
                  >
                      <X className="size-5" />
                  </Button>
              </div>
          </div>
      )}

      {/* 2. STATS ROW */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard 
              title="Mentees Active" 
              value="04" 
              icon={GraduationCap} 
              description="2 pending requests"
              progress={100}
          />
          <StatCard 
              title="Referrals Posted" 
              value="02" 
              icon={Briefcase} 
              description="3 successful hires"
          />
          <StatCard 
              title="Profile Views" 
              value="138" 
              icon={Eye} 
              description="This month"
          />
          <StatCard 
              title="Connections" 
              value="67" 
              icon={Link} 
              description="Top 10% networker"
          />
      </div>

      {/* 3. TWO-COLUMN CONTENT */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* LEFT COLUMN (60%) */}
          <div className="lg:col-span-3 space-y-8">
              {/* Mentee List */}
              <section className="space-y-4">
                  <div className="flex items-center justify-between px-1">
                      <div className="flex items-center gap-2">
                          <Users className="size-5 text-primary" />
                          <h3 className="text-xl font-black tracking-tight">My Mentees</h3>
                      </div>
                      <Button variant="link" className="font-bold text-primary px-0">
                          View All
                      </Button>
                  </div>
                  <div className="space-y-3">
                      <MenteeCard 
                          name="Ankit Verma" 
                          department="Computer Science" 
                          year="2025" 
                          lastInteraction="2 days ago" 
                          status="Active" 
                      />
                      <MenteeCard 
                          name="Priya Patel" 
                          department="Information Tech" 
                          year="2024" 
                          lastInteraction="1 week ago" 
                          status="Active" 
                      />
                      <MenteeCard 
                          name="Rohan Das" 
                          department="Electronics" 
                          year="2026" 
                          lastInteraction="Just now" 
                          status="Pending" 
                      />
                  </div>
              </section>

              {/* Job Referral CTA */}
              <section>
                  <ReferralCTA />
              </section>

              {/* Activity Feed */}
              <section className="rounded-3xl border-2 border-border/40 bg-card/50 p-6 shadow-sm">
                  <ActivityFeed />
              </section>
          </div>

          {/* RIGHT COLUMN (40%) */}
          <div className="lg:col-span-2 space-y-8">
              {/* Profile Snapshot */}
              <section>
                  <ProfileSnapshot />
              </section>

              {/* Incoming Connections */}
              <section className="space-y-4 rounded-3xl border-2 border-border/40 bg-card/50 p-6 shadow-sm">
                  <div className="flex items-center gap-2 mb-2">
                      <div className="p-1.5 bg-primary/10 rounded-lg">
                          <UserPlus className="size-4 text-primary" />
                      </div>
                      <h3 className="text-lg font-black tracking-tight">Connection Requests</h3>
                  </div>
                  <div className="space-y-2">
                      <ConnectionRequest name="Sneha Kapoor" detail="B.Tech • CS • 2025" />
                      <ConnectionRequest name="Vikram Singh" detail="M.Tech • Data • 2024" />
                      <ConnectionRequest name="Aditya Nair" detail="B.Tech • IT • 2026" />
                  </div>
                  <Button variant="outline" className="w-full font-bold border-border/50 hover:bg-muted/50 rounded-xl mt-4">
                      See all 12 requests
                  </Button>
              </section>

              {/* College News */}
              <section className="space-y-4 rounded-3xl border-2 border-border/40 bg-card/50 p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                          <div className="p-1.5 bg-orange-500/10 rounded-lg">
                              <Newspaper className="size-4 text-orange-500" />
                          </div>
                          <h3 className="text-lg font-black tracking-tight">College News</h3>
                      </div>
                      <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest text-right">Updates</span>
                  </div>
                  <div className="space-y-5">
                      <div className="group cursor-pointer">
                          <h4 className="font-bold text-sm leading-tight group-hover:text-primary transition-colors">Tech Fest 2025 Dates Announced</h4>
                          <p className="text-xs text-muted-foreground mt-1 font-medium">Join us as a guest speaker for the annual hackathon.</p>
                      </div>
                      <div className="group cursor-pointer">
                          <h4 className="font-bold text-sm leading-tight group-hover:text-primary transition-colors">New AI Research Lab Inaugurated</h4>
                          <p className="text-xs text-muted-foreground mt-1 font-medium">Funded by the class of 2010 alumni network.</p>
                      </div>
                  </div>
                  <Button variant="link" className="w-full font-bold text-primary mt-2">
                      Read more college news
                  </Button>
              </section>
          </div>
      </div>
    </div>
  )
}
