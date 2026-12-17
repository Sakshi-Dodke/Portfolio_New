/**
 * ============================================================================
 * PORTFOLIO DATA CONFIGURATION
 * ============================================================================
 * Edit ONLY this file to update your portfolio text, links, and image paths.
 * Keep your images inside: assets/images/
 * Put your resume PDF at:  assets/resume.pdf (or update profile.resumeUrl)
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  // 1. PROFILE HEADER
  profile: {
    name: "Sakshi Dodke",
    handle: "/sakshi-dodke",
    role: "Full Stack Developer", // [Replace with your target role]
    bio: [
      "Building clean, accessible web applications and scalable backend systems.",
      "Passionate about developer experience, open source, and thoughtful UI engineering."
    ],
    location: "Pune, India", // [Replace with your City, India]
    email: "sakshidodke04@gmail.com",
    resumeUrl: "assets/resume.pdf", // Place your resume.pdf inside assets/
    bannerImage: "assets/images/banner.svg", // Replace with assets/images/banner.jpg or .png
    bannerAlt: "Abstract purple gradient portfolio banner",
    profileImage: "assets/images/profile.svg", // Replace with assets/images/profile.jpg or .png
    profileAlt: "Portrait of Sakshi Dodke",
    socials: [
      {
        label: "GitHub",
        url: "https://github.com/Sakshi-Dodke",
        icon: "github"
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/sakshi-dodke", // [Replace with your LinkedIn URL]
        icon: "linkedin"
      },
      {
        label: "Twitter",
        url: "https://x.com/yourhandle", // [Optional: remove this item if not needed]
        icon: "twitter"
      },
      {
        label: "Medium",
        url: "https://medium.com/@yourhandle", // [Optional: remove this item if not needed]
        icon: "medium"
      }
    ]
  },

  // 2. EVERYDAY TOOLKIT (auto-scrolling skill pills)
  // Supported icon keys or Devicon CDN slugs: any simple text or SVG icon key
  toolkit: [
    { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
    { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
    { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
    { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
    { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
    { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" },
    { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
    { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
    { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg" },
    { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
    { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
    { name: "AWS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg" }
  ],

  // 3. GITHUB CONTRIBUTIONS
  github: {
    username: "Sakshi-Dodke", // Used to fetch your public GitHub contribution graph
    profileUrl: "https://github.com/Sakshi-Dodke"
  },

  // 4. WHERE I'VE WORKED (expandable cards)
  experience: [
    {
      company: "Acme Tech Solutions", // [Replace with Company Name]
      role: "Software Engineer Intern", // [Replace with your Role]
      type: "Internship", // "Internship" or "Full-time"
      dates: "May 2025 – Aug 2025", // [Replace with Dates]
      location: "Remote",
      expandedByDefault: true,
      bullets: [
        "Built and shipped responsive React dashboard components used by 5,000+ monthly active users.",
        "Reduced API response latency by 32% by adding Redis caching and optimizing PostgreSQL queries.",
        "Collaborated with design and product teams in weekly sprints and wrote unit tests with Jest."
      ]
    },
    {
      company: "Startup Studio", // [Replace with Company Name]
      role: "Frontend Developer Intern",
      type: "Internship",
      dates: "Dec 2024 – Feb 2025",
      location: "Pune, India",
      expandedByDefault: false,
      bullets: [
        "Implemented accessible UI flows and dark-mode theming across the core web application.",
        "Integrated REST APIs with optimistic UI updates and clean error-handling states."
      ]
    }
  ],

  // 5. EDUCATION (expandable cards)
  education: [
    {
      college: "Your University / Institute of Technology", // [Replace with your College]
      degree: "B.Tech in Computer Science & Engineering", // [Replace with your Degree]
      dates: "2022 – 2026",
      grade: "CGPA: 8.8 / 10", // [Replace with your GPA / Percentage]
      location: "Pune, India",
      expandedByDefault: true,
      highlights: [
        "Relevant coursework: Data Structures & Algorithms, Operating Systems, DBMS, Computer Networks.",
        "Finalist at Smart India Hackathon / Campus Coding League.",
        "Active member of the college developer & open-source club."
      ]
    }
  ],

  // 6. THINGS I'VE BUILT (projects grid)
  // initialVisibleCount controls how many show before clicking "View more projects"
  projectsConfig: {
    initialVisibleCount: 4,
    moreLinkText: "View more projects"
  },
  projects: [
    {
      title: "DevTrack — Issue & Sprint Tracker",
      description: "A lightweight kanban and sprint analytics web app with keyboard shortcuts and real-time updates.",
      tags: ["React", "Node.js", "PostgreSQL", "Tailwind"],
      githubUrl: "https://github.com/Sakshi-Dodke", // [Replace with repo URL]
      demoUrl: "https://sakshi-dodke.github.io/Portfolio_New/", // [Replace with live URL or leave "" to hide]
      screenshot: "assets/images/project-1.svg",
      screenshotAlt: "Screenshot of DevTrack issue and sprint tracker interface"
    },
    {
      title: "CloudNote — Markdown Knowledge Base",
      description: "Fast offline-first markdown note editor with instant full-text search, tags, and export.",
      tags: ["TypeScript", "Next.js", "IndexedDB"],
      githubUrl: "https://github.com/Sakshi-Dodke",
      demoUrl: "",
      screenshot: "assets/images/project-2.svg",
      screenshotAlt: "Screenshot of CloudNote markdown editor"
    },
    {
      title: "API Pulse — Uptime Monitor",
      description: "Automated endpoint health checker that logs response times and sends webhook alerts on downtime.",
      tags: ["Python", "FastAPI", "Docker"],
      githubUrl: "https://github.com/Sakshi-Dodke",
      demoUrl: "",
      screenshot: "assets/images/project-3.svg",
      screenshotAlt: "Screenshot of API Pulse uptime monitor dashboard"
    },
    {
      title: "Portfolio Template",
      description: "Zero-dependency, accessible single-page developer portfolio with dark/light mode and GitHub heatmap.",
      tags: ["HTML5", "CSS3", "JavaScript"],
      githubUrl: "https://github.com/Sakshi-Dodke/Portfolio_New",
      demoUrl: "https://sakshi-dodke.github.io/Portfolio_New/",
      screenshot: "assets/images/project-4.svg",
      screenshotAlt: "Screenshot of personal portfolio website"
    },
    {
      title: "SnippetVault — Code Snippet CLI",
      description: "Terminal tool to save, tag, and fuzzy-search reusable code snippets across projects.",
      tags: ["Node.js", "CLI", "SQLite"],
      githubUrl: "https://github.com/Sakshi-Dodke",
      demoUrl: "",
      screenshot: "assets/images/project-1.svg",
      screenshotAlt: "Screenshot of SnippetVault CLI tool"
    }
  ],

  // 7. ACHIEVEMENTS (photo carousel + expandable award cards)
  achievementsConfig: {
    initialVisibleCount: 2
  },
  achievements: [
    {
      title: "1st Place — National Hackathon", // [Replace with your Award]
      issuer: "TechFest 2025",
      date: "Mar 2025",
      description: "Built an AI-assisted accessibility checker in 24 hours out of 120+ participating teams.",
      photo: "assets/images/achievement-1.svg",
      photoAlt: "Winning team receiving first place trophy at TechFest 2025"
    },
    {
      title: "Open Source Contributor Spotlight",
      issuer: "Hacktoberfest / OSS Community",
      date: "Oct 2024",
      description: "Merged 6+ pull requests improving documentation, test coverage, and UI accessibility.",
      photo: "assets/images/achievement-2.svg",
      photoAlt: "Open source contributor recognition badge"
    },
    {
      title: "Dean's Merit List",
      issuer: "Computer Science Department",
      date: "2024",
      description: "Recognized among the top 5% of the cohort for academic excellence.",
      photo: "assets/images/achievement-1.svg",
      photoAlt: "Academic merit certificate"
    }
  ],

  // 8. COMMUNITY WORK (photo carousel + expandable cards)
  community: [
    {
      role: "Technical Lead", // [Replace with your Role]
      organization: "Google Developer Groups on Campus", // [Replace with Org]
      dates: "Aug 2024 – Present",
      expandedByDefault: true,
      description: [
        "Organized 5+ hands-on workshops on Web Development, Git, and Cloud fundamentals for 200+ students.",
        "Mentored first-year students during campus hackathons and project showcases."
      ],
      photo: "assets/images/community-1.svg",
      photoAlt: "Leading a web development workshop for students"
    },
    {
      role: "Volunteer Mentor",
      organization: "CodeForGood Initiative",
      dates: "Jan 2024 – Jul 2024",
      expandedByDefault: false,
      description: [
        "Conducted weekend coding sessions introducing high-school students to HTML, CSS, and Python."
      ],
      photo: "assets/images/community-2.svg",
      photoAlt: "Mentoring students during a weekend coding session"
    }
  ],

  // 9. THOUGHTS & WRITING
  // Leave this array empty ([]) to hide the Thoughts & Writing section completely.
  articles: [
    {
      title: "Designing Accessible Dark Mode Themes Without Losing Contrast",
      readTime: "4 min read",
      tags: ["CSS", "Accessibility", "UI"],
      url: "https://medium.com/", // [Replace with your article URL]
      thumbnail: "assets/images/article-1.svg",
      thumbnailAlt: "Cover illustration for article on accessible dark mode"
    },
    {
      title: "What I Learned Optimizing Slow PostgreSQL Queries in Production",
      readTime: "6 min read",
      tags: ["Backend", "PostgreSQL", "Performance"],
      url: "https://medium.com/", // [Replace with your article URL]
      thumbnail: "assets/images/article-2.svg",
      thumbnailAlt: "Cover illustration for article on PostgreSQL optimization"
    }
  ]
};
