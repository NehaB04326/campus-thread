import { Loader2 } from "lucide-react"


export default function Loading() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="flex flex-col items-center gap-6 animate-in fade-in duration-500">
        <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full" />
            <Loader2 className="size-12 text-primary animate-spin relative z-10" />
        </div>
        <div className="space-y-1 text-center">
            <h2 className="text-xl font-black tracking-tight text-foreground">
                Campus<span className="text-primary">Thread</span>
            </h2>
            <div className="h-1 w-32 bg-muted rounded-full overflow-hidden mx-auto">
                <div className="h-full bg-primary/60 w-1/3 rounded-full animate-progress" />
            </div>
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-black mt-2">Connecting Network...</p>
        </div>
      </div>
    </div>
  )
}
