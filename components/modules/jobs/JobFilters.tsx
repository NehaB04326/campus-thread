"use client"

import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function JobFilters() {
  return (
    <div className="space-y-8 w-[260px] shrink-0 hidden lg:block">
      <div className="flex items-center justify-between">
        <h3 className="font-black text-lg tracking-tight">Filters</h3>
        <Button variant="link" className="text-xs font-bold p-0 h-auto text-primary">Clear All</Button>
      </div>

      {/* Job Type */}
      <div className="space-y-4">
        <h4 className="text-xs font-black uppercase tracking-widest text-muted-foreground">Job Type</h4>
        <div className="grid gap-3">
          {["Full-time", "Internship", "Contract"].map((type) => (
            <div key={type} className="flex items-center space-x-3">
              <Checkbox id={type} className="rounded-md border-2 border-border/60 data-[state=checked]:bg-primary data-[state=checked]:border-primary" />
              <Label htmlFor={type} className="text-sm font-semibold cursor-pointer">{type}</Label>
            </div>
          ))}
        </div>
      </div>

      {/* Location */}
      <div className="space-y-4">
        <h4 className="text-xs font-black uppercase tracking-widest text-muted-foreground">Location</h4>
        <div className="grid gap-3">
          {["Remote", "On-site", "Hybrid"].map((loc) => (
            <div key={loc} className="flex items-center space-x-3">
              <Checkbox id={loc} className="rounded-md border-2 border-border/60 data-[state=checked]:bg-primary data-[state=checked]:border-primary" />
              <Label htmlFor={loc} className="text-sm font-semibold cursor-pointer">{loc}</Label>
            </div>
          ))}
        </div>
      </div>

      {/* Experience */}
      <div className="space-y-4">
        <h4 className="text-xs font-black uppercase tracking-widest text-muted-foreground">Experience</h4>
        <div className="grid gap-3">
          {["Fresher", "0-1yr", "1-3yr"].map((exp) => (
            <div key={exp} className="flex items-center space-x-3">
              <Checkbox id={exp} className="rounded-md border-2 border-border/60 data-[state=checked]:bg-primary data-[state=checked]:border-primary" />
              <Label htmlFor={exp} className="text-sm font-semibold cursor-pointer">{exp}</Label>
            </div>
          ))}
        </div>
      </div>

      {/* Package */}
      <div className="space-y-4">
        <h4 className="text-xs font-black uppercase tracking-widest text-muted-foreground">Package</h4>
        <div className="grid gap-3">
          {["₹3-5 LPA", "₹5-8 LPA", "₹8+ LPA"].map((pkg) => (
            <div key={pkg} className="flex items-center space-x-3">
              <Checkbox id={pkg} className="rounded-md border-2 border-border/60 data-[state=checked]:bg-primary data-[state=checked]:border-primary" />
              <Label htmlFor={pkg} className="text-sm font-semibold cursor-pointer">{pkg}</Label>
            </div>
          ))}
        </div>
      </div>

      {/* Skills */}
      <div className="space-y-4">
        <h4 className="text-xs font-black uppercase tracking-widest text-muted-foreground">Skills</h4>
        <div className="flex flex-wrap gap-2">
          {["React", "Python", "Java", "Next.js", "Node.js"].map((skill) => (
            <Badge key={skill} variant="secondary" className="cursor-pointer font-bold bg-muted/50 hover:bg-primary/10 hover:text-primary border-border/40 px-3 py-1 rounded-lg transition-colors">
              {skill}
            </Badge>
          ))}
        </div>
      </div>

      <Button className="w-full font-bold rounded-xl h-11 shadow-sm">
        Apply Filters
      </Button>
    </div>
  )
}
