"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileText, Upload, CheckCircle2, Trash2, Download, Eye, FileUp, AlertCircle } from "lucide-react"
import { useUser } from "@/hooks/use-user"
import { ResumePreviewModal } from "./ResumePreviewModal"

interface ResumeUploadProps {
  resume: any
  isEditMode: boolean
  onUploadSuccess?: () => void
}

export function ResumeUpload({ resume: initialResume, isEditMode, onUploadSuccess }: ResumeUploadProps) {
  const { user } = useUser()
  const [resume, setResume] = useState(initialResume)
  const [isUploading, setIsUploading] = useState(false)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)

  // Sync state with incoming props
  useEffect(() => {
    setResume(initialResume)
  }, [initialResume])

  const triggerFileInput = () => {
    document.getElementById("resume-file-input")?.click()
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsUploading(true)
    try {
      const formData = new FormData()
      formData.append("file", file)

      const res = await fetch("/api/profile/resume", {
        method: "POST",
        body: formData,
      })
      if (res.ok) {
        setResume({
          name: file.name,
          date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
          isVerified: false
        })
        if (onUploadSuccess) {
          onUploadSuccess()
        }
      }
    } catch (err) {
      console.error("Failed uploading resume:", err)
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      <div className="space-y-1">
        <h3 className="text-xl font-black italic">Professional <span className="text-primary not-italic">Resume.</span></h3>
        <p className="text-sm text-muted-foreground font-medium">Upload your latest resume to be visible to recruiters and alumni referrals.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="shadow-none lg:col-span-2 border-2 border-dashed border-border/60 bg-white/50 dark:bg-white/5 rounded-3xl overflow-hidden group hover:border-primary/40 transition-all">
          <CardContent className="p-8">
            <div className="flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-20 h-20 bg-primary/5 text-primary rounded-full flex items-center justify-center border-4 border-background group-hover:scale-125 transition-transform duration-500">
                <FileUp className="size-8" />
              </div>
              <div className="space-y-2">
                <h4 className="text-lg font-black leading-none">Drop your resume here</h4>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest pt-1">PDF, DOCX up to 10MB</p>
              </div>
              <input 
                type="file" 
                id="resume-file-input" 
                style={{ display: "none" }} 
                accept=".pdf,.docx" 
                onChange={handleFileChange} 
              />
              <Button onClick={triggerFileInput} disabled={isUploading} className="h-12 px-8 font-bold">
                {isUploading ? "Uploading..." : "Choose File"}
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4 flex flex-col justify-center">
          {resume ? (
            <div className="p-6 rounded-3xl border-2 border-primary/10 bg-primary/5 space-y-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-3">
                <FileText className="size-12 text-primary opacity-10 -rotate-12" />
              </div>

              <div className="space-y-1">
                <p className="text-xs text-muted-foreground font-black uppercase tracking-widest">Active File</p>
                <h4 className="font-black text-lg truncate pr-8">{resume.name}</h4>
                <p className="text-[10px] text-muted-foreground font-medium italic">Uploaded on {resume.date}</p>
              </div>

              <div className="flex items-center gap-2">
                {resume.isVerified ? (
                  <Badge className="px-3 h-6 font-bold text-[10px] uppercase tracking-wider">
                    <CheckCircle2 className="size-2.5 mr-1" />
                    Verified by TnP
                  </Badge>
                ) : (
                  <Badge variant="secondary" className="px-3 h-6 font-bold text-[10px] uppercase tracking-wider">
                    <AlertCircle className="size-2.5 mr-1" />
                    Pending Verification
                  </Badge>
                )}
              </div>

              <div className="flex gap-2 pt-2">
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="h-10 w-10 text-muted-foreground hover:text-primary transition-colors"
                  onClick={() => window.open(`/resumes/${resume.name}`, "_blank")}
                >
                  <Eye className="size-4" />
                </Button>
                <Button variant="outline" size="icon" className="h-10 w-10" asChild>
                  <a href={`/resumes/${resume.name}`} download={resume.name} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center">
                    <Download className="size-4" />
                  </a>
                </Button>
                <Button variant="destructive" size="icon" className="h-10 w-10">
                  <Trash2 className="size-4" />
                </Button>
              </div>
            </div>
          ) : (
            <Card className="shadow-none p-8 text-center space-y-2 border-2 border-dashed bg-muted/20 opacity-60">
              <p className="text-sm font-bold text-muted-foreground italic">No resume uploaded yet.</p>
            </Card>
          )}
        </div>
      </div>

      <ResumePreviewModal 
        student={user} 
        isOpen={isPreviewOpen} 
        onClose={() => setIsPreviewOpen(false)} 
      />
    </div>
  )
}

