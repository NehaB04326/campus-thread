"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Link2 } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

interface ProjectCardProps {
  id?: string
  title: string
  description: string
  stack: string[]
  github?: string
  live?: string
}

export function ProjectCard({ id, title, description, stack, github, live }: ProjectCardProps) {
  return (
    <Card className="shadow-none bg-white/50 dark:bg-white/5 p-6 border border-transparent hover:border-primary/40 transition-all duration-300">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <h4 className="font-black text-lg group-hover:text-primary transition-colors">{title}</h4>
          <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
            {description}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {stack.map((item) => (
          <Badge key={item} variant="secondary" className="px-2 text-[10px] font-bold uppercase tracking-wider bg-primary/5 text-primary/70 border-primary/10">
            {item}
          </Badge>
        ))}
      </div>

      <div className="flex items-center gap-3">
        {github && (
          <Button variant="ghost" size="icon" asChild>
            <Link href={github}>
              <Link2 className="size-5" />
            </Link>
          </Button>
        )}
        {live && (
          <Button variant="ghost" size="icon" asChild>
            <Link href={live}>
              <ExternalLink className="size-5" />
            </Link>
          </Button>
        )}
      </div>
    </Card>
  )
}
