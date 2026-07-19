"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { 
  Megaphone, 
  Loader2, 
  CheckCircle2, 
  AlertCircle,
  Building2,
  User,
  Hash,
  Briefcase,
  Banknote
} from "lucide-react"

interface PlacementBroadcastConsoleProps {
  onBroadcastSuccess?: () => void
}

export function PlacementBroadcastConsole({ onBroadcastSuccess }: PlacementBroadcastConsoleProps) {
  const [studentName, setStudentName] = useState("")
  const [rollNumber, setRollNumber] = useState("")
  const [department, setDepartment] = useState("Computer Science")
  const [company, setCompany] = useState("")
  const [packageLpa, setPackageLpa] = useState("")
  const [status, setStatus] = useState("Placed")
  
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!studentName.trim() || !company.trim() || !packageLpa.trim()) {
      setMessage({ type: "error", text: "Please fill out all required fields." })
      return
    }

    const packageVal = parseFloat(packageLpa)
    if (isNaN(packageVal) || packageVal <= 0) {
      setMessage({ type: "error", text: "Please enter a valid package amount (LPA)." })
      return
    }

    setLoading(true)
    setMessage(null)

    try {
      const res = await fetch("/api/admin/placements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentName: studentName.trim(),
          rollNumber: rollNumber.trim() || undefined,
          department,
          company: company.trim(),
          packageLpa: packageVal,
          status,
        }),
      })

      if (res.ok) {
        setMessage({ type: "success", text: `Successfully broadcasted placement for ${studentName}!` })
        setStudentName("")
        setRollNumber("")
        setCompany("")
        setPackageLpa("")
        if (onBroadcastSuccess) {
          onBroadcastSuccess()
        }
      } else {
        const err = await res.json()
        setMessage({ type: "error", text: err.error || "Failed to broadcast placement." })
      }
    } catch (err) {
      console.error(err)
      setMessage({ type: "error", text: "Network error. Please try again." })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-4 rounded-3xl border-2 border-border/40 bg-card/50 p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-2">
        <div className="p-1.5 bg-primary/10 rounded-lg">
          <Megaphone className="size-4 text-primary" />
        </div>
        <h3 className="text-lg font-black tracking-tight">Placement Broadcast Control</h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Student Name */}
          <div className="space-y-1.5">
            <Label htmlFor="studentName" className="text-xs font-bold text-muted-foreground uppercase">Student Name *</Label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground opacity-60" />
              <Input
                id="studentName"
                placeholder="Rahul Sharma"
                className="pl-10 font-semibold"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Roll Number */}
          <div className="space-y-1.5">
            <Label htmlFor="rollNumber" className="text-xs font-bold text-muted-foreground uppercase">Roll Number</Label>
            <div className="relative">
              <Hash className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground opacity-60" />
              <Input
                id="rollNumber"
                placeholder="2021CSE102"
                className="pl-10 font-semibold"
                value={rollNumber}
                onChange={(e) => setRollNumber(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Department */}
          <div className="space-y-1.5">
            <Label htmlFor="department" className="text-xs font-bold text-muted-foreground uppercase">Department</Label>
            <select
              id="department"
              className="w-full h-10 px-3.5 rounded-xl border-2 border-border/40 bg-card text-sm font-semibold focus:outline-none focus:border-primary/40 focus:ring-4 focus:ring-primary/10 transition-all"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
            >
              <option value="Computer Science">Computer Science</option>
              <option value="Information Tech">Information Tech</option>
              <option value="Mechanical">Mechanical</option>
              <option value="Civil Eng.">Civil Eng.</option>
              <option value="Electronics">Electronics</option>
              <option value="Electrical">Electrical</option>
            </select>
          </div>

          {/* Company */}
          <div className="space-y-1.5">
            <Label htmlFor="company" className="text-xs font-bold text-muted-foreground uppercase">Company *</Label>
            <div className="relative">
              <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground opacity-60" />
              <Input
                id="company"
                placeholder="Microsoft"
                className="pl-10 font-semibold"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                required
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Package */}
          <div className="space-y-1.5">
            <Label htmlFor="packageLpa" className="text-xs font-bold text-muted-foreground uppercase">Package (LPA) *</Label>
            <div className="relative">
              <Banknote className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground opacity-60" />
              <Input
                id="packageLpa"
                type="number"
                step="0.01"
                placeholder="12.5"
                className="pl-10 font-semibold"
                value={packageLpa}
                onChange={(e) => setPackageLpa(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Status Selection */}
          <div className="space-y-1.5">
            <Label className="text-xs font-bold text-muted-foreground uppercase">Placement Status</Label>
            <div className="flex gap-4 pt-1.5">
              <label className="flex items-center gap-2 cursor-pointer font-bold text-sm">
                <input
                  type="radio"
                  name="status"
                  value="Placed"
                  checked={status === "Placed"}
                  onChange={() => setStatus("Placed")}
                  className="accent-primary size-4"
                />
                Full-time Job
              </label>
              <label className="flex items-center gap-2 cursor-pointer font-bold text-sm">
                <input
                  type="radio"
                  name="status"
                  value="Internship"
                  checked={status === "Internship"}
                  onChange={() => setStatus("Internship")}
                  className="accent-primary size-4"
                />
                Internship Offer
              </label>
            </div>
          </div>
        </div>

        {/* Message Indicator */}
        {message && (
          <div className={`p-4 rounded-xl flex items-start gap-3 border text-sm font-semibold transition-all ${
            message.type === "success" 
              ? "bg-green-500/10 text-green-700 border-green-500/20" 
              : "bg-red-500/10 text-red-700 border-red-500/20"
          }`}>
            {message.type === "success" ? (
              <CheckCircle2 className="size-4 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="size-4 shrink-0 mt-0.5" />
            )}
            <p className="leading-tight">{message.text}</p>
          </div>
        )}

        <Button
          type="submit"
          className="w-full font-black rounded-xl h-11 shadow-md shadow-primary/10 active:scale-98 transition-transform"
          disabled={loading}
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 size-4 animate-spin" />
              Broadcasting Placement...
            </>
          ) : (
            "Broadcast Live Placement"
          )}
        </Button>
      </form>
    </div>
  )
}
