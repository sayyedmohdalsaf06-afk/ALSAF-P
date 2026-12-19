export interface Project {
  title: string;
  description: string;
  stack: string[];
  workflow?: string[];
  status?: string;
  contribution?: string;
  videoUrl?: string;
  imageUrl?: string;
  imageAlt?: string;
  repositoryUrl?: string;
  demoUrl?: string;
  demoLabel?: string;
}

export interface Activity {
  title: string;
  type: "Hackathon" | "Competition" | "Open source";
  description: string;
  url?: string;
}

interface Portfolio {
  name: string;
  fullName: string;
  intro: string;
  about: string;
  portrait?: {
    url: string;
    alt: string;
    srcset?: string;
    width?: number;
    height?: number;
  };
  education?: { degree: string; college?: string; startYear?: string; graduation?: string; firstYearCgpa?: string };
  links: { email?: string; github?: string; instagram?: string; linkedin?: string; resume?: string };
  projects: Project[];
  moreProjects: { title: string; url: string }[];
  skills: { name: string; icon: string; purpose: string }[];
  experience: { role: string; organization: string; period: string; description: string }[];
  currentLearning: string[];
  activities: Activity[];
}

export const portraits = {
  hoodie: { url: "/images/alsaf-studio.webp", alt: "Studio portrait of Alsaf in a black hoodie", width: 1052, height: 1494 },
  shirt: { url: "/images/hero-shirt.webp", alt: "Alsaf in a light shirt and backwards cap", width: 640, height: 854 },
  blazer: { url: "/images/alsaf-1440.webp", alt: "Alsaf wearing a black blazer", width: 1440, height: 1920 },
};

export const portfolio: Portfolio = {
  name: "Alsaf",
  fullName: "Syed Mohd Alsaf",
  intro: "I’m interested in software engineering, especially the systems behind the interface.",
  about: "I got into coding because I wanted to take an idea in my head and make something I could hand to someone else and say, “Here, try this.”",
  education: { degree: "B.Tech in Computer Science and Engineering", college: "Dr. D. Y. Patil Vidyapeeth, Pune", startYear: "2025", graduation: "2029", firstYearCgpa: "8.9" },
  experience: [],
  portrait: portraits.hoodie,
  links: {
    email: "sayyedmohdalsaf06@gmail.com",
    instagram: "https://www.instagram.com/_syedalsaf/",
    github: "https://github.com/sayyedmohdalsaf06-afk",
  },
  // The first item is featured.
  projects: [
    {
      title: "ResuMatch",
      description: "A résumé analyzer that reads a PDF, extracts skills, and compares them with a set of job profiles to surface potential matches and missing skills.",
      contribution: "The app separates PDF parsing and rule-based matching from optional Gemini feedback. Visitors can see the extracted skills and match results before requesting a generated explanation.",
      status: "Personal project",
      stack: ["Python", "Streamlit", "PyMuPDF", "Gemini API"],
      workflow: ["Read PDF", "Extract skills", "Match job profiles"],
      repositoryUrl: "https://github.com/sayyedmohdalsaf06-afk/resumatch-ai",
    },
    {
      title: "SlotSync",
      description: "A workshop reservation app where users can explore events, hold a seat, and manage their bookings.",
      contribution: "Built a booking flow that uses PostgreSQL transactions, row locks, and unique indexes to prevent conflicting seat reservations. Users can sign in with Google or email, view QR tickets, and cancel bookings.",
      status: "Live project",
      stack: ["React", "TypeScript", "FastAPI", "PostgreSQL"],
      workflow: ["Explore workshops", "Hold a seat", "Confirm booking"],
      repositoryUrl: "https://github.com/sayyedmohdalsaf06-afk/SlotSync",
      demoUrl: "https://slotsync-8jzg.onrender.com",
    },
    {
      title: "TracePilot",
      description: "An incident investigation prototype that gathers service evidence and turns it into a report an engineer can inspect and review.",
      contribution: "Built a bounded tool-calling workflow for simulated incidents, connected a local SlotSync endpoint, and added human review and side-by-side evaluation of proposed guidance.",
      status: "Local prototype · Scripted demo",
      stack: ["Python", "FastAPI", "PostgreSQL", "React", "TypeScript", "Gemini API"],
      workflow: ["Collect evidence", "Investigate", "Review findings"],
      repositoryUrl: "https://github.com/sayyedmohdalsaf06-afk/TracePilot",
      demoUrl: "https://tracepilot-checkout-lab.praiseworthypitch512.chatgpt.site",
      demoLabel: "Interactive demo",
    },
    {
      title: "EvalForge",
      description: "An AI evaluation workspace for testing document-grounded answers and comparing prompts using the same retrieved evidence.",
      contribution: "Built a RAG workflow that retrieves document passages, runs paired prompt comparisons, and records answers, review grades, response times, token usage, and failures.",
      status: "Local app · Read-only demo",
      stack: ["React", "TypeScript", "FastAPI", "PostgreSQL", "pgvector", "Groq"],
      workflow: ["Import document", "Compare prompts", "Review answers"],
      repositoryUrl: "https://github.com/sayyedmohdalsaf06-afk/EvalForge",
    },
  ],
  moreProjects: [
    { title: "NER PathSetu", url: "https://github.com/sayyedmohdalsaf06-afk/NER-PathSetu" },
    { title: "CampusSwap AI", url: "https://github.com/sayyedmohdalsaf06-afk/CampusSwap-AI" },
    { title: "GapSight AI", url: "https://github.com/sayyedmohdalsaf06-afk/gapsight-ai" },
    { title: "Python Quiz App", url: "https://github.com/sayyedmohdalsaf06-afk/python-quiz-app" },
    { title: "Wordle Terminal Game", url: "https://github.com/sayyedmohdalsaf06-afk/wordle-terminal-game" },
  ],
  skills: [
    { name: "C", icon: "c", purpose: "Memory & pointers" },
    { name: "C++", icon: "cplusplus", purpose: "Data structures" },
    { name: "Python", icon: "python", purpose: "Scripts & automation" },
    { name: "React", icon: "react", purpose: "User interfaces" },
    { name: "TypeScript", icon: "typescript", purpose: "Typed frontend code" },
    { name: "HTML5", icon: "html5", purpose: "Page structure" },
    { name: "CSS3", icon: "css3", purpose: "Layout & motion" },
    { name: "Flask", icon: "flask", purpose: "Web apps" },
    { name: "FastAPI", icon: "fastapi", purpose: "API endpoints" },
    { name: "PostgreSQL", icon: "postgresql", purpose: "Relational databases" },
    { name: "SQLite", icon: "sqlite", purpose: "Local databases" },
    { name: "Supabase", icon: "supabase", purpose: "Hosted PostgreSQL" },
    { name: "Firebase", icon: "firebase", purpose: "App backend services" },
    { name: "Docker", icon: "docker", purpose: "App containers" },
    { name: "Render", icon: "render", purpose: "App hosting" },
    { name: "Neon", icon: "neon", purpose: "Hosted PostgreSQL" },
    { name: "Git", icon: "git", purpose: "Version control" },
    { name: "GitHub", icon: "github", purpose: "Code sharing" },
    { name: "macOS", icon: "apple", purpose: "My workspace" },
  ],
  currentLearning: [
    "I’m in my second year, studying data structures and algorithms in C++ and Python, along with Computer Networks & Security.",
    "Outside class, I’m exploring cloud computing and getting familiar with AWS and Microsoft Azure.",
  ],
  activities: [],
};

