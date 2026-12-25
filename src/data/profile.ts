export const profile = {
  name: "Trinab Shan S",
  title: "AI/ML Engineering × Secure Systems",
  positioning: "Building intelligent systems and engineering secure, dependable software infrastructure.",
  description:
    "Exploring the intersection of artificial intelligence, software engineering and security.",
  education: {
    degree: "B.E. Computer Science and Engineering (AI & ML)",
    institution: "KCG College of Technology",
    graduation: "2029",
  },
  location: "Chennai, India",
  email: "trinabshan06@gmail.com",
  github: "https://github.com/dasher06",
  linkedin: "https://www.linkedin.com/in/trinab-shan-2a43653b6/",
  resume: "/resume/Trinab_Shan_Resume.pdf",
  portrait: "/portrait/trinab-cutout.png",
} as const;

export type Profile = typeof profile;
