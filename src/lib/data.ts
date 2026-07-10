export const profile = {
  name: "Vishwas B",
  firstName: "Vishwas",
  role: "Senior Analyst · SAP Functional Consultant",
  headline:
    "SAP Consultant specialising in Production Planning & Plant Maintenance, with a deep passion for Machine Learning, Deep Learning and Motorsport engineering.",
  taglineWords: [
    "SAP Functional Consultant",
    "Deep Learning Enthusiast",
    "Powertrain Engineer",
    "Karting Driver",
  ],
  location: "Bengaluru, India",
  email: "bvishwascbe@gmail.com",
  linkedin: "https://www.linkedin.com/in/vishwas-bb599b01a9",
  summary:
    "I'm an SAP Functional Consultant with hands-on expertise across the SAP PP (Production Planning) and SAP PM (Plant Maintenance) modules on S/4HANA. Alongside my enterprise work, I'm a deep-learning enthusiast who has built computer-vision models for real-world problems, and a former lead powertrain engineer & race driver for Team Knights. I love bridging manufacturing know-how with modern AI.",
};

export const stats = [
  { label: "Years in SAP Consulting", value: "2.8", suffix: "+" },
  { label: "DL Models Built", value: "13", suffix: "" },
  { label: "SAP Modules Mastered", value: "2", suffix: "" },
  { label: "Certifications", value: "5", suffix: "" },
];

export type ExperienceItem = {
  company: string;
  duration: string;
  logoText: string;
  roles: {
    title: string;
    period: string;
    location: string;
    description: string;
    tags: string[];
  }[];
};

export const experience: ExperienceItem[] = [
  {
    company: "Capgemini",
    duration: "2 yrs 10 mos",
    logoText: "Cg",
    roles: [
      {
        title: "Senior Analyst",
        period: "Jul 2025 — Present",
        location: "Bengaluru, Karnataka, India",
        description:
          "Providing end-to-end functional support for SAP PP and SAP PM modules — configuration, incident resolution, and continuous improvement for enterprise manufacturing clients.",
        tags: ["SAP PP", "SAP PM", "S/4HANA", "Functional Support"],
      },
      {
        title: "Analyst",
        period: "Oct 2023 — Jul 2025",
        location: "Pune, Maharashtra, India",
        description:
          "Worked as an SAP PP and PM Consultant, delivering configuration, testing and support across production planning and plant maintenance business processes.",
        tags: ["SAP PP", "SAP PM", "Consulting"],
      },
    ],
  },
  {
    company: "Team Knights",
    duration: "2 yrs 8 mos",
    logoText: "Kn",
    roles: [
      {
        title: "Race Driver",
        period: "Oct 2021 — May 2022",
        location: "Coimbatore, Tamil Nadu, India",
        description:
          "Lead driver of Team Knights. Competed in the off-road Dirt Kart Design Challenge (Hyderabad) and drove for the Auto India Racing Championship (Pune).",
        tags: ["Motorsport", "Karting", "Leadership"],
      },
      {
        title: "Lead Powertrain Engineer",
        period: "Oct 2021 — May 2022",
        location: "Coimbatore, Tamil Nadu, India",
        description:
          "Led the powertrain division, engineering the drivetrain to extract the best possible power output across competition categories.",
        tags: ["Powertrain", "Transmission", "Performance"],
      },
      {
        title: "Powertrain Member",
        period: "Oct 2019 — Oct 2021",
        location: "Coimbatore, Tamil Nadu, India",
        description:
          "Core member of the powertrain team, contributing to the design and manufacturing of the kart's transmission system.",
        tags: ["Design", "Manufacturing", "CAD"],
      },
    ],
  },
  {
    company: "Bennett University",
    duration: "2 mos",
    logoText: "Bu",
    roles: [
      {
        title: "Summer Intern — AI & Deep Learning",
        period: "May 2020 — Jun 2020",
        location: "Noida, Uttar Pradesh, India",
        description:
          "A 5-week intensive internship in Artificial Intelligence and Deep Learning. Built the winning project \u2018Pneumonia Detection using Chest X-ray Images\u2019, developing and comparing 13 deep-learning models.",
        tags: ["Deep Learning", "Computer Vision", "Healthcare AI"],
      },
    ],
  },
];

export const skillGroups = [
  {
    title: "SAP & Enterprise",
    icon: "Boxes",
    skills: ["SAP PP", "SAP Plant Maintenance", "SAP S/4HANA", "Production Planning", "Functional Support"],
  },
  {
    title: "Machine & Deep Learning",
    icon: "BrainCircuit",
    skills: ["Deep Learning", "Machine Learning", "Computer Vision", "OpenCV", "NVIDIA DeepStream"],
  },
  {
    title: "Engineering & Tools",
    icon: "Cog",
    skills: ["Powertrain", "Transmission Design", "Python", "SQL", "RPA"],
  },
];

export const languages = [
  { name: "English", level: "Professional Working" },
  { name: "Tamil", level: "Native / Bilingual" },
  { name: "Hindi", level: "Professional Working" },
];

export const certifications = [
  {
    title: "Databases and SQL for Data Science with Python",
    issuer: "Data Science",
  },
  {
    title: "Video Basics with OpenCV and Python",
    issuer: "Computer Vision",
  },
  {
    title: "RPA Starter",
    issuer: "Automation",
  },
  {
    title: "Fundamentals of Deep Learning for Computer Vision",
    issuer: "NVIDIA DLI",
  },
  {
    title: "Getting Started with DeepStream for Video Analytics on Jetson Nano",
    issuer: "NVIDIA DLI",
  },
];

export const education = [
  {
    school: "Sri Ramakrishna Engineering College",
    degree: "Bachelor of Engineering (BE), Mechanical Engineering",
    period: "Aug 2018 — May 2022",
  },
  {
    school: "SBOA Matriculation & Higher Secondary School",
    degree: "Higher Secondary (12th), Bio-Mathematics",
    period: "2004 — 2018",
  },
];
