// All editable site content lives here. Components never hard-code copy.
// Empty strings ("") mean "not provided yet": the matching link or button is hidden
// rather than pointing at an invented URL.

export const site = {
  name: "Aditi Tripathi",
  logo: "AT.",
  location: "India",
  role: "Frontend Developer / Software Engineering Student",
  availability: "Available for opportunities",

  // Fill these in. Example: email: "you@example.com"
  email: "",
  linkedin: "", // full URL, e.g. https://www.linkedin.com/in/your-handle
  github: "", // full URL, e.g. https://github.com/your-handle
  resume: "", // e.g. "/resume.pdf" after placing the file in /public

  // Form service endpoint (Formspree, Web3Forms, your own API). Set via
  // VITE_FORM_ENDPOINT in .env, or paste it here.
  formEndpoint: import.meta.env.VITE_FORM_ENDPOINT || "",
};

export const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export const about = {
  paragraphs: [
    "I'm a software engineering student with a strong interest in frontend development and building meaningful digital products.",
    "I enjoy understanding how things work behind the scenes, solving programming problems, and translating designs into functional, responsive interfaces.",
    "My approach combines attention to detail, continuous learning, problem-solving, and a genuine interest in creating better digital experiences.",
    "I'm currently strengthening my frontend development skills while exploring backend technologies and modern software engineering practices.",
  ],
  facts: [
    { label: "Currently learning", value: "Modern frontend development and Java backend." },
    { label: "Focus", value: "UI development, problem-solving, and clean code." },
    { label: "Goal", value: "Building scalable and user-friendly digital products." },
  ],
};

// `icon` is a lucide-react icon name resolved in Skills.jsx.
export const skills = [
  { title: "Frontend Development", icon: "Layout", items: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS"] },
  { title: "Programming & Problem Solving", icon: "Braces", items: ["Java", "Data Structures & Algorithms", "Object-Oriented Programming"] },
  { title: "Database", icon: "Database", items: ["SQL", "MySQL"] },
  { title: "Tools & Workflow", icon: "Wrench", items: ["Git", "GitHub", "VS Code", "Responsive Design"] },
];

// Add real projects by filling in a placeholder or appending a new object.
// status: "live" | "in-progress". Links left as "" are hidden.
export const projects = [
  {
    title: "ResourceLoop",
    role: "Frontend Development",
    description:
      "A frontend project focused on building a structured and user-friendly digital experience.",
    tech: ["React.js"],
    image: "", // e.g. "/projects/resourceloop.png" (place file in /public/projects)
    github: "",
    demo: "",
    status: "live",
  },
  {
    title: "Project Two",
    role: "",
    description: "Next project in progress. Details will be added here once it is ready to share.",
    tech: [],
    image: "",
    github: "",
    demo: "",
    status: "in-progress",
  },
  {
    title: "Project Three",
    role: "",
    description: "Another project in progress. Details will be added here once it is ready to share.",
    tech: [],
    image: "",
    github: "",
    demo: "",
    status: "in-progress",
  },
];

// Newest first. Add internships or jobs by prepending an entry.
export const timeline = [
  {
    period: "2024 — Present",
    title: "B.Tech in Information Technology",
    place: "Ajay Kumar Garg Engineering College",
  },
  {
    period: "Present",
    title: "Frontend Development",
    place: "Learning and building projects using modern web technologies.",
  },
  {
    period: "Present",
    title: "Problem Solving",
    place: "Practicing Data Structures and Algorithms using Java.",
  },
];

export const achievements = [
  { value: "150+", label: "LeetCode problems solved" },
  { value: "8.2", label: "CGPA (ongoing)" },
  { value: "2026", label: "Participated in NGISE" },
  { value: "Always", label: "Learning and building projects" },
];

export const qualities = [
  "Critical Thinking",
  "Problem Solving",
  "Adaptability",
  "Attention to Detail",
  "Written Communication",
  "Verbal Communication",
  "Remote Collaboration",
  "Feedback and Team Collaboration",
];
