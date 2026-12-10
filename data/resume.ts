export const education = [
  {
    date: "Starting September 2027",
    title: "PhD in Computer Science",
    tag: "Incoming",
    detail: "Shanghai Innovation Institute & School of Computer Science, Shanghai Jiao Tong University",
    meta: "Advisor: Xie Chen",
    focus: "Research: Audio-Visual Intelligence",
  },
  {
    date: "2023.09 - 2027.06 (expected)",
    title: "Artificial Intelligence Experimental Class",
    tag: "Bachelor",
    detail: "Outstanding Talent Program, Xi'an Jiaotong University",
  },
  {
    date: "2021.09 - 2023.06",
    title: "Young Gifted Program",
    tag: "Preparatory",
    detail: "Xi'an Jiaotong University",
  },
] as const;

export const internships = [
  {
    date: "2026.11 - Present",
    title: "Huawei Noah’s Ark Lab",
    detail: "Research Intern",
    meta: "Mentor: Zhifei Xie",
    metaHref: "https://xzf-thu.github.io/",
    focus: "Speech interaction and full-duplex models",
  },
  {
    date: "2025.12 - 2026.10",
    title: "Shanghai Innovation Institute · Shanghai Jiao Tong University",
    detail: "X-LANCE Lab",
    meta: "Mentor: Xie Chen · Associate Professor · PhD Supervisor",
    metaHref: "https://chenxie95.github.io/zh",
    focus: "Speech recognition, generation, and editing",
  },
  {
    date: "2024.09 - 2026.08",
    title: "Xi'an Jiaotong University",
    detail: "School of Computer Science",
    meta: "Advisor: Xiangyong Cao · Associate Professor · PhD Supervisor",
    mentor: "Mentor: Dr. Kaiyu Li",
    mentorHref: "https://likyoo.github.io/",
    focus: "Remote sensing image interpretation and open-vocabulary perception",
  },
] as const;

export const honors = [
  { date: "2026.10", title: "National Scholarship" },
  { date: "2025.10", title: "National Scholarship" },
  { date: "2025.10", title: "Outstanding Student", detail: "Xi'an Jiaotong University" },
  { date: "2024.11", title: "Shuiyou First-Class Scholarship", detail: "Top 4 in the university" },
  { date: "2024.11", title: "Outstanding Student", detail: "Xi'an Jiaotong University" },
  { date: "2023.11", title: "Third-Class Scholarship", detail: "Xi'an Jiaotong University" },
] as const;

export const competitionGroups = [
  {
    title: "AI & Programming",
    items: [
      { date: "2026.07", title: "Grand Prize", detail: "Speech OPC Innovation & Entrepreneurship Competition · 2026 Jinji Lake Innovation and Entrepreneurship Competition, OPC Special Track" },
      { date: "2025", title: "Second Prize", detail: "National Laser Radar Conference Point Cloud Intelligent Analysis Competition" },
      { date: "2025", title: "Silver Medal", detail: "ICPC Shaanxi Provincial Programming Contest" },
      { date: "2024", title: "Third Prize", detail: "China Mobile AI+ University Innovation Program, AI Track" },
      { date: "2024", title: "Bronze Medal", detail: "ICPC Shaanxi Provincial Programming Contest" },
    ],
  },
  {
    title: "Mathematical Modeling",
    items: [
      { date: "2023 - 2025", title: "3x First Prize", detail: "National College Student Mathematical Modeling Competition, Shaanxi Division" },
      { date: "2024", title: "Meritorious Winner", detail: "Mathematical Contest in Modeling, USA" },
      { date: "2023", title: "Honorable Prize", detail: "Mathematical Contest in Modeling, USA" },
    ],
  },
] as const;

export const resumeTargets = [
  "PhD application in multimodal large language models and human-computer interaction",
  "AI research internship / research engineer roles involving multimodal agents, evaluation, and dataset construction",
] as const;

export const skills = [
  "Multimodal learning",
  "Agentic speech recognition",
  "Remote sensing image interpretation",
  "Open-vocabulary perception",
  "Benchmark and dataset construction",
  "LLM-assisted evaluation",
  "Python",
  "PyTorch",
  "Research prototyping",
] as const;
