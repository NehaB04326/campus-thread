export const PROFILE_DATA = {
  student: {
    name: "Rahul",
    email: "rahul@college.edu",
    avatar: "/avatars/default.jpg",
    role: "Student",
    department: "Computer Science",
    year: "3rd Year",
    batch: "2022-2026",
    location: "Mumbai, India",
    completion: 72,
    cgpa: "8.92",
    semester: "6th",
    branch: "B.Tech CSE",
    isEligible: true,
    skills: ["React", "Next.js", "Node.js", "TypeScript", "Tailwind CSS", "MongoDB", "Data Structures"],
    about: "Passionate full-stack developer with a focus on building scalable web applications. Currently exploring system design and performance optimization in modern frameworks.",
    experience: [
      {
        id: "1",
        title: "Web Developer Intern",
        company: "Tech Solutions",
        duration: "May 2024 - July 2024",
        description: "Developed and maintained several client websites using React and Tailwind CSS. Optimized image loading performance by 40%."
      }
    ],
    education: [
      {
        id: "1",
        title: "Bachelor of Technology",
        org: "DYP University",
        duration: "2022 - Present",
        description: "Maintaining a CGPA of 8.92. Specialized in Cloud Computing and Web Technologies."
      }
    ],
    certifications: [
      {
        id: "1",
        name: "AWS Certified Developer",
        org: "Amazon Web Services",
        date: "Jan 2025"
      }
    ],
    projects: [
      {
        id: "1",
        title: "CampusThread",
        description: "A professional networking platform for educational institutions.",
        stack: ["Next.js", "React", "PostgreSQL"],
        github: "#",
        live: "#"
      }
    ],
    resume: {
      name: "Rahul_Resume_2025.pdf",
      date: "Feb 12, 2025",
      isVerified: true
    }
  },
  alumni: {
    name: "Priya Sharma",
    email: "priya.sharma@alumni.edu",
    avatar: "/avatars/priya-sharma.jpg",
    role: "Alumni",
    department: "Information Technology",
    batch: "Class of 2020",
    company: "Google",
    designation: "Senior Software Engineer",
    location: "Bangalore, India",
    completion: 95,
    about: "Class of 2020 IT graduate. Currently leading the cloud infrastructure team at Google. Mentoring junior developers and students interested in scalable backend systems.",
    isMentor: true,
    referralsCount: 12,
    experience: [
      {
        id: "1",
        title: "Senior Software Engineer",
        company: "Google",
        duration: "Jan 2022 - Present",
        description: "Leading the infrastructure team for Google Cloud Storage. Managed 5+ production deployments."
      },
      {
        id: "2",
        title: "Backend Developer",
        company: "Microsoft",
        duration: "July 2020 - Dec 2021",
        description: "Worked on core Azure networking components. Implemented new load balancing algorithms."
      }
    ],
    education: [
      {
        id: "1",
        title: "Bachelor of Technology",
        org: "DYP University",
        duration: "2016 - 2020",
        description: "Completed with distinction. President of the Tech Club."
      }
    ],
    skills: ["System Design", "Go", "Java", "GCP", "Kubernetes", "Redis", "Distributed Systems"],
    projects: [
      {
        id: "1",
        title: "Open Source Contributor",
        description: "Top contributor to several cloud-native networking libraries.",
        stack: ["Go", "Docker"],
        github: "#",
        live: "#"
      }
    ]
  },
  tnp: {
    name: "Dr. Vikram Singh",
    email: "vikram.tnp@college.edu",
    avatar: "/avatars/vikram-singh.jpg",
    role: "TnP Officer",
    organization: "DYP University",
    position: "Training & Placement Officer",
    location: "Pune, India",
    completion: 100,
    about: "Dedicated to bridge the gap between academia and industry for over 15 years.",
    companiesHandled: ["Google", "Microsoft", "Amazon", "TCS", "Infosys"]
  },
  hod: {
    name: "Dr. Ananya Iyer",
    email: "ananya.hod@college.edu",
    avatar: "/avatars/default.jpg",
    role: "HOD",
    department: "Computer Science",
    location: "Pune, India",
    completion: 100,
    about: "Heading the Department of Computer Science with a focus on AI/ML and Research Excellence.",
    subjects: ["Artificial Intelligence", "Advanced Data Structures"],
    research: 24,
    achievements: ["Best Researcher Award 2024", "Dean's Excellence Grant"]
  },
  teacher: {
    name: "Prof. Sameer Khan",
    email: "sameer.prof@college.edu",
    avatar: "/avatars/default.jpg",
    role: "Teacher",
    department: "Information Technology",
    location: "Pune, India",
    completion: 90,
    about: "Passionate about software engineering and cloud computing.",
    subjects: ["Software Engineering", "Cloud Computing"],
    research: 12
  }
};
