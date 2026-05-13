export type MentorStatus = "Available" | "Not Available";
export type RequestStatus = "Pending" | "Accepted" | "Declined";

export interface Mentor {
  id: string;
  name: string;
  avatar: string;
  batch: string;
  company: string;
  designation: string;
  department: string;
  location: string;
  skills: string[];
  status: MentorStatus;
  bio: string;
  avgResponseTime: string;
}

export interface Mentee {
  id: string;
  name: string;
  avatar: string;
  department: string;
  year: string;
  cgpa: string;
  currentFocus: string;
  lastInteraction: string;
  progressNote: string;
  status: "All" | "Needs Attention" | "Completed";
}

export interface MentorshipRequest {
  id: string;
  name: string; // Student or Mentor name depending on context
  avatar: string;
  date: string;
  type: string;
  status: RequestStatus;
  message?: string;
  department?: string;
  year?: string;
  cgpa?: string;
}

export interface MentorshipSession {
  id: string;
  menteeName: string;
  date: string;
  duration: string;
  type: string;
  notes: string;
  rating: number;
}

export const MENTORS_DATA: Mentor[] = [
  {
    id: "M001",
    name: "Arjun Mehta",
    avatar: "/avatars/mentor-1.jpg",
    batch: "2018",
    company: "Google",
    designation: "Senior SDE",
    department: "CSE",
    location: "London, UK",
    skills: ["System Design", "Distributed Systems", "Java"],
    status: "Available",
    bio: "Passionate about building scalable systems and helping juniors navigate through FAANG interviews.",
    avgResponseTime: "4h"
  },
  {
    id: "M002",
    name: "Sanjana Rao",
    avatar: "/avatars/mentor-2.jpg",
    batch: "2020",
    company: "Microsoft",
    designation: "Product Manager",
    department: "IT",
    location: "Seattle, WA",
    skills: ["Product Roadmap", "UX Research", "Agile"],
    status: "Available",
    bio: "Transitioned from SDE to PM. Can help with product case studies and resume reviews.",
    avgResponseTime: "2h"
  },
  {
    id: "M003",
    name: "Vikram Das",
    avatar: "/avatars/mentor-3.jpg",
    batch: "2016",
    company: "Zomato",
    designation: "Engineering Manager",
    department: "CSE",
    location: "Gurugram, IN",
    skills: ["Leadership", "Node.js", "Scaling"],
    status: "Not Available",
    bio: "Focused on building people and tech. Currently out of town, but happy to chat occasionally.",
    avgResponseTime: "1d"
  },
  {
    id: "M004",
    name: "Priya Nair",
    avatar: "/avatars/mentor-4.jpg",
    batch: "2021",
    company: "Razorpay",
    designation: "Backend Engineer",
    department: "IT",
    location: "Bengaluru, IN",
    skills: ["Go", "Kubernetes", "Redis"],
    status: "Available",
    bio: "Loves tinkering with infrastructure and high-performance APIs.",
    avgResponseTime: "6h"
  },
  {
    id: "M005",
    name: "Rohan Gupta",
    avatar: "/avatars/mentor-5.jpg",
    batch: "2019",
    company: "Tesla",
    designation: "Hardware Engineer",
    department: "Mechanical",
    location: "Palo Alto, CA",
    skills: ["CAD/CAM", "Thermodynamics", "Matlab"],
    status: "Available",
    bio: "Specializing in electric vehicle thermal management. Happy to guide Mechanical grads.",
    avgResponseTime: "12h"
  },
  {
    id: "M006",
    name: "Ananya Iyer",
    avatar: "/avatars/mentor-6.jpg",
    batch: "2017",
    company: "Stripe",
    designation: "Fullstack Developer",
    department: "CSE",
    location: "Remote",
    skills: ["React", "TypeScript", "Rails"],
    status: "Available",
    bio: "Remote work enthusiast. Can guide you on building great web products.",
    avgResponseTime: "3h"
  },
  {
    id: "M007",
    name: "Amitabh Singh",
    avatar: "/avatars/mentor-7.jpg",
    batch: "2015",
    company: "L&T",
    designation: "Project Head",
    department: "Civil",
    location: "Mumbai, IN",
    skills: ["Construction", "BIM", "Project Mgmt"],
    status: "Not Available",
    bio: "Managing large scale infrastructure projects across India.",
    avgResponseTime: "2d"
  },
  {
    id: "M008",
    name: "Ishita Verma",
    avatar: "/avatars/mentor-8.jpg",
    batch: "2022",
    company: "Cred",
    designation: "Frontend Engineer",
    department: "IT",
    location: "Bengaluru, IN",
    skills: ["SwiftUI", "Animation", "Mobility"],
    status: "Available",
    bio: "Fresh out of college and into one of the best startups. Can help with early career tips.",
    avgResponseTime: "1h"
  },
  {
    id: "M009",
    name: "Kabir Khan",
    avatar: "/avatars/mentor-9.jpg",
    batch: "2014",
    company: "Amazon",
    designation: "Principal Architect",
    department: "CSE",
    location: "Hyderabad, IN",
    skills: ["Cloud", "AWS", "Big Data"],
    status: "Available",
    bio: "Building services that handle millions of requests. Deep dive into cloud architecture.",
    avgResponseTime: "8h"
  }
];

export const STUDENT_ACTIVE_MENTORS = [
  {
    id: "AM001",
    name: "Arjun Mehta",
    company: "Google",
    avatar: "/avatars/mentor-1.jpg",
    lastInteraction: "2 days ago"
  },
  {
    id: "AM002",
    name: "Sanjana Rao",
    company: "Microsoft",
    avatar: "/avatars/mentor-2.jpg",
    lastInteraction: "Today"
  }
];

export const STUDENT_SENT_REQUESTS: MentorshipRequest[] = [
  {
    id: "REQ_S_01",
    name: "Vikram Das",
    avatar: "/avatars/mentor-3.jpg",
    date: "Apr 10, 2025",
    type: "Career Guidance",
    status: "Pending"
  },
  {
    id: "REQ_S_02",
    name: "Priya Nair",
    avatar: "/avatars/mentor-4.jpg",
    date: "Apr 05, 2025",
    type: "Interview Prep",
    status: "Accepted"
  }
];

export const ALUMNI_INCOMING_REQUESTS: MentorshipRequest[] = [
  {
    id: "REQ_A_01",
    name: "Rahul Sharma",
    avatar: "/avatars/student-1.jpg",
    department: "CSE",
    year: "4th Year",
    cgpa: "9.2",
    type: "Resume Review",
    message: "I am applying for internships at FAANG and would love for you to review my resume...",
    date: "2 hours ago",
    status: "Pending"
  },
  {
    id: "REQ_A_02",
    name: "Riya Kapoor",
    avatar: "/avatars/student-2.jpg",
    department: "IT",
    year: "3rd Year",
    cgpa: "8.8",
    type: "Interview Prep",
    message: "Preparing for backend engineer roles. Seeking guidance on system design interviews...",
    date: "1 day ago",
    status: "Pending"
  }
];

export const ALUMNI_ACTIVE_MENTEES: Mentee[] = [
  {
    id: "ME001",
    name: "Aditya Roy",
    avatar: "/avatars/student-3.jpg",
    department: "CSE",
    year: "4th Year",
    cgpa: "9.5",
    currentFocus: "Interview Prep",
    lastInteraction: "3 days ago",
    progressNote: "Mastered basic system design. Moving to advanced topics.",
    status: "All"
  },
  {
    id: "ME002",
    name: "Sneha Patel",
    avatar: "/avatars/student-4.jpg",
    department: "IT",
    year: "3rd Year",
    cgpa: "8.5",
    currentFocus: "Resume Review",
    lastInteraction: "8 days ago",
    progressNote: "Waitng for feedback on revised project section.",
    status: "Needs Attention"
  },
  {
    id: "ME003",
    name: "Karan Johar",
    avatar: "/avatars/student-5.jpg",
    department: "CSE",
    year: "2nd Year",
    cgpa: "9.0",
    currentFocus: "Technical Skills",
    lastInteraction: "1 day ago",
    progressNote: "Learning React and Next.js architecture.",
    status: "All"
  },
  {
    id: "ME004",
    name: "Pooja Hegde",
    avatar: "/avatars/student-6.jpg",
    department: "ECE",
    year: "4th Year",
    cgpa: "8.2",
    currentFocus: "Career Guidance",
    lastInteraction: "Today",
    progressNote: "Discussed semiconductor roles in India vs Abroad.",
    status: "All"
  }
];

export const ALUMNI_SESSION_HISTORY: MentorshipSession[] = [
  {
    id: "SESS01",
    menteeName: "Aditya Roy",
    date: "Apr 12, 2025",
    duration: "45 mins",
    type: "Mock Interview",
    notes: "Very strong on DSA, needs minor work on behavioral answers.",
    rating: 5
  },
  {
    id: "SESS02",
    menteeName: "Sneha Patel",
    date: "Apr 10, 2025",
    duration: "30 mins",
    type: "Resume Review",
    notes: "Initial draft review. Suggested adding impact metrics.",
    rating: 4
  },
  {
    id: "SESS03",
    menteeName: "Ankit Fadia",
    date: "Mar 28, 2025",
    duration: "60 mins",
    type: "Career Roadmap",
    notes: "Career transition from ECE to IT. Finalized learning path.",
    rating: 5
  }
];
