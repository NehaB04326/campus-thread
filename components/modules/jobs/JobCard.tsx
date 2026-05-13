"use client"

import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { MapPin, Building2, Calendar, User, Briefcase, Banknote, Sparkles, ArrowUpRight } from "lucide-react"
import { ApplyButton } from "./ApplyButton"
import Link from "next/link"
import { JobListing } from "@/lib/constants/jobs"

interface JobCardProps {
  job: JobListing
  role: string
}

export function JobCard({ job, role }: JobCardProps) {
  return (
    <Link 
      href={`/jobs/${job.id}`}
      className="group relative flex flex-col md:flex-row gap-6 p-6 rounded-3xl border-2 border-border/40 bg-card/60 shadow-sm hover:shadow-md hover:border-primary/30 transition-all cursor-pointer overflow-hidden"
    >
      {/* Referral Banner */}
      {job.postedBy.role === "Alumni" && (
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-transparent" />
      )}

      {/* Left: Logo */}
      <div className="shrink-0 flex items-center justify-center size-14 rounded-2xl bg-muted/50 border-2 border-border/40 font-black text-xl text-muted-foreground group-hover:bg-primary/5 group-hover:text-primary transition-colors">
        {job.company.charAt(0)}
      </div>

      {/* Center: Info */}
      <div className="flex-1 space-y-3">
        {job.postedBy.role === "Alumni" && (
          <div className="text-[10px] font-black uppercase tracking-widest text-primary flex items-center gap-1.5 mb-1 bg-primary/5 w-fit px-2 py-0.5 rounded-full">
            <Sparkles className="size-3" />
            Referred by {job.postedBy.name} — Batch {job.postedBy.batch}
          </div>
        )}

        <div className="space-y-1">
          <div className="flex items-center gap-3 flex-wrap">
            <h3 className="text-xl font-black tracking-tight group-hover:text-primary transition-colors">{job.title}</h3>
            {role === "student" && (
              <Badge className="bg-green-500/10 text-green-600 border-green-500/20 font-black text-[10px] uppercase tracking-widest rounded-lg flex items-center gap-1">
                <Sparkles className="size-3" />
                {job.matchScore}% Match
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-4 text-sm font-semibold text-muted-foreground flex-wrap">
            <span className="flex items-center gap-1.5">
              <Building2 className="size-4" />
              {job.company}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="size-4" />
              {job.location} • {job.workMode}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="size-4" />
              {job.postedAt}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary" className="bg-primary/5 text-primary hover:bg-primary/5 border-none font-bold rounded-xl px-2.5 py-0.5">
            <Banknote className="size-3 mr-1.5" />
            {job.package}
          </Badge>
          <Badge variant="secondary" className="bg-muted text-muted-foreground hover:bg-muted border-none font-bold rounded-lg px-2.5 py-0.5">
            <Briefcase className="size-3 mr-1.5" />
            {job.type}
          </Badge>
          {job.skills.slice(0, 3).map(skill => (
            <Badge key={skill} variant="outline" className="border-border/60 text-muted-foreground font-bold rounded-lg px-2.5 py-0.5">
              {skill}
            </Badge>
          ))}
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex flex-col justify-center items-end gap-3 min-w-[140px]" onClick={e => e.stopPropagation()}>
        <div className="flex items-center gap-2 mb-2">
            <Avatar className="size-6 rounded-lg border border-border/50">
                <AvatarFallback className="text-[10px] bg-primary/10 text-primary font-black">
                    {job.postedBy.name.charAt(0)}
                </AvatarFallback>
            </Avatar>
            <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                Posted by {job.postedBy.role}
            </span>
        </div>
        <ApplyButton initialStatus={job.isApplied ? "applied" : "apply"} />
      </div>
    </Link>
  )
}
