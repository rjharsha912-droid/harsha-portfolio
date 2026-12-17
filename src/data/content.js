// ✏️ EDIT YOUR CONTENT HERE – the whole site reads from this file.
// Use "#" for links you haven't filled in yet (they won't navigate anywhere).

export const profile = {
  name: "Harsha R J",
  firstName: "Harsha",
  roles: "AI & Data Science Student · Aspiring Software Developer · AI/ML Enthusiast",
  headline: "Building Intelligent Solutions. Creating Real Impact.",
  intro:
    "Third-year AI & Data Science student at Karpagam College of Engineering, turning ideas in machine learning and web development into products people can actually use.",
  // Put your photo in /public (e.g. /public/profile.jpg) and set image: "/profile.jpg"
  image: "",
  email: "rjharsha912@gmail.com",
  linkedin: "https://www.linkedin.com/in/harsha-r-j-678363331/",
  github: "https://github.com/rjharsha912-droid",
  instagram: "#",
  resume: "", // e.g. "/resume.pdf" (put the file in /public). Leave empty to hide the button.
};

export const nav = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "achievements", label: "Achievements" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const about = {
  paragraphs: [
    "I'm a third-year B.Tech student in Artificial Intelligence and Data Science who likes building things that work end to end: a model, the interface around it, and the problem it solves for a real person.",
    "My journey started with Python and Java, and grew into machine learning, deep learning and web development. Data Structures & Algorithms keep my problem-solving sharp, and hackathons are where I test it under pressure.",
    "As a Gemini Student Ambassador 2026, I help my campus explore AI hands-on. I'm now preparing for software engineering roles and looking for teams where I can keep building and learning.",
  ],
  interests: ["Artificial Intelligence", "Machine Learning", "Deep Learning", "Web Development", "Data Structures & Algorithms"],
};

// icon = any lucide-react icon name used in components/iconMap
export const skills = [
  { name: "Python", group: "Languages", icon: "Code2" },
  { name: "Java", group: "Languages", icon: "Coffee" },
  { name: "HTML", group: "Web", icon: "Globe" },
  { name: "CSS", group: "Web", icon: "Palette" },
  { name: "AI / ML", group: "Core", icon: "Cpu" },
  { name: "Deep Learning", group: "Core", icon: "Brain" },
  { name: "DSA", group: "Core", icon: "Network" },
  { name: "Git", group: "Tools", icon: "GitBranch" },
  { name: "VS Code", group: "Tools", icon: "SquareCode" },
  { name: "Figma", group: "Tools", icon: "Figma" },
];

export const experience = [
  {
    role: "Gemini Student Ambassador",
    org: "Google",
    period: "2026",
    description:
      "Represent Google's Gemini on campus and run a monthly event series that challenges students to build something creative with a Gemini feature.",
  },
  {
    role: "Intern",
    org: "Karpagam College of Engineering",
    period: "May 2026 – July 2026",
    description:
      "Worked on hands-on projects and built practical skills in AI and machine learning through project-based learning.",
  },
];

export const achievements = [
  { title: "36-Hours Hackathon", detail: "NIT Trichy", result: "Winner" },
  { title: "HackArena 2.0", detail: "IIIT Delhi", result: "Top 25" },
  { title: "Confluence", detail: "Hackathon", result: "Top 100" },
  { title: "Elevate", detail: "Hackathon", result: "Top 10" },
  { title: "Dev Fusion", detail: "IIT Bombay", result: "Cleared Round 4" },
  { title: "Gemini Student Ambassador", detail: "Google · 2026", result: "Selected" },
  
];

export const projects = [
  {
    name: "Local Pulse",
    icon: "MapPin",
    gradient: "from-violet-600/40 to-fuchsia-500/10",
    description:
      "A reporting platform where people can flag potholes and broken streetlights, so local infrastructure problems get seen and fixed.",
    stack: ["Web App", "Civic Tech"], // ✏️ add your actual tech stack
    github: "#",
    demo: "#",
  },
  {
    name: "Mirror Analyzer",
    icon: "ScanFace",
    gradient: "from-blue-600/40 to-cyan-400/10",
    description:
      "An AI webcam application doing facial analysis with remote PPG concepts, which estimates pulse signals from video.",
    stack: ["Python", "MediaPipe", "OpenCV"],
    github: "#",
    demo: "#",
  },
  {
    name: "CNN Dashboard",
    icon: "LayoutDashboard",
    gradient: "from-indigo-600/40 to-violet-400/10",
    description:
      "A web app where you upload images or datasets and see CNN-based predictions in a clean dashboard.",
    stack: ["Deep Learning", "CNN", "Web App"], // ✏️ add your actual tech stack
    github: "#",
    demo: "#",
  },
  {
    name: "Socratic Voice Agent",
    icon: "Mic",
    gradient: "from-purple-600/40 to-blue-400/10",
    description:
      "A voice-based AI programming tutor that teaches DSA through questions, hints and interactive learning instead of handing out answers.",
    stack: ["AI", "Voice", "DSA"], // ✏️ add your actual tech stack
    github: "#",
    demo: "#",
  },
];

export const education = {
  degree: "B.Tech – Artificial Intelligence and Data Science",
  school: "Karpagam College of Engineering",
  year: "Third Year",
};
