"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import { MapPin, Globe, Camera, Edit3, Link } from "lucide-react"
import { LinkedInImport } from "./LinkedInImport"

interface ProfileHeaderProps {
  data: any
  role: string
  isEditMode: boolean
  onNameChange?: (val: string) => void
  onLocationChange?: (val: string) => void
  onDesignationChange?: (val: string) => void
  onCompanyChange?: (val: string) => void
}

export function ProfileHeader({ 
  data, 
  role, 
  isEditMode,
  onNameChange,
  onLocationChange,
  onDesignationChange,
  onCompanyChange
}: ProfileHeaderProps) {
  const getRoleColor = (role: string) => {
    switch (role.toLowerCase()) {
      case "student": return "bg-blue-500 hover:bg-blue-600"
      case "alumni": return "bg-primary hover:bg-primary/90"
      case "tnp": return "bg-amber-600 hover:bg-amber-700"
      default: return "bg-slate-500"
    }
  }

  return (
    <aside className="space-y-6 lg:sticky lg:top-24">
      {/* Identity Card */}
      <Card className="shadow-none p-0">
        <CardContent className="p-8 space-y-8">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="relative group cursor-pointer">
              <Avatar className="w-32 h-32 rounded-full transition-all duration-500">
                <AvatarImage src={data.avatar} />
                <AvatarFallback className="text-2xl font-black bg-primary/10 text-primary">
                  {data.name?.charAt(0) || "U"}
                </AvatarFallback>
              </Avatar>
              <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                <Camera className="text-white size-8 scale-75 group-hover:scale-100 transition-transform" />
              </div>
            </div>
            <div className="space-y-2 w-full">
              <div className="flex flex-col items-center justify-center gap-2">
                {isEditMode ? (
                  <Input
                    value={data.name}
                    onChange={(e) => onNameChange && onNameChange(e.target.value)}
                    className="text-center font-bold text-lg h-9 max-w-[220px]"
                    placeholder="Full Name"
                  />
                ) : (
                  <h2 className="text-2xl font-black italic tracking-tight">{data.name}</h2>
                )}
                <Badge className={`${getRoleColor(role)} border-none font-black uppercase text-[10px] tracking-widest px-2.5 shadow-lg mt-1`}>
                  {data.role}
                </Badge>
              </div>

              {isEditMode && role !== "student" ? (
                <div className="space-y-1.5 pt-1 w-full max-w-[200px] mx-auto">
                  <Input
                    value={data.designation || ""}
                    onChange={(e) => onDesignationChange && onDesignationChange(e.target.value)}
                    className="text-center text-xs h-7"
                    placeholder="Role/Designation"
                  />
                  <Input
                    value={data.company || ""}
                    onChange={(e) => onCompanyChange && onCompanyChange(e.target.value)}
                    className="text-center text-xs h-7"
                    placeholder="Company/Org Name"
                  />
                </div>
              ) : (
                <p className="text-sm font-bold text-muted-foreground leading-none pt-1">
                  {role === "student" ? `${data.department} • ${data.branch || "N/A"}` :
                    role === "alumni" ? `${data.designation || "Graduate"} @ ${data.company || "N/A"}` :
                      `${data.position || data.role} @ ${data.organization || data.department || "N/A"}`}
                </p>
              )}

              {isEditMode ? (
                <div className="pt-1.5 w-full max-w-[200px] mx-auto">
                  <Input
                    value={data.location}
                    onChange={(e) => onLocationChange && onLocationChange(e.target.value)}
                    className="text-center text-xs h-7"
                    placeholder="City, Country"
                  />
                </div>
              ) : (
                <div className="flex items-center justify-center gap-1.5 text-xs font-medium text-muted-foreground pt-1.5">
                  <MapPin className="size-3 text-primary" />
                  {data.location || "Location not set"}
                </div>
              )}
            </div>
          </div>

          <Separator />

          {/* Progress Section */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-black uppercase tracking-widest">
              <span className="text-muted-foreground">Profile Completion</span>
              <span className="text-primary">{data.completion}%</span>
            </div>
            <div className="relative pt-1">
              <Progress value={data.completion} className="h-3 rounded-full bg-muted shadow-inner" />
            </div>
            <p className="text-[10px] text-muted-foreground font-medium text-center italic">Complete your profile to get 2x more referrals</p>
          </div>

          <Separator />

          {/* LinkedIn Section */}
          <LinkedInImport />

          <Separator />

          {/* Social Links */}
          <div className="flex items-center justify-center gap-4">
            {[
              { icon: Link, color: "hover:text-[#0A66C2]" },
              { icon: Link, color: "hover:text-black dark:hover:text-white" },
              { icon: Globe, color: "hover:text-primary" }
            ].map((social, i) => (
              <div key={i} className="group relative">
                <div className="p-3 bg-muted/40 rounded-2xl hover:bg-white dark:hover:bg-white/5 transition-all cursor-pointer border hover:border-border group-hover:-translate-y-1">
                  <social.icon className={`size-5 transition-colors ${social.color}`} />
                </div>
                {isEditMode && (
                  <div className="absolute -top-1 -right-1 bg-primary text-white p-1 rounded-lg shadow-xl scale-75">
                    <Edit3 className="size-3" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Institutional Metadata Card (Extra polish) */}
      {/* <Card className="border-none shadow-xl shadow-primary/5 rounded-3xl bg-gradient-to-br from-primary/5 to-transparent">
        <CardContent className="p-6 space-y-1">
          <h5 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Identity ID</h5>
          <p className="font-mono text-xs font-bold truncate">CT-USER-PR-4491-031</p>
        </CardContent>
      </Card> */}
    </aside>
  )
}
