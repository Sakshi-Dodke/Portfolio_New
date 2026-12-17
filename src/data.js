/**
 * ============================================================================
 * PORTFOLIO DATA CONFIGURATION
 * ============================================================================
 * Edit ONLY this file to update your portfolio text, links, and image paths.
 * Keep your images inside: public/assets/images/
 * Put your resume PDF at:  public/assets/resume.pdf
 * ============================================================================
 */

export const PORTFOLIO_DATA = {
  // 1. PROFILE HEADER
  profile: {
    name: "Sakshi Dodke",
    handle: "/sakshi-dodke",
    role: "Computer Engineering Graduate",
    bio: [
      "A Computer Engineering graduate with hands-on experience in Python, Java, SQL and full-stack development,",
      "with strong DSA and OOP fundamentals."
    ],
    location: "Pune, Maharashtra, India",
    email: "sakshidodke04@gmail.com",
    resumeUrl: "assets/resume.pdf",
    bannerImage: "assets/images/banner.svg", // Replace with public/assets/images/banner.jpg or .png
    bannerAlt: "Portfolio banner",
    profileImage: "assets/images/profile.svg", // Replace with public/assets/images/profile.jpg or .png
    profileAlt: "Portrait of Sakshi Dodke",
    socials: [
      {
        label: "GitHub",
        url: "https://github.com/Sakshi-Dodke",
        icon: "github"
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/sakshi-dodke",
        icon: "linkedin"
      },
      {
        label: "LeetCode",
        url: "https://leetcode.com/u/Sakshi_Dodke15",
        icon: "leetcode"
      }
    ]
  },

  // 2. EVERYDAY TOOLKIT (auto-scrolling skill pills from resume Technical Skills)
  toolkit: [
    { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
    { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" },
    { name: "C++", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg" },
    { name: "SQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuresqldatabase/azuresqldatabase-original.svg" },
    { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
    { name: "HTML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
    { name: "CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
    { name: "React.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
    { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" },
    { name: "Flask", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flask/flask-original.svg" },
    { name: "Playwright", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/playwright/playwright-original.svg" },
    { name: "LangChain" },
    { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
    { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg" },
    { name: "ChromaDB" },
    { name: "REST APIs" },
    { name: "LLMs" },
    { name: "RAG" },
    { name: "AI Agents" },
    { name: "Multi-Agent Systems" },
    { name: "Vector Databases" },
    { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
    { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" },
    { name: "JIRA", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jira/jira-original.svg" },
    { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg" }
  ],

  // 3. GITHUB CONTRIBUTIONS
  github: {
    username: "Sakshi-Dodke",
    profileUrl: "https://github.com/Sakshi-Dodke"
  },

  // 4. WHERE I'VE WORKED (most recent first)
  experience: [
    {
      company: "Anvenssa AI",
      role: "AI Engineer Intern",
      type: "Internship",
      dates: "March 2026 – September 2026",
      location: "Shivajinagar, Pune",
      expandedByDefault: true,
      bullets: [
        "Developed and debugged 5+ browser automation features for Browser Agent, an enterprise automation product, using Python and Playwright.",
        "Automated the SAP purchase order approval workflow using Python and Playwright, adding input validation, error handling, and retry logic, reducing manual effort by 70%.",
        "Implemented execution logging and performed root-cause analysis of automation failures, improving workflow success rate."
      ]
    }
  ],

  // 5. EDUCATION (most recent first)
  education: [
    {
      college: "Pimpri Chinchwad College of Engineering",
      degree: "Bachelor of Technology – Computer Engineering",
      dates: "2023 – 2026",
      grade: "CGPA: 7.98",
      location: "Pune, Maharashtra",
      expandedByDefault: true,
      highlights: []
    },
    {
      college: "Bharati Vidyapeeth Institute of Technology",
      degree: "Diploma – Computer Technology",
      dates: "2020 – 2023",
      grade: "Percentage: 89.49%",
      location: "Kharghar, Navi Mumbai",
      expandedByDefault: false,
      highlights: []
    }
  ],

  // 6. THINGS I'VE BUILT (most recent first)
  projectsConfig: {
    initialVisibleCount: 4,
    moreLinkText: "View more projects"
  },
  projects: [
    {
      title: "Multimodal Summarization System",
      description:
        "Built a multimodal summarization system for text, images, and videos using Python and 5 specialized agents in a modular architecture. Applied Monte Carlo Tree Search to evaluate and select the best candidate summary.",
      tags: ["Python", "Multi-Agent Systems", "MCTS"],
      githubUrl: "", // Add repository URL when available
      demoUrl: "",
      screenshot: "assets/images/project-1.svg", // Replace with public/assets/images/project-1.png
      screenshotAlt: "Multimodal Summarization System preview"
    },
    {
      title: "RAG Chatbot",
      description:
        "Built a document-based question answering application using Python, LangChain, and ChromaDB with embedding-based retrieval. Tested retrieval relevance on 10 sample queries and tuned chunking to improve answer accuracy.",
      tags: ["Python", "LangChain", "ChromaDB", "RAG"],
      githubUrl: "", // Add repository URL when available
      demoUrl: "",
      screenshot: "assets/images/project-2.svg", // Replace with public/assets/images/project-2.png
      screenshotAlt: "RAG Chatbot preview"
    },
    {
      title: "Digital Bookshelf",
      description:
        "Developed a full-stack digital library application using React and MySQL with 5 features, including book management, voice navigation, and text-to-speech. Implemented user authentication, PDF uploads, and an admin dashboard.",
      tags: ["React", "MySQL", "Full-Stack"],
      githubUrl: "", // Add repository URL when available
      demoUrl: "",
      screenshot: "assets/images/project-3.svg", // Replace with public/assets/images/project-3.png
      screenshotAlt: "Digital Bookshelf preview"
    }
  ],

  // 7. ACHIEVEMENTS (awards, hackathons, certifications)
  achievementsConfig: {
    initialVisibleCount: 2
  },
  achievements: [
    {
      title: "Top 25 Teams — All India Women Tech Hackathon 2025",
      issuer: "All India Women Tech Hackathon",
      date: "2025",
      description: "Ranked in the Top 25 teams at the All India Women Tech Hackathon 2025.",
      photo: "assets/images/achievement-1.svg", // Replace with public/assets/images/achievement-1.jpg
      photoAlt: "All India Women Tech Hackathon 2025"
    },
    {
      title: "Amazon ML Summer School 2025",
      issuer: "Amazon",
      date: "2025",
      description: "Certification — Amazon ML Summer School 2025.",
      photo: "assets/images/achievement-2.svg", // Replace with public/assets/images/achievement-2.jpg
      photoAlt: "Amazon ML Summer School 2025 certification"
    },
    {
      title: "Complete Java Megacourse",
      issuer: "Udemy",
      date: "",
      description: "Certification — Complete Java Megacourse on Udemy.",
      photo: "",
      photoAlt: ""
    },
    {
      title: "Data Structures and Algorithms",
      issuer: "Udemy",
      date: "",
      description: "Certification — Data Structures and Algorithms on Udemy.",
      photo: "",
      photoAlt: ""
    }
  ],

  // 8. COMMUNITY WORK
  community: [
    {
      role: "Team Lead",
      organization: "ACM-W Student Chapter",
      dates: "",
      expandedByDefault: true,
      description: [
        "Led a 15-member team at ACM-W Student Chapter, organizing 3+ workshops and events with 100+ participants."
      ],
      photo: "assets/images/community-1.svg", // Replace with public/assets/images/community-1.jpg
      photoAlt: "ACM-W Student Chapter workshops and events"
    }
  ],

  // 9. THOUGHTS & WRITING (hidden automatically when empty)
  articles: []
};
