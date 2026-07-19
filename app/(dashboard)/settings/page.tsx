"use client"

import { useState, useEffect } from "react"
import { useUser } from "@/hooks/use-user"
import { PageHeader } from "@/components/shared/PageHeader"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  User, 
  Mail, 
  Phone, 
  ShieldCheck, 
  UserCheck, 
  Sliders,
  CheckCircle2,
  Loader2,
  Lock
} from "lucide-react"

export default function SettingsPage() {
  const { user } = useUser()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  // Account details
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  
  // Profile details
  const [department, setDepartment] = useState("")
  const [batch, setBatch] = useState("")
  const [location, setLocation] = useState("")
  const [company, setCompany] = useState("")
  const [designation, setDesignation] = useState("")
  const [about, setAbout] = useState("")

  // Preferences
  const [emailNotifications, setEmailNotifications] = useState(true)
  const [profileVisible, setProfileVisible] = useState(true)

  useEffect(() => {
    if (user) {
      setName(user.name || "")
      setPhone(user.phone || "")
      
      const profile = (user as any).alumniProfile || (user as any).studentProfile || {}
      setDepartment(profile.department || "")
      setBatch(profile.batch || "")
      setLocation(profile.location || "")
      setCompany(profile.company || "")
      setDesignation(profile.designation || "")
      setAbout(profile.about || "")
    }
  }, [user])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(false)

    try {
      const res = await fetch("/api/profile/setup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          department,
          batch,
          company,
          designation,
          location,
          about,
        }),
      })

      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.error || "Failed to update settings")
      }

      setSuccess(true)
      // Wait for cache update
      window.location.reload()
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (!user) return null

  return (
    <div className="space-y-8 animate-in fade-in duration-1000 max-w-5xl mx-auto pb-12">
      <PageHeader 
        title="Settings" 
        description="Manage your account profile, credentials, and notification preferences." 
      />

      <Tabs defaultValue="account" className="w-full">
        <TabsList className="bg-muted/50 p-1 h-12 rounded-2xl border-2 border-border/40 gap-1 mb-8">
          <TabsTrigger value="account" className="rounded-xl px-6 font-bold h-full data-[state=active]:bg-background">
            <User className="size-4 mr-2" /> Account Settings
          </TabsTrigger>
          <TabsTrigger value="profile" className="rounded-xl px-6 font-bold h-full data-[state=active]:bg-background">
            <Sliders className="size-4 mr-2" /> Profile Configuration
          </TabsTrigger>
          <TabsTrigger value="preferences" className="rounded-xl px-6 font-bold h-full data-[state=active]:bg-background">
            <ShieldCheck className="size-4 mr-2" /> Safety & Alerts
          </TabsTrigger>
        </TabsList>

        <form onSubmit={handleSave}>
          {error && (
            <div className="p-4 rounded-xl bg-destructive/10 text-destructive text-sm font-bold border border-destructive/20 mb-6">
              {error}
            </div>
          )}
          {success && (
            <div className="p-4 rounded-xl bg-green-500/10 text-green-600 text-sm font-bold border border-green-500/20 mb-6 flex items-center gap-2">
              <CheckCircle2 className="size-5" />
              Settings updated successfully! Reloading...
            </div>
          )}

          {/* 1. Account Settings */}
          <TabsContent value="account" className="space-y-6">
            <Card className="shadow-none border-2 border-border/40 bg-card/30">
              <CardHeader className="border-b pb-4">
                <h3 className="text-lg font-black italic">Personal Info</h3>
                <p className="text-xs text-muted-foreground font-semibold">Update your basic credentials linked to your identity.</p>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Full Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                      <Input id="name" value={name} onChange={(e) => setName(e.target.value)} className="pl-10 h-10 font-semibold" required />
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email (Cannot Change)</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                      <Input id="email" value={user.email} className="pl-10 h-10 font-semibold opacity-60 bg-muted" disabled />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="phone">Phone Contact</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                      <Input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} className="pl-10 h-10 font-semibold" />
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="role">Account Role</Label>
                    <div className="relative">
                      <UserCheck className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                      <Input id="role" value={user.role.toUpperCase()} className="pl-10 h-10 font-black tracking-widest text-primary opacity-60 bg-muted capitalize" disabled />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-none border-2 border-border/40 bg-card/30">
              <CardHeader className="border-b pb-4">
                <h3 className="text-lg font-black italic">Security Credentials</h3>
                <p className="text-xs text-muted-foreground font-semibold">Change your password protection keys.</p>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="newpass">New Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                      <Input id="newpass" type="password" placeholder="••••••••" className="pl-10 h-10" />
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="confpass">Confirm New Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                      <Input id="confpass" type="password" placeholder="••••••••" className="pl-10 h-10" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 2. Profile Details */}
          <TabsContent value="profile" className="space-y-6">
            <Card className="shadow-none border-2 border-border/40 bg-card/30">
              <CardHeader className="border-b pb-4">
                <h3 className="text-lg font-black italic">Institutional Details</h3>
                <p className="text-xs text-muted-foreground font-semibold">Modify branch and graduation parameters.</p>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="dept">Branch / Department</Label>
                    <Input id="dept" value={department} onChange={(e) => setDepartment(e.target.value)} className="h-10 font-semibold" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="batch">Batch / Passing Year</Label>
                    <Input id="batch" value={batch} onChange={(e) => setBatch(e.target.value)} className="h-10 font-semibold" />
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="location">Location / City</Label>
                  <Input id="location" value={location} onChange={(e) => setLocation(e.target.value)} className="h-10 font-semibold" />
                </div>
              </CardContent>
            </Card>

            {user.role === "alumni" && (
              <Card className="shadow-none border-2 border-border/40 bg-card/30">
                <CardHeader className="border-b pb-4">
                  <h3 className="text-lg font-black italic">Current Professional Coordinates</h3>
                  <p className="text-xs text-muted-foreground font-semibold">Adjust company and rank descriptors.</p>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="company">Company</Label>
                      <Input id="company" value={company} onChange={(e) => setCompany(e.target.value)} className="h-10 font-semibold" />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="designation">Designation</Label>
                      <Input id="designation" value={designation} onChange={(e) => setDesignation(e.target.value)} className="h-10 font-semibold" />
                    </div>
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="bio">Professional Bio</Label>
                    <Textarea id="bio" value={about} onChange={(e) => setAbout(e.target.value)} className="min-h-[100px] rounded-2xl font-semibold" />
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* 3. Preferences */}
          <TabsContent value="preferences" className="space-y-6">
            <Card className="shadow-none border-2 border-border/40 bg-card/30">
              <CardHeader className="border-b pb-4">
                <h3 className="text-lg font-black italic">Privacy & Alerts</h3>
                <p className="text-xs text-muted-foreground font-semibold">Configure how the community reaches you.</p>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="font-bold text-sm text-foreground">Email Notifications</Label>
                    <p className="text-xs text-muted-foreground">Receive weekly roundups of mentorship requests and referrals.</p>
                  </div>
                  <Switch checked={emailNotifications} onCheckedChange={setEmailNotifications} />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="font-bold text-sm text-foreground">Directory Visibility</Label>
                    <p className="text-xs text-muted-foreground">Display your profile card in the public Network Directory.</p>
                  </div>
                  <Switch checked={profileVisible} onCheckedChange={setProfileVisible} />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <Button type="submit" className="w-full h-12 font-black uppercase tracking-wider shadow-md shadow-primary/20 mt-6" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving Configuration...
              </>
            ) : (
              "Save Changes"
            )}
          </Button>
        </form>
      </Tabs>
    </div>
  )
}
