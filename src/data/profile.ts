export const profile = {
  name: "Trinab Shan S",
  title: "AI/ML & Software Developer",
  positioning: "Systems Architect & Builder",
  description:
    "A computer science student focused on designing and building AI/ML and software systems.",
  education: {
    degree: "B.E. Computer Science and Engineering (AI & ML)",
    institution: "KCG College of Technology",
    graduation: "2029",
  },
  location: "Chennai, India",
  email: "trinabshan06@gmail.com",
  github: "https://github.com/trinab-shan",
  linkedin: "https://www.linkedin.com/in/trinab-shan-2a43653b6/",
  resume: "/resume/Trinab_Shan_Resume.pdf",
  portrait: "/portrait/trinab-cutout-3.png",
} as const;

export type Profile = typeof profile;
