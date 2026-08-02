import bannerData from "@/assets/banner-data.jpg";
import bannerUiux from "@/assets/banner-uiux.jpg";
import bannerAndroid from "@/assets/banner-android.jpg";
import serviceSoftware from "@/assets/service-software.jpg";
import serviceAi from "@/assets/service-ai.jpg";
import serviceWeb from "@/assets/service-web.jpg";

export type Track = { label: string; price: string; note: string };

export const tracks: Track[] = [
  { label: "4 weeks", price: "Free", note: "Free track · certificate" },
  { label: "3 months", price: "₹1,499", note: "Live classes · coordinator" },
  { label: "6 months", price: "₹2,499", note: "Advanced projects · rewards" },
];

export const internships = [
  {
    slug: "data-analytics",
    title: "Data Analytics",
    role: "Data Analytics Intern",
    banner: bannerData,
    summary:
      "Work on real-world datasets to analyze data, find insights and build dashboards with Excel, SQL, Python and Power BI.",
    skills: ["Excel", "SQL", "Python", "Power BI"],
  },
  {
    slug: "ui-ux-designer",
    title: "UI/UX Designer",
    role: "Design Intern",
    banner: bannerUiux,
    summary:
      "Design interfaces, wireframes, prototypes and visual layouts for web and mobile products using Figma.",
    skills: ["Figma", "Wireframes", "Prototyping", "Design systems"],
  },
  {
    slug: "android-development",
    title: "Android Development",
    role: "Android Intern",
    banner: bannerAndroid,
    summary:
      "Build Android applications, implement app features and improve UI and performance using Java, Kotlin or Flutter.",
    skills: ["Kotlin", "Java", "Flutter", "Firebase"],
  },
];

export const jobs = [
  {
    title: "Sales Intern",
    company: "Navyan",
    internal: true,
    location: "Remote",
    type: "Internship",
    field: "Sales",
    tags: ["Communication", "CRM", "Outreach"],
  },
  {
    title: "Campus Ambassador",
    company: "Navyan",
    internal: true,
    location: "Remote",
    type: "Part-time",
    field: "Marketing",
    tags: ["Community", "Events", "Referrals"],
  },
  {
    title: "Frontend Developer",
    company: "Brightscale Labs",
    internal: false,
    location: "Bengaluru",
    type: "Full-time",
    field: "Engineering",
    tags: ["React", "TypeScript", "Tailwind"],
  },
  {
    title: "Junior Data Analyst",
    company: "Northpoint Retail",
    internal: false,
    location: "Hybrid · Pune",
    type: "Full-time",
    field: "Data",
    tags: ["SQL", "Power BI", "Excel"],
  },
  {
    title: "Backend Engineer (Node)",
    company: "Kavach Systems",
    internal: false,
    location: "Remote",
    type: "Contract",
    field: "Engineering",
    tags: ["Node.js", "Postgres", "APIs"],
  },
];

export const services = [
  {
    title: "Custom Software Development",
    tag: "Software Development",
    image: serviceSoftware,
    blurb:
      "Scalable, secure software tailored to streamline operations and drive long-term growth.",
    points: ["Custom software", "CRM development", "ERP solutions", "Business automation"],
    detail:
      "Every business has unique challenges that off-the-shelf software cannot solve. We design and develop systems built around your actual processes.",
  },
  {
    title: "AI Solutions",
    tag: "Artificial Intelligence",
    image: serviceAi,
    blurb:
      "Intelligent AI applications, chatbots and automation tools built around your workflows.",
    points: ["AI chatbots", "Generative AI", "AI automation", "Custom AI solutions"],
    detail:
      "Harness AI to automate repetitive tasks, improve productivity and give your team better decisions from your own data.",
  },
  {
    title: "Custom Website Development",
    tag: "Web Development",
    image: serviceWeb,
    blurb: "Fast, responsive, SEO-friendly websites for businesses, startups and personal brands.",
    points: ["Responsive design", "Modern UI/UX", "SEO friendly", "High performance"],
    detail:
      "Modern, high-performance websites that help you establish a strong online presence and accelerate digital growth.",
  },
];

export const courses = [
  {
    title: "C Language Foundation",
    author: "CodeWithHarry",
    level: "Beginner",
    duration: "15 hrs",
    lessons: 1,
    tags: ["C Programming", "Logic Building"],
    videoId: "ZSPZob_1TOk",
  },
  {
    title: "Data Structures & Algorithms (Java)",
    author: "Apna College",
    level: "Beginner → Advanced",
    duration: "25 hrs",
    lessons: 30,
    tags: ["Java", "DSA", "Placements"],
    videoId: "yRpLlJmRo2w",
  },
  {
    title: "Frontend Mastery & JavaScript",
    author: "Sheryians Coding School",
    level: "Beginner",
    duration: "4 hrs",
    lessons: 10,
    tags: ["JavaScript", "Frontend"],
    videoId: "W6NZfCO5SIk",
  },
  {
    title: "React Full Stack Development",
    author: "CodeWithHarry",
    level: "Intermediate",
    duration: "8 hrs",
    lessons: 15,
    tags: ["React", "JavaScript", "Frontend"],
    videoId: "-mJFZp84TIY", 
  },
  {
    title: "C++ DSA & Placement Strategy",
    author: "Apna College",
    level: "Advanced",
    duration: "15 hrs",
    lessons: 40,
    tags: ["C++", "DSA", "Placements"],
    videoId: "vLnPwxZdW4Y",
  },
  {
    title: "Complete Web Development Bootcamp",
    author: "Apna College",
    level: "Beginner",
    duration: "45 min",
    lessons: 3,
    tags: ["HTML", "CSS", "UI/UX"],
    videoId: "l1EssrLxt7E",
  },
];

export const faqs = [
  {
    q: "Who can apply for Navyan internships?",
    a: "Students, freshers and early-career learners who want practical skill development and structured internship outcomes.",
  },
  {
    q: "Is the 4-week internship really free?",
    a: "Yes. The 4-week track is free and includes a learning roadmap, structured tasks and a completion certificate.",
  },
  {
    q: "What is different in the paid programs?",
    a: "Paid tracks add live classes, coordinator-led support, advanced project work, longer mentorship and reward eligibility.",
  },
  {
    q: "How do I know my application status?",
    a: "Every stage — submitted, under review, started, and certificate unlocked — is visible live inside your dashboard.",
  },
];