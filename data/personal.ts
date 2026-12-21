export type SubjectGrade = {
  name: string;
  grade: string;
};

export type EducationEntry = {
  year: string;
  qualification: string;
  stream?: string;
  medium?: string;
  institution: string;
  location: string;
  subjects: readonly SubjectGrade[];
};

export const educationHistory: readonly EducationEntry[] = [
  {
    year: "2027",
    qualification: "BSc (Hons) Computer Science",
    stream: "Starting January 2027",
    institution: "University of Westminster (UK) via IIT",
    location: "Sri Lanka",
    subjects: [],
  },
  { year: "2026", qualification: "InfoSchol Induction Programme", stream: "Jul – Sep 2026", institution: "Informatics Institute of Technology", location: "Sri Lanka", subjects: [] },
  {
    year: "2025",
    qualification: "GCE Advanced Level",
    stream: "Physical Science Stream",
    medium: "English Medium",
    institution: "D. S. Senanayake College",
    location: "Colombo 07, Sri Lanka",
    subjects: [
      { name: "Information & Communication Technology", grade: "A" },
      { name: "Combined Mathematics", grade: "S" },
      { name: "Physics", grade: "S" },
      { name: "English Language", grade: "A" },
    ],
  },
  {
    year: "2022",
    qualification: "GCE Ordinary Level",
    medium: "English Medium",
    institution: "D. S. Senanayake College",
    location: "Colombo 07, Sri Lanka",
    subjects: [
      { name: "Information & Communication Technology", grade: "A" },
      { name: "Mathematics", grade: "A" },
      { name: "Business & Accounting Studies", grade: "A" },
      { name: "English Language", grade: "A" },
      { name: "Science", grade: "B" },
      { name: "Buddhism", grade: "B" },
      { name: "History", grade: "B" },
    ],
  },
];

export const personal = {
  name: "Thisanga Senithu",
  role: "Software Developer / IT Student",
  location: "Sri Lanka",
  email: "thissenithu1@gmail.com" as string | null,
  education: educationHistory,
  experience: [
      {
        role: "Trainee Software Engineer",
        detail: "Oct 2026 – Present",
        description: "Infinitum360 (Pvt) Ltd, on-site, Colombo District.",
      },
    {
      role: "ICT Tutor",
      detail: "Grade 6–8",
      description:
        "Explained ICT concepts to younger students, helped them build practical understanding of technical topics, and worked on making that knowledge usable rather than just memorised.",
    },
  ],
  socialLinks: {
    github: "https://github.com/Thisanga456" as string | null,
    linkedin: "https://www.linkedin.com/in/thisanga-senithu-8a7142401/" as string | null,
  },
} as const;
