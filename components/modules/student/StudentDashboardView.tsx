"use client"

import { StatCard } from "@/components/modules/student/StatCard"
import { JobCard } from "@/components/modules/student/JobCard"
import { AlumniCard } from "@/components/modules/student/AlumniCard"
import { EventItem } from "@/components/modules/student/EventItem"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Users,
  Briefcase,
  Target,
  CalendarCheck,
  ArrowUpRight,
  TrendingUp,
  Clock,
} from "lucide-react"
import { useUser } from "@/hooks/use-user"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export function StudentDashboardView() {
  const { user } = useUser()
  const userName = user.name

  return (
    <div className="animate-in space-y-8 duration-1000 fade-in slide-in-from-bottom-4">
      {/* 1. WELCOME BANNER */}
      <Card className="overflow-hidden border-primary/20 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent p-8 shadow-none">
        <div className="relative z-10 flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="space-y-3 text-center md:text-left">
            <h1 className="text-3xl font-black tracking-tight text-foreground md:text-4xl">
              Good morning, {userName} 👋
            </h1>
            <p className="text-lg font-semibold text-muted-foreground">
              Your placement season starts in{" "}
              <span className="text-primary italic">42 days</span>. Keep
              pushing!
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4 md:justify-start">
              <Button
                className="h-12 px-6 font-bold"
                asChild
              >
                <Link href="#">
                  Complete Profile
                  <Badge className="ml-2 h-5 bg-orange-500 text-[10px] text-white hover:bg-orange-600">
                    65% Done
                  </Badge>
                </Link>
              </Button>
              <Button
                variant="outline"
                className="h-12 px-6 font-bold"
              >
                Browse Jobs
              </Button>
            </div>
          </div>
          <div className="hidden lg:block">
            <Card className="overflow-hidden p-4 backdrop-blur-md shadow-none">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md">
                  <TrendingUp className="size-5" />
                </div>
                <span className="text-sm font-black tracking-widest text-primary uppercase">
                  Readiness Score
                </span>
              </div>
              <div className="flex items-end gap-2">
                <span className="text-5xl font-black text-primary">84</span>
                <span className="mb-1.5 text-xs font-bold tracking-widest text-primary/70 uppercase">
                  A- Grade
                </span>
              </div>
            </Card>
          </div>
        </div>
        {/* Abstract Background Element */}
        <div className="absolute top-0 right-0 h-64 w-64 translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl" />
      </Card>

      {/* 2. STATS ROW */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Profile Strength"
          value="65%"
          icon={Target}
          progress={65}
          description="Needs LinkedIn URL & Skills"
        />
        <StatCard
          title="Jobs Applied"
          value="07"
          icon={Briefcase}
          description="+2 since last week"
        />
        <StatCard
          title="Alumni Connections"
          value="12"
          icon={Users}
          description="4 mentors interested"
        />
        <StatCard
          title="Interviews"
          value="02"
          icon={CalendarCheck}
          description="Next one April 18th"
        />
      </div>

      {/* 3. TWO-COLUMN CONTENT */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
        {/* LEFT COLUMN (60%) */}
        <div className="space-y-8 lg:col-span-3">
          {/* Recommended Jobs */}
          <section className="space-y-4">
            <div className="flex items-center justify-between px-1">
              <div className="space-y-1">
                <h3 className="flex items-center gap-2 text-xl font-black tracking-tight">
                  <Briefcase className="size-5 text-primary" />
                  Recommended Jobs
                </h3>
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase">
                  Tailored to your skills
                </p>
              </div>
              <Button variant="link" className="px-0 font-bold text-primary">
                View All <ArrowUpRight className="ml-1 size-4" />
              </Button>
            </div>
            <div className="space-y-4">
              <JobCard
                title="SDE Intern"
                company="Google"
                location="Bangalore"
                match={87}
              />
              <JobCard
                title="Data Analyst"
                company="Flipkart"
                location="Remote"
                match={74}
              />
              <JobCard
                title="Frontend Dev"
                company="Razorpay"
                location="Pune"
                match={91}
              />
            </div>
          </section>

          {/* Applications Tracker */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 px-1">
              <Clock className="size-5 text-primary" />
              <h3 className="text-xl font-black tracking-tight">
                Your Applications
              </h3>
            </div>
            <Card className="p-0 shadow-none overflow-hidden backdrop-blur-sm">
              <Table>
                <TableHeader className="bg-muted/30">
                  <TableRow className="border-b-2 hover:bg-transparent">
                    <TableHead className="h-12 text-[10px] font-black tracking-widest uppercase">
                      Company
                    </TableHead>
                    <TableHead className="h-12 text-[10px] font-black tracking-widest uppercase">
                      Role
                    </TableHead>
                    <TableHead className="h-12 text-[10px] font-black tracking-widest uppercase">
                      Applied On
                    </TableHead>
                    <TableHead className="h-12 text-right text-[10px] font-black tracking-widest uppercase">
                      Status
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    {
                      company: "Adobe",
                      role: "Software Intern",
                      date: "April 10, 2024",
                      status: "Shortlisted",
                      color: "bg-blue-500",
                    },
                    {
                      company: "Microsoft",
                      role: "SDE-1",
                      date: "April 08, 2024",
                      status: "Interview",
                      color: "bg-orange-500",
                    },
                    {
                      company: "TCS",
                      role: "System Engineer",
                      date: "April 02, 2024",
                      status: "Applied",
                      color: "bg-gray-500",
                    },
                    {
                      company: "Amazon",
                      role: "Cloud Support",
                      date: "March 28, 2024",
                      status: "Rejected",
                      color: "bg-red-500",
                    },
                  ].map((app, i) => (
                    <TableRow
                      key={i}
                      className="border-border/40 hover:bg-primary/[0.02]"
                    >
                      <TableCell className="text-sm font-bold">
                        {app.company}
                      </TableCell>
                      <TableCell className="text-sm font-medium text-muted-foreground">
                        {app.role}
                      </TableCell>
                      <TableCell className="text-sm font-medium text-muted-foreground">
                        {app.date}
                      </TableCell>
                      <TableCell className="text-right">
                        <Badge
                          className={`${app.color} rounded-full border-none px-2.5 text-[10px] font-bold text-white`}
                        >
                          {app.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </section>
        </div>

        {/* RIGHT COLUMN (40%) */}
        <div className="space-y-8 lg:col-span-2">
          {/* Alumni Mentors */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 px-1">
              <Users className="size-5 text-primary" />
              <h3 className="text-xl font-black tracking-tight">
                Alumni Mentors for You
              </h3>
            </div>
            <div className="space-y-3">
              <AlumniCard
                name="Priya Sharma"
                batch="2021"
                role="SDE2"
                company="Microsoft"
              />
              <AlumniCard
                name="Ankit Verma"
                batch="2018"
                role="Lead Designer"
                company="Canva"
              />
              <AlumniCard
                name="Rohan Das"
                batch="2022"
                role="Product Analyst"
                company="Meta"
              />
            </div>
            <Button
              variant="outline"
              className="h-12 w-full py-6 font-bold"
            >
              Browse More Mentors
            </Button>
          </section>

          {/* Upcoming Events */}
          <Card className="p-6 shadow-none">
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-primary/10 p-2">
                <CalendarCheck className="size-4 text-primary" />
              </div>
              <h3 className="text-lg font-black tracking-tight">
                Upcoming Events
              </h3>
            </div>
            <div className="space-y-2">
              <EventItem
                title="Placement Drive: Infosys"
                date="April 18"
                type="Placement"
              />
              <EventItem
                title="Resume Workshop"
                date="April 15"
                type="Guidance"
              />
              <EventItem
                title="Alumni Talk: Life at Google"
                date="April 20"
                type="Networking"
              />
            </div>
          </Card>

          {/* Quick Stats Widget */}
          <Card className="bg-primary p-6 text-primary-foreground">
            <h4 className="font-bold">Networking Tip 💡</h4>
            <p className="text-sm leading-relaxed text-primary-foreground/80">
              80% of jobs are never posted. Start by reaching out to 2 alumni
              from your target company today!
            </p>
            <Button
              variant="secondary"
              className="w-full font-bold text-primary"
            >
              Find Alumni
            </Button>
          </Card>
        </div>
      </div>
    </div>
  )
}
