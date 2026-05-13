import { FilterChips } from "@/components/modules/network/FilterChips"
import { AlumniGrid } from "@/components/modules/network/AlumniGrid"
import { Search, Sparkles, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { PageHeader } from "@/components/shared/PageHeader"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"

export default function AlumniNetworkPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000 max-w-7xl mx-auto">
      <PageHeader
        title="Alumni Network"
        description="Connect with 5,000+ alumni across 15 departments"
      />

      <div className="flex flex-col gap-6">
        {/* Global Search Bar */}
            <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Search className="size-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                </div>
                <Input
                    type="text"
                    className="w-full h-12 pl-12 pr-4 rounded-full font-medium transition-all"
                    placeholder="Search by name, company, skill, or batch year..."
                />
                <Button className="absolute right-2 top-1 h-10 px-6 font-bold">
                    Search
                </Button>
            </div>

            {/* Filter Chips */}
            <FilterChips />
        </div>

        {/* MAIN LAYOUT (Directory + Sidebar) */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            
            {/* DIRECTORY GRID (75%) */}
            <div className="lg:col-span-3">
                <AlumniGrid />
            </div>

            {/* RIGHT SIDEBAR (25%) */}
            <div className="lg:col-span-1 space-y-6">
                
                {/* Connections Summary */}
                <Card className="p-6 shadow-none">
                    <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-blue-500/10 rounded-lg">
                            <Users className="size-4 text-blue-500" />
                        </div>
                        <h3 className="text-lg font-black tracking-tight">Your Network</h3>
                    </div>
                    <div className="flex items-end gap-2">
                        <span className="text-4xl font-black tracking-tighter text-foreground">12</span>
                        <span className="text-sm font-bold text-muted-foreground mb-1">connections</span>
                    </div>
                    <Button variant="outline" className="w-full font-bold">
                        View Network
                    </Button>
                </Card>

                {/* Suggested For You */}
                <Card className="p-6 shadow-none">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="p-1.5 bg-yellow-500/10 rounded-lg">
                            <Sparkles className="size-4 text-yellow-600 dark:text-yellow-500" />
                        </div>
                        <h3 className="text-lg font-black tracking-tight">Suggested For You</h3>
                    </div>
                    
                    <div className="space-y-4">
                        {[
                            { name: "Rahul Sharma", company: "Microsoft", role: "SDE" },
                            { name: "Nina Gupta", company: "Adobe", role: "Designer" },
                            { name: "Arjun Das", company: "Zomato", role: "Backend DB" }
                        ].map((person, i) => (
                            <div key={i} className="flex items-center gap-3 group cursor-pointer p-2 -mx-2 rounded-xl hover:bg-muted/50 transition-colors">
                                <Avatar className="size-10">
                                    <AvatarFallback className="bg-primary/5 text-primary font-bold">{person.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div className="grid flex-1">
                                    <span className="font-bold text-sm leading-tight group-hover:text-primary transition-colors">{person.name}</span>
                                    <span className="text-xs font-semibold text-muted-foreground">{person.role} at {person.company}</span>
                                </div>
                                <Button size="icon" variant="ghost" className="size-8">
                                    <Users className="size-4" />
                                </Button>
                            </div>
                        ))}
                    </div>
                </Card>

            </div>
        </div>

      </div>
  )
}
