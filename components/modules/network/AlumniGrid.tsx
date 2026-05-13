"use client"

import { AlumniCard } from "@/components/modules/network/AlumniCard"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

const DUMMY_ALUMNI = [
  { id: 1, name: "Rahul Sharma", batch: "2021", role: "Senior SDE", company: "Microsoft", department: "CSE", location: "Bangalore", skills: ["React", "Node.js", "System Design"], isMentoring: true, isOnline: true },
  { id: 2, name: "Sneha Kapoor", batch: "2020", role: "Product Manager", company: "Google", department: "IT", location: "Remote", skills: ["Agile", "Strategy", "Analytics"], isMentoring: false },
  { id: 3, name: "Vikram Singh", batch: "2022", role: "Data Scientist", company: "Amazon", department: "Electronics", location: "Pune", skills: ["Python", "ML", "SQL"], isMentoring: true },
  { id: 4, name: "Priya Patel", batch: "2019", role: "Backend Engineer", company: "Flipkart", department: "CSE", location: "Bangalore", skills: ["Java", "Spring Boot", "Kafka"], isMentoring: true, isOnline: true },
  { id: 5, name: "Aditya Nair", batch: "2023", role: "Frontend Dev", company: "Razorpay", department: "IT", location: "Mumbai", skills: ["Next.js", "Tailwind", "TypeScript"], isMentoring: false },
  { id: 6, name: "Neha Gupta", batch: "2021", role: "Cloud Architect", company: "AWS", department: "CSE", location: "Hyderabad", skills: ["AWS", "Docker", "Kubernetes"], isMentoring: true },
  { id: 7, name: "Rohan Das", batch: "2018", role: "Engineering Manager", company: "Uber", department: "Mechanical", location: "Remote", skills: ["Leadership", "Scaling", "Go"], isMentoring: true, isOnline: true },
  { id: 8, name: "Meera Reddy", batch: "2022", role: "UI/UX Designer", company: "Zomato", department: "Civil", location: "Delhi", skills: ["Figma", "Prototyping", "Research"], isMentoring: false },
  { id: 9, name: "Karan Johar", batch: "2020", role: "DevOps Engineer", company: "Swiggy", department: "Electronics", location: "Bangalore", skills: ["CI/CD", "Terraform", "Linux"], isMentoring: true },
  { id: 10, name: "Anjali Desai", batch: "2021", role: "Security Engineer", company: "CrowdStrike", department: "IT", location: "Pune", skills: ["Cybersecurity", "Network", "Audit"], isMentoring: true },
  { id: 11, name: "Sameer Khan", batch: "2019", role: "Data Engineer", company: "Netflix", department: "CSE", location: "Remote", skills: ["Spark", "Airflow", "Python"], isMentoring: false },
  { id: 12, name: "Pooja Mehta", batch: "2023", role: "Software Analyst", company: "TCS", department: "IT", location: "Mumbai", skills: ["SQL", "Java", "Testing"], isMentoring: true, isOnline: true },
]

export function AlumniGrid() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {DUMMY_ALUMNI.map((alumni) => (
          <AlumniCard key={alumni.id} {...alumni} />
        ))}
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t-2 border-border/40">
        <span className="text-sm font-bold text-muted-foreground">
          Showing <span className="text-foreground">1-12</span> of <span className="text-foreground">5,240</span> alumni
        </span>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="font-bold" disabled>
            <ChevronLeft className="size-4 mr-1" />
            Prev
          </Button>
          <div className="flex items-center gap-1 font-bold text-sm">
            <Button variant="default" size="sm" className="size-8">1</Button>
            <Button variant="ghost" size="sm" className="size-8 hover:bg-muted text-muted-foreground">2</Button>
            <Button variant="ghost" size="sm" className="size-8 hover:bg-muted text-muted-foreground">3</Button>
            <span className="text-muted-foreground px-1">...</span>
          </div>
          <Button variant="outline" size="sm" className="font-bold">
            Next
            <ChevronRight className="size-4 ml-1" />
          </Button>
        </div>
      </div>
    </div>
  )
}
