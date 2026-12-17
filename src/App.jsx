import { useEffect, useState } from "react";
import { PORTFOLIO_DATA } from "./data";
import ProfileHeader from "./components/ProfileHeader";
import Toolkit from "./components/Toolkit";
import GithubContributions from "./components/GithubContributions";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import Community from "./components/Community";
import Writing from "./components/Writing";
import Footer from "./components/Footer";

function getInitialTheme() {
  try {
    const saved = localStorage.getItem("portfolio-theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // ignore storage errors
  }
  return "dark";
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "light" ? "#f7f5fc" : "#0b0912");
    }
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    document.title = `${PORTFOLIO_DATA.profile.name} — ${PORTFOLIO_DATA.profile.role}`;
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <main id="main-content" className="container">
        <ProfileHeader
          profile={PORTFOLIO_DATA.profile}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
        <Toolkit items={PORTFOLIO_DATA.toolkit} />
        <GithubContributions github={PORTFOLIO_DATA.github} />
        <Experience items={PORTFOLIO_DATA.experience} />
        <Education items={PORTFOLIO_DATA.education} />
        <Projects
          items={PORTFOLIO_DATA.projects}
          config={PORTFOLIO_DATA.projectsConfig}
        />
        <Achievements
          items={PORTFOLIO_DATA.achievements}
          config={PORTFOLIO_DATA.achievementsConfig}
        />
        <Community items={PORTFOLIO_DATA.community} />
        <Writing items={PORTFOLIO_DATA.articles} />
        <Footer name={PORTFOLIO_DATA.profile.name} />
      </main>
    </>
  );
}
