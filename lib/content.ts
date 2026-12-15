export const profile = {
  name: "Daniele Zanfardino",
  title: "Engineering Team Lead at Facile.it",
  headline:
    "Building high-impact product and operational platforms — delivery, stakeholder alignment, and team effectiveness.",
  email: "d.zanfardino@gmail.com",
  linkedin: "https://www.linkedin.com/in/daniele-zanfardino/",
  github: "https://github.com/dzanfardino",
  about:
    "Product-oriented Engineering Leader with experience building and evolving business-critical software platforms in the utilities sector. Currently leading seven senior software engineers at Facile.it, with responsibility for people development, performance, technical direction, prioritisation and delivery. Combines a strong backend engineering background with pragmatic people leadership and close collaboration with Product, Business and Operations. Experienced in distributing technical ownership through domain-oriented groups and informal technical leads, while maintaining alignment across the team. Actively exploring AI coding agents to improve SDLC.",
};

/** Verified facts surfaced for scannability — no invented metrics. */
export const focusPoints = [
  {
    label: "Team",
    text: "Leads seven senior software engineers at Facile.it.",
  },
  {
    label: "Platform",
    text: "Led the redesign/rewrite and contributed to rollout across hundreds of stores.",
  },
  {
    label: "Focus",
    text: "Delivery, stakeholder alignment, and team effectiveness.",
  },
];

export type Role = {
  title: string;
  company: string;
  dates: string;
  summary?: string;
  highlights?: string[];
};

export const experience: Role[] = [
  {
    title: "Engineering Team Lead",
    company: "Facile.it",
    dates: "Jan 2023 – Present",
    summary:
      "Leads a team of 7 senior engineers on product and operational platforms for quoting, sales, and integrations in Utilities. Works across engineering, product, and business with a focus on delivery, stakeholder alignment, team effectiveness, and technical ownership.",
    highlights: [
      "Led the redesign/rewrite and contributed to rollout across hundreds of stores for the multi-channel quoting and sales stack serving Facile.it’s Utilities contact centre ecosystem and physical channels network.",
      "Drive technical analysis, architecture and design discussions, and code reviews, helping the team make pragmatic and maintainable engineering decisions.",
      "Partnered with the Engineering Director to organise the team around business and technical domains, establishing smaller groups with informal technical leads and clearer areas of ownership.",
      "Directly manage professional growth, coaching, feedback and performance, while distributing responsibilities and supporting the development of technical ownership across the team.",
      "Work closely with Product, Business and Operations stakeholders to translate business requirements into technical priorities, coordinate dependencies and support reliable delivery.",
      "Use Cline, Claude Code, Cursor and Devin in daily engineering workflows, including end-to-end feature implementation, technical exploration and code review.",
    ],
  },
  {
    title: "Backend Engineer",
    company: "Facile.it",
    dates: "Jan 2020 – Dec 2022",
    summary:
      "Worked on backend applications and services supporting Facile.it’s business platforms, contributing to systems used by internal teams and customers.",
    highlights: [
      "Developed and maintained backend applications and services using PHP and Node.js.",
      "Worked with MySQL and MongoDB, contributing to the evolution of business-critical web platforms.",
    ],
  },
  {
    title: "Backend Developer",
    company: "PromoQui",
    dates: "Apr 2019 – Jan 2020",
    summary:
      "Worked on backend services and APIs, contributing to application development and cloud infrastructure optimisation.",
    highlights: [
      "Designed and implemented GraphQL APIs and maintained Ruby on Rails applications.",
      "Worked on AWS-based cloud infrastructure and its optimisation.",
    ],
  },
  {
    title: "Freelance Software Engineer",
    company: "Independent",
    dates: "Jun 2018 – Jan 2020",
    summary:
      "Developed and maintained web applications and websites for several clients, primarily companies based in the United Kingdom.",
    highlights: [
      "Technologies: ExpressionEngine, CraftCMS, Laravel, CodeIgniter, Yii.",
    ],
  },
  {
    title: "Backend Developer",
    company: "Buzzoole Holdings LTD",
    dates: "Oct 2017 – Jun 2018",
    summary:
      "Developed web applications and backend features, working with Laravel and MongoDB.",
    highlights: [
      "Implemented application features and backend functionality using Laravel.",
      "Extracted, organised and presented data from MongoDB databases.",
      "Contributed to the analysis and planning of a migration towards a microservices-oriented architecture.",
    ],
  },
  {
    title: "Lead Developer",
    company: "Electric Putty Digital",
    dates: "Mar 2017 – Sep 2017",
    summary:
      "Designed and developed tailored web applications for non-profit organisations and UK-based clients, while contributing to the improvement of development processes and practices.",
    highlights: [
      "Technologies: Laravel, Docker, ReactJS, CodeIgniter, GraphQL, Yii2, MySQL.",
    ],
  },
  {
    title: "Web Developer",
    company: "Electric Putty Digital",
    dates: "Oct 2015 – Feb 2017",
  },
];

export const skillGroups = [
  {
    name: "Engineering leadership",
    items: [
      "People management",
      "Coaching and feedback",
      "Performance management",
      "Technical ownership",
      "Team development",
      "Hiring",
      "Stakeholder alignment",
      "Delivery management",
    ],
  },
  {
    name: "Architecture & backend",
    items: [
      "PHP",
      "Symfony",
      "Node.js",
      "Ruby on Rails",
      "REST and GraphQL APIs",
      "Microservices",
      "Distributed systems",
    ],
  },
  {
    name: "Data & messaging",
    items: ["MySQL", "MongoDB", "Elasticsearch", "RabbitMQ"],
  },
  {
    name: "Cloud & delivery",
    items: [
      "AWS",
      "Docker",
      "CI/CD",
      "DevOps practices",
      "Agile/Scrum",
      "Software development lifecycle",
    ],
  },
  {
    name: "AI-assisted development",
    items: ["Cline", "Claude Code", "Codex", "Cursor", "Devin"],
  },
];

export const education = [
  {
    title: "BSc in Computer Science",
    org: "University of Salerno",
    detail: "In progress",
  },
  {
    title: "Individual Leadership Coaching",
    org: "Tibicon — Business & Executive Coaching",
  },
  {
    title: "Leadership and Management",
    org: "Tibicon — Business & Executive Coaching",
  },
];

export const languages = [
  { name: "Italian", level: "Native" },
  { name: "English", level: "C1" },
];
