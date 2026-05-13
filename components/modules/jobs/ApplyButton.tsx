"use client"

import { Button } from "@/components/ui/button"
import { useState } from "react"
import { Check } from "lucide-react"

interface ApplyButtonProps {
  initialStatus?: "apply" | "applied"
}

export function ApplyButton({ initialStatus = "apply" }: ApplyButtonProps) {
  const [status, setStatus] = useState<"apply" | "applied">(initialStatus)

  if (status === "applied") {
    return (
      <Button disabled className="bg-green-50/50 text-green-600 dark:bg-green-950/20 dark:text-green-400 border-2 border-green-200/50 dark:border-green-900/30 font-bold rounded-xl h-10 px-6 cursor-default opacity-100 flex items-center">
        <Check className="size-4 mr-2" />
        Applied
      </Button>
    )
  }

  return (
    <Button 
      onClick={() => setStatus("applied")}
      className="font-bold rounded-xl h-10 px-6 shadow-sm hover:scale-105 transition-all"
    >
      Apply Now
    </Button>
  )
}
