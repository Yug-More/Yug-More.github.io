export const site = {
  name: "Yug More",
  title: "Yug Amol More | Computer Science, AI & Research",
  description:
    "Yug Amol More studies computer science at San José State University, building AI systems and researching agent memory security, machine learning and reliable software.",
  email: "yugmore20@gmail.com",
  github: "https://github.com/Yug-More",
  linkedin: "https://www.linkedin.com/in/yugmore13",
  location: "San José, California",
  school: "San José State University",
  degree: "Bachelor of Science in Computer Science",
} as const;

export const nav = [
  { href: "/#projects", label: "Selected work" },
  { href: "/#achievements", label: "Recognition" },
  { href: "/#experience", label: "Experience" },
  { href: "/#leadership", label: "Teaching" },
  { href: "/about/", label: "Background" },
  { href: "/#contact", label: "Contact" },
] as const;

export const highlights = [
  { label: "Intelligent systems", detail: "Agents, memory & human oversight" },
  { label: "Independent research", detail: "Security & empirical evaluation" },
  { label: "Head CS Tutor", detail: "San José State University" },
  { label: "Enterprise engineering", detail: "Manufacturing & data systems" },
] as const;
