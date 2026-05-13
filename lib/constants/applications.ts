export type ApplicationStatus = 
  | "Applied" 
  | "Under Review" 
  | "Shortlisted" 
  | "Interview Scheduled" 
  | "Offered" 
  | "Rejected";

export interface Application {
  id: string;
  company: string;
  companyInitials: string;
  location: string;
  role: string;
  salary: string;
  type: "Full-time" | "Internship" | "Referral";
  appliedOn: string;
  source: "TnP Drive" | "Alumni Referral" | "Direct";
  status: ApplicationStatus;
  referrerName?: string;
  interviewDetails?: {
    date: string;
    time: string;
    mode: "Online" | "Offline";
    platform?: string;
    interviewer: string;
  };
  timeline: {
    label: string;
    date?: string;
    isCompleted: boolean;
    isUpcoming?: boolean;
  }[];
}

export const APPLICATIONS_DATA: Application[] = [
  {
    id: "APP001",
    company: "Google",
    companyInitials: "G",
    location: "Mountain View, CA",
    role: "Software Engineer Intern",
    salary: "$8,000/mo",
    type: "Internship",
    appliedOn: "Apr 10, 2025",
    source: "Direct",
    status: "Interview Scheduled",
    interviewDetails: {
      date: "Apr 18, 2025",
      time: "10:30 AM",
      mode: "Online",
      platform: "Google Meet",
      interviewer: "Sarah Conners"
    },
    timeline: [
      { label: "Applied", date: "Apr 10, 2025", isCompleted: true },
      { label: "Application Reviewed", date: "Apr 12, 2025", isCompleted: true },
      { label: "Shortlisted", date: "Apr 13, 2025", isCompleted: true },
      { label: "Interview Scheduled", date: "Apr 18, 2025", isCompleted: true, isUpcoming: true },
      { label: "Final Decision", isCompleted: false }
    ]
  },
  {
    id: "APP002",
    company: "Microsoft",
    companyInitials: "M",
    location: "Redmond, WA",
    role: "SDE-1",
    salary: "₹18-22 LPA",
    type: "Full-time",
    appliedOn: "Apr 05, 2025",
    source: "TnP Drive",
    status: "Shortlisted",
    timeline: [
      { label: "Applied", date: "Apr 05, 2025", isCompleted: true },
      { label: "Application Reviewed", date: "Apr 08, 2025", isCompleted: true },
      { label: "Shortlisted", date: "Apr 09, 2025", isCompleted: true, isUpcoming: true },
      { label: "Technical Interview", isCompleted: false },
      { label: "Final Decision", isCompleted: false }
    ]
  },
  {
    id: "APP003",
    company: "Stripe",
    companyInitials: "S",
    location: "Remote",
    role: "Frontend Engineer",
    salary: "$120k - $150k",
    type: "Referral",
    appliedOn: "Mar 28, 2025",
    source: "Alumni Referral",
    referrerName: "Ananya Iyer",
    status: "Rejected",
    timeline: [
      { label: "Applied", date: "Mar 28, 2025", isCompleted: true },
      { label: "Application Reviewed", date: "Apr 02, 2025", isCompleted: true },
      { label: "Final Decision", date: "Apr 05, 2025", isCompleted: true }
    ]
  },
  {
    id: "APP004",
    company: "Meta",
    companyInitials: "M",
    location: "Menlo Park, CA",
    role: "Product SDE",
    salary: "₹24 LPA",
    type: "Full-time",
    appliedOn: "Apr 12, 2025",
    source: "TnP Drive",
    status: "Applied",
    timeline: [
      { label: "Applied", date: "Apr 12, 2025", isCompleted: true, isUpcoming: true },
      { label: "Review", isCompleted: false },
      { label: "Final Decision", isCompleted: false }
    ]
  },
  {
    id: "APP005",
    company: "Zomato",
    companyInitials: "Z",
    location: "Gurugram, India",
    role: "UX Engineer Intern",
    salary: "₹40k/mo",
    type: "Internship",
    appliedOn: "Apr 08, 2025",
    source: "Direct",
    status: "Under Review",
    timeline: [
      { label: "Applied", date: "Apr 08, 2025", isCompleted: true },
      { label: "Application Reviewed", date: "Apr 11, 2025", isCompleted: true, isUpcoming: true },
      { label: "Interview", isCompleted: false },
      { label: "Final Decision", isCompleted: false }
    ]
  },
  {
    id: "APP006",
    company: "Amazon",
    companyInitials: "A",
    location: "Bengaluru, India",
    role: "Cloud Associate",
    salary: "₹14 LPA",
    type: "Full-time",
    appliedOn: "Mar 20, 2025",
    source: "Alumni Referral",
    referrerName: "Vikram Seth",
    status: "Offered",
    timeline: [
      { label: "Applied", date: "Mar 20, 2025", isCompleted: true },
      { label: "Interviews", date: "Mar 25, 2025", isCompleted: true },
      { label: "Offer Received", date: "Apr 01, 2025", isCompleted: true }
    ]
  },
  {
    id: "APP007",
    company: "Uber",
    companyInitials: "U",
    location: "San Francisco, CA",
    role: "Data Scientist",
    salary: "$140k",
    type: "Full-time",
    appliedOn: "Apr 01, 2025",
    source: "Direct",
    status: "Under Review",
    timeline: [
      { label: "Applied", date: "Apr 01, 2025", isCompleted: true },
      { label: "Under Review", date: "Apr 05, 2025", isCompleted: true, isUpcoming: true }
    ]
  },
  {
    id: "APP008",
    company: "Netflix",
    companyInitials: "N",
    location: "Los Gatos, CA",
    role: "Streaming Engineer",
    salary: "$180k",
    type: "Full-time",
    appliedOn: "Mar 15, 2025",
    source: "Direct",
    status: "Rejected",
    timeline: [
      { label: "Applied", date: "Mar 15, 2025", isCompleted: true },
      { label: "Rejected", date: "Mar 20, 2025", isCompleted: true }
    ]
  },
  {
    id: "APP009",
    company: "Adobe",
    companyInitials: "A",
    location: "Noida, India",
    role: "Product Intern",
    salary: "₹60k/mo",
    type: "Internship",
    appliedOn: "Apr 09, 2025",
    source: "TnP Drive",
    status: "Applied",
    timeline: [
      { label: "Applied", date: "Apr 09, 2025", isCompleted: true, isUpcoming: true }
    ]
  },
  {
    id: "APP010",
    company: "Salesforce",
    companyInitials: "S",
    location: "Hyderabad, India",
    role: "QA Engineer",
    salary: "₹12 LPA",
    type: "Full-time",
    appliedOn: "Mar 10, 2025",
    source: "Alumni Referral",
    referrerName: "Deepak Chopra",
    status: "Rejected",
    timeline: [
      { label: "Applied", date: "Mar 10, 2025", isCompleted: true },
      { label: "Rejected", date: "Mar 15, 2025", isCompleted: true }
    ]
  },
  {
    id: "APP011",
    company: "Atlassian",
    companyInitials: "A",
    location: "Remote",
    role: "Site Reliability Intern",
    salary: "₹80k/mo",
    type: "Internship",
    appliedOn: "Apr 02, 2025",
    source: "Direct",
    status: "Interview Scheduled",
    interviewDetails: {
      date: "Apr 20, 2025",
      time: "2:00 PM",
      mode: "Online",
      platform: "Zoom",
      interviewer: "Mark Wilson"
    },
    timeline: [
      { label: "Applied", date: "Apr 02, 2025", isCompleted: true },
      { label: "Interview", date: "Apr 20, 2025", isCompleted: true, isUpcoming: true }
    ]
  },
  {
    id: "APP012",
    company: "TCS",
    companyInitials: "T",
    location: "Pune, India",
    role: "Digital Associate",
    salary: "₹7 LPA",
    type: "Full-time",
    appliedOn: "Apr 07, 2025",
    source: "TnP Drive",
    status: "Shortlisted",
    timeline: [
      { label: "Applied", date: "Apr 07, 2025", isCompleted: true },
      { label: "Shortlisted", date: "Apr 10, 2025", isCompleted: true, isUpcoming: true }
    ]
  }
];
