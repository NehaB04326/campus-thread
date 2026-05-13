import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { MoreHorizontal, Eye, FileText, Ban, Calendar } from "lucide-react"
import { Application, ApplicationStatus } from "@/lib/constants/applications"
import { Card } from "@/components/ui/card"

interface ApplicationTableProps {
  applications: Application[]
  onViewDetails: (app: Application) => void
}

const getStatusColor = (status: ApplicationStatus) => {
  switch (status) {
    case "Applied": return "bg-gray-100 text-gray-600 border-none"
    case "Under Review": return "bg-yellow-100 text-yellow-700 border-none"
    case "Shortlisted": return "bg-blue-100 text-blue-700 border-none"
    case "Interview Scheduled": return "bg-purple-100 text-purple-700 border-none"
    case "Offered": return "bg-green-100 text-green-700 border-none"
    case "Rejected": return "bg-red-100 text-red-700 border-none"
    default: return ""
  }
}

export function ApplicationTable({ applications, onViewDetails }: ApplicationTableProps) {
  return (
    <Card className="shadow-none p-0">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="font-bold">Company</TableHead>
            <TableHead className="font-bold">Role</TableHead>
            <TableHead className="font-bold">Type</TableHead>
            <TableHead className="font-bold">Applied On</TableHead>
            <TableHead className="font-bold">Source</TableHead>
            <TableHead className="font-bold">Status</TableHead>
            <TableHead className="text-right font-bold">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {applications.map((app) => (
            <TableRow 
                key={app.id} 
                className={`${app.status === 'Rejected' ? 'opacity-60' : ''} transition-all`}
            >
              <TableCell>
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-black border shadow-sm
                    ${app.company === 'Google' ? 'bg-blue-50 text-blue-600' : 
                      app.company === 'Microsoft' ? 'bg-red-50 text-red-600' : 
                      app.company === 'Stripe' ? 'bg-purple-50 text-purple-600' : 'bg-muted'}
                  `}>
                    {app.companyInitials}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-sm leading-none">{app.company}</span>
                    <span className="text-[10px] text-muted-foreground">{app.location}</span>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <div className="flex flex-col">
                  <span className={`font-bold text-sm leading-none ${app.status === 'Rejected' ? 'line-through' : ''}`}>
                    {app.role}
                  </span>
                  <span className="text-[10px] text-muted-foreground pt-1">{app.salary}</span>
                </div>
              </TableCell>
              <TableCell>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Badge variant={app.type === 'Referral' ? 'secondary' : 'outline'} className="text-[10px] font-bold uppercase tracking-wider">
                        {app.type}
                      </Badge>
                    </TooltipTrigger>
                    {app.referrerName && (
                      <TooltipContent>
                        <p className="text-xs font-medium">Referred by {app.referrerName}</p>
                      </TooltipContent>
                    )}
                  </Tooltip>
                </TooltipProvider>
              </TableCell>
              <TableCell className="text-xs font-medium text-muted-foreground whitespace-nowrap">
                {app.appliedOn}
              </TableCell>
              <TableCell>
                <Badge variant="secondary" className="bg-muted text-muted-foreground border-none font-bold text-[10px] uppercase tracking-wider">
                  {app.source}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge className={`${getStatusColor(app.status)} font-bold text-[10px] uppercase tracking-wider px-2 py-0.5`}>
                  {app.status}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-muted">
                      <MoreHorizontal className="size-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48 font-medium">
                    <DropdownMenuItem className="gap-2 cursor-pointer">
                      <Eye className="size-3.5" />
                      View Job Details
                    </DropdownMenuItem>
                    <DropdownMenuItem className="gap-2 cursor-pointer" onClick={() => onViewDetails(app)}>
                      <FileText className="size-3.5" />
                      View Application
                    </DropdownMenuItem>
                    {app.status === "Interview Scheduled" && (
                       <DropdownMenuItem className="gap-2 cursor-pointer text-purple-600 font-bold">
                         <Calendar className="size-3.5" />
                         View Interview Details
                       </DropdownMenuItem>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="gap-2 cursor-pointer text-destructive focus:bg-destructive/5 focus:text-destructive">
                      <Ban className="size-3.5" />
                      Withdraw Application
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  )
}
