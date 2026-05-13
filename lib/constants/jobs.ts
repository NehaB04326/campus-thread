export interface JobListing {
  id: string
  title: string
  company: string
  location: string
  workMode: "Remote" | "On-site" | "Hybrid"
  postedBy: {
    name: string
    avatar?: string
    role: "Alumni" | "TnP Cell"
    batch?: string
  }
  postedAt: string
  skills: string[]
  package: string
  type: "Full-time" | "Internship" | "Contract"
  matchScore: number
  isApplied?: boolean
}

export const DUMMY_JOBS: JobListing[] = [
  {
    id: "1",
    title: "SDE Intern",
    company: "Google",
    location: "Bangalore",
    workMode: "On-site",
    postedBy: { name: "TnP Cell", role: "TnP Cell" },
    postedAt: "2 hours ago",
    skills: ["DSA", "Java", "System Design"],
    package: "₹45k/month",
    type: "Internship",
    matchScore: 91,
  },
  {
    id: "2",
    title: "Software Engineer",
    company: "Razorpay",
    location: "Pune",
    workMode: "Hybrid",
    postedBy: { name: "Priya Sharma", role: "Alumni", batch: "2021" },
    postedAt: "Yesterday",
    skills: ["React", "TypeScript", "Tailwind"],
    package: "₹12-15 LPA",
    type: "Full-time",
    matchScore: 87,
  },
  {
    id: "3",
    title: "Frontend Developer",
    company: "Flipkart",
    location: "Remote",
    workMode: "Remote",
    postedBy: { name: "Alok Verma", role: "Alumni", batch: "2019" },
    postedAt: "1 day ago",
    skills: ["Vue.js", "JavaScript", "CSS"],
    package: "₹18-22 LPA",
    type: "Full-time",
    matchScore: 74,
    isApplied: true,
  },
  {
    id: "4",
    title: "Product Manager",
    company: "Zomato",
    location: "Gurgaon",
    workMode: "On-site",
    postedBy: { name: "TnP Cell", role: "TnP Cell" },
    postedAt: "3 days ago",
    skills: ["Product Strategy", "SQL", "Analytics"],
    package: "₹15-18 LPA",
    type: "Full-time",
    matchScore: 65,
  },
  {
    id: "5",
    title: "Data Analyst",
    company: "Swiggy",
    location: "Bangalore",
    workMode: "Hybrid",
    postedBy: { name: "Sneha Kapoor", role: "Alumni", batch: "2020" },
    postedAt: "4 days ago",
    skills: ["Python", "Spark", "SQL"],
    package: "₹10-14 LPA",
    type: "Full-time",
    matchScore: 82,
  },
  {
    id: "6",
    title: "Backend Dev",
    company: "Microsoft",
    location: "Hyderabad",
    workMode: "On-site",
    postedBy: { name: "TnP Cell", role: "TnP Cell" },
    postedAt: "1 week ago",
    skills: [".NET", "Azure", "SQL"],
    package: "₹24 LPA",
    type: "Full-time",
    matchScore: 95,
  },
  {
    id: "7",
    title: "Cloud Architect",
    company: "AWS",
    location: "Remote",
    workMode: "Remote",
    postedBy: { name: "Rahul Das", role: "Alumni", batch: "2018" },
    postedAt: "2 weeks ago",
    skills: ["AWS", "Docker", "Kubernetes"],
    package: "₹35+ LPA",
    type: "Full-time",
    matchScore: 89,
  },
  {
    id: "8",
    title: "QA Engineer",
    company: "TCS",
    location: "Mumbai",
    workMode: "On-site",
    postedBy: { name: "TnP Cell", role: "TnP Cell" },
    postedAt: "Just now",
    skills: ["Selenium", "Java", "Testing"],
    package: "₹6.5 LPA",
    type: "Full-time",
    matchScore: 72,
  },
]
