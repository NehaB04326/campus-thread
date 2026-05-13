"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog"
import { Link2, CheckCircle2, RefreshCw, Unlink, Globe } from "lucide-react"
import { Label } from "@/components/ui/label"

export function LinkedInImport() {
  const [isConnected, setIsConnected] = useState(false)
  const [isImporting, setIsImporting] = useState(false)
  const [url, setUrl] = useState("")

  const handleConnect = () => {
    setIsImporting(true)
    setTimeout(() => {
      setIsImporting(false)
      setIsConnected(true)
    }, 2000)
  }

  if (isConnected) {
    return (
      <Card className="border-green-500/20 bg-green-500/5 overflow-hidden shadow-none p-0">
        <CardContent className="p-5 space-y-4">
          <div className="flex items-center justify-between">
            <Badge className="bg-green-500 hover:bg-green-600 border-none px-3 py-1 font-bold">
              <CheckCircle2 className="size-3 mr-1.5" />
              LinkedIn Connected
            </Badge>
            <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">Synced 2h ago</span>
          </div>

          <div className="flex items-center justify-between py-1">
            <span className="text-sm font-bold text-foreground">Auto-sync enabled</span>
            <Switch defaultChecked />
          </div>

          <div className="flex gap-2">
            <Button variant="ghost" size="sm" className="flex-1 text-primary font-bold hover:bg-primary/5">
              <RefreshCw className="size-3.5 mr-2" />
              Sync Now
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsConnected(false)}
              className="text-destructive hover:bg-destructive/5 hover:text-destructive"
            >
              <Unlink className="size-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-[#0A66C2]/40 bg-[#0A66C2]/5 overflow-hidden border-2 border-dashed shadow-none">
      <CardContent className="p-6 space-y-4 text-center">
        <div className="w-12 h-12 bg-[#0A66C2] text-white rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-[#0A66C2]/20">
          <Link2 className="size-6" />
        </div>
        <div className="space-y-1">
          <h4 className="font-black text-lg text-[#0A66C2]">Import from LinkedIn</h4>
          <p className="text-xs text-muted-foreground font-medium leading-relaxed">
            Auto-sync your professional experience, education, and skills directly to your institution profile.
          </p>
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" className="w-full border-[#0A66C2] text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white font-black transition-all">
              Connect LinkedIn
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px] rounded-[2.5rem] p-8 border-none shadow-2xl">
            <DialogHeader className="space-y-3">
              <DialogTitle className="text-2xl font-black italic">Connect <span className="text-[#0A66C2] not-italic">LinkedIn.</span></DialogTitle>
              <DialogDescription className="font-medium">
                Sync your professional legacy to your CampusThread profile.
              </DialogDescription>
            </DialogHeader>
            <div className="py-2 space-y-6">
              <div className="space-y-3">
                <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">LinkedIn Profile URL</Label>
                <div className="relative">
                  <Globe className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#0A66C2]" />
                  <Input
                    placeholder="https://linkedin.com/in/username"
                    className="h-11 pl-10"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Data to Sync</Label>
                <div className="grid grid-cols-2 gap-4">
                  {["Work Experience", "Education", "Skills", "Certifications"].map((item) => (
                    <div key={item} className="flex items-center gap-3 p-3 rounded-2xl bg-muted/30 border border-transparent hover:border-[#0A66C2]/20 transition-all cursor-pointer">
                      <Checkbox id={item} defaultChecked className="rounded-md border-2" />
                      <Label htmlFor={item} className="text-sm font-bold leading-none cursor-pointer">{item}</Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button
                onClick={handleConnect}
                disabled={isImporting || !url}
                className="w-full h-11 bg-[#0A66C2] hover:bg-[#084d91] text-white font-black"
              >
                {isImporting ? (
                  <RefreshCw className="size-5 mr-2 animate-spin" />
                ) : (
                  <Link2 className="size-5 mr-2" />
                )}
                {isImporting ? "Importing Data..." : "Import Profile"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  )
}
