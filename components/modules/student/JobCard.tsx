import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Briefcase } from "lucide-react"

interface JobCardProps {
  title: string
  company: string
  location: string
  match: number
  logo?: string
}

export function JobCard({
  title,
  company,
  location,
  match,
  logo,
}: JobCardProps) {
  return (
    <Card className="group border border-transparent p-0 shadow-none transition-all hover:border-primary/30">
      <CardContent className="flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <div className="flex size-12 items-center justify-center overflow-hidden rounded-xl border bg-muted">
            {logo ? (
              <img
                src={logo}
                alt={company}
                className="size-full object-cover"
              />
            ) : (
              <div className="bg-primary/5 text-primary">
                <Briefcase className="size-6" />
              </div>
            )}
          </div>
          <div className="space-y-1">
            <h4 className="leading-none font-bold text-foreground transition-colors group-hover:text-primary">
              {title}
            </h4>
            <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-muted-foreground">
              <span>{company}</span>
              <span className="flex items-center gap-1">
                <MapPin className="size-3" />
                {location}
              </span>
            </div>
          </div>
        </div>

        <div className="flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-end">
          <Badge
            variant="secondary"
            className="font-bold text-primary"
          >
            {match}% Match
          </Badge>
          <Button
            size="sm"
            className="h-9 font-bold"
          >
            Apply Now
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
