/**
 * ============================================================================
 * PORTFOLIO APPLICATION SCRIPT
 * Reads all content from window.PORTFOLIO_DATA (defined in data.js)
 * ============================================================================
 */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  // Small DOM helper
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  // Inline SVG icons for social pills & UI controls
  const ICONS = {
    github:
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.27 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5A2.48 2.48 0 0 0 2.5 6a2.48 2.48 0 0 0 2.48 2.5A2.48 2.48 0 0 0 7.46 6a2.48 2.48 0 0 0-2.48-2.5zM2.8 9.8h4.36V21H2.8V9.8zm7.1 0h4.18v1.53h.06c.58-1.1 2-2.26 4.12-2.26 4.41 0 5.22 2.9 5.22 6.67V21h-4.36v-4.65c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46V21H9.9V9.8z"/></svg>',
    twitter:
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
    medium:
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12zm7.42 0c0 3.54-1.51 6.42-3.38 6.42s-3.39-2.88-3.39-6.42 1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/></svg>',
    external:
      '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
    chevronDown:
      '<svg class="chevron" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>',
    chevronLeft:
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>',
    chevronRight:
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>'
  };

  /* --------------------------------------------------------------------------
     THEME TOGGLE
     -------------------------------------------------------------------------- */
  function initThemeToggle() {
    const btn = document.getElementById("theme-toggle");
    const metaTheme = document.querySelector('meta[name="theme-color"]');

    function syncThemeUI(theme) {
      const isLight = theme === "light";
      btn.setAttribute("aria-pressed", String(isLight));
      btn.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
      if (metaTheme) {
        metaTheme.setAttribute("content", isLight ? "#f7f5fc" : "#0b0912");
      }
    }

    const current = document.documentElement.getAttribute("data-theme") || "dark";
    syncThemeUI(current);

    btn.addEventListener("click", () => {
      const next =
        document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      syncThemeUI(next);
      try {
        localStorage.setItem("portfolio-theme", next);
      } catch (e) {}
    });
  }

  /* --------------------------------------------------------------------------
     1. PROFILE HEADER
     -------------------------------------------------------------------------- */
  function renderProfile() {
    const p = data.profile;
    document.title = `${p.name} — ${p.role}`;

    const bannerImg = document.getElementById("banner-img");
    bannerImg.src = p.bannerImage;
    bannerImg.alt = p.bannerAlt || `${p.name} banner`;

    const profileImg = document.getElementById("profile-img");
    profileImg.src = p.profileImage;
    profileImg.alt = p.profileAlt || p.name;

    document.getElementById("profile-name").textContent = p.name;
    document.getElementById("profile-handle").textContent = p.handle || "";
    document.getElementById("profile-role").textContent = p.role;

    const bioEl = document.getElementById("profile-bio");
    if (Array.isArray(p.bio)) {
      p.bio.forEach((line, idx) => {
        if (idx > 0) bioEl.appendChild(document.createElement("br"));
        bioEl.appendChild(document.createTextNode(line));
      });
    } else {
      bioEl.textContent = p.bio || "";
    }

    const resumeBtn = document.getElementById("resume-btn");
    if (p.resumeUrl) {
      resumeBtn.href = p.resumeUrl;
    } else {
      resumeBtn.hidden = true;
    }

    document.getElementById("mail-btn").href = `mailto:${p.email}`;
    document.getElementById("profile-location").textContent = p.location;

    const socialsWrap = document.getElementById("profile-socials");
    (p.socials || []).forEach((s) => {
      if (!s.url) return;
      const a = el("a", "social-pill");
      a.href = s.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.innerHTML = ICONS[s.icon] || ICONS.external;
      a.appendChild(el("span", "", s.label));
      socialsWrap.appendChild(a);
    });
  }

  /* --------------------------------------------------------------------------
     2. EVERYDAY TOOLKIT (Infinite Marquee)
     -------------------------------------------------------------------------- */
  function renderToolkit() {
    const track = document.getElementById("toolkit-track");
    const items = data.toolkit || [];

    function buildBatch(isDuplicate) {
      const frag = document.createDocumentFragment();
      items.forEach((tool) => {
        const pill = el("div", "tool-pill");
        if (isDuplicate) pill.setAttribute("aria-hidden", "true");
        if (tool.icon) {
          const img = document.createElement("img");
          img.src = tool.icon;
          img.alt = "";
          img.width = 17;
          img.height = 17;
          img.loading = "lazy";
          img.decoding = "async";
          pill.appendChild(img);
        }
        pill.appendChild(el("span", "", tool.name));
        frag.appendChild(pill);
      });
      return frag;
    }

    track.appendChild(buildBatch(false));
    track.appendChild(buildBatch(true));
  }

  /* --------------------------------------------------------------------------
     3. GITHUB CONTRIBUTIONS HEATMAP
     -------------------------------------------------------------------------- */
  async function renderGitHubHeatmap() {
    const gh = data.github;
    const grid = document.getElementById("github-heatmap");
    const totalEl = document.getElementById("github-total");
    const profileLink = document.getElementById("github-profile-link");

    profileLink.href = gh.profileUrl || `https://github.com/${gh.username}`;
    profileLink.textContent = `@${gh.username}`;

    function drawCells(contributions, totalText) {
      grid.innerHTML = "";
      const frag = document.createDocumentFragment();
      contributions.forEach((day) => {
        const cell = el("div", `heat-cell level-${day.level}`);
        if (day.date) {
          cell.title = `${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}`;
        }
        frag.appendChild(cell);
      });
      grid.appendChild(frag);
      totalEl.textContent = totalText;
    }

    try {
      const res = await fetch(
        `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(gh.username)}?y=last`
      );
      if (!res.ok) throw new Error("GitHub contributions fetch failed");
      const json = await res.json();
      const contributions = (json.contributions || []).slice(-371); // ~53 weeks
      const total =
        json.total && typeof json.total.lastYear === "number"
          ? `${json.total.lastYear.toLocaleString()} contributions in the last year`
          : "Recent GitHub contributions";
      drawCells(contributions, total);
    } catch (err) {
      // Graceful fallback placeholder grid if offline or API unavailable
      const fallback = Array.from({ length: 364 }, (_, i) => ({
        level: (i * 7 + (i % 5)) % 5 === 0 ? ((i % 4) + 1) : 0,
        count: 0,
        date: ""
      }));
      drawCells(fallback, `View live contributions on github.com/${gh.username}`);
    }
  }

  /* --------------------------------------------------------------------------
     REUSABLE EXPANDABLE CARD BUILDER
     -------------------------------------------------------------------------- */
  function createExpandableCard({ title, badge, subtitle, meta, bullets, expandedByDefault }) {
    const card = el("article", "item-card");
    const trigger = el("button", "item-trigger");
    trigger.type = "button";
    trigger.setAttribute("aria-expanded", String(Boolean(expandedByDefault)));

    const main = el("div", "item-main");
    const titleRow = el("div", "item-title-row");
    titleRow.appendChild(el("h3", "item-title", title));
    if (badge) titleRow.appendChild(el("span", "badge", badge));
    main.appendChild(titleRow);

    if (subtitle) main.appendChild(el("p", "item-subtitle", subtitle));
    if (meta) main.appendChild(el("p", "item-meta", meta));

    trigger.appendChild(main);
    trigger.insertAdjacentHTML("beforeend", ICONS.chevronDown);

    const panel = el("div", "item-panel");
    if (!expandedByDefault) panel.hidden = true;

    const ul = el("ul", "bullet-list");
    (bullets || []).forEach((b) => {
      ul.appendChild(el("li", "", b));
    });
    panel.appendChild(ul);

    trigger.addEventListener("click", () => {
      const next = trigger.getAttribute("aria-expanded") !== "true";
      trigger.setAttribute("aria-expanded", String(next));
      panel.hidden = !next;
    });

    card.appendChild(trigger);
    card.appendChild(panel);
    return card;
  }

  /* --------------------------------------------------------------------------
     4. WHERE I'VE WORKED
     -------------------------------------------------------------------------- */
  function renderExperience() {
    const container = document.getElementById("experience-list");
    (data.experience || []).forEach((job) => {
      container.appendChild(
        createExpandableCard({
          title: job.role,
          badge: job.type,
          subtitle: job.company,
          meta: [job.dates, job.location].filter(Boolean).join(" • "),
          bullets: job.bullets,
          expandedByDefault: job.expandedByDefault
        })
      );
    });
  }

  /* --------------------------------------------------------------------------
     5. EDUCATION
     -------------------------------------------------------------------------- */
  function renderEducation() {
    const container = document.getElementById("education-list");
    (data.education || []).forEach((edu) => {
      container.appendChild(
        createExpandableCard({
          title: edu.college,
          badge: edu.grade,
          subtitle: edu.degree,
          meta: [edu.dates, edu.location].filter(Boolean).join(" • "),
          bullets: edu.highlights,
          expandedByDefault: edu.expandedByDefault
        })
      );
    });
  }

  /* --------------------------------------------------------------------------
     6. THINGS I'VE BUILT (Projects)
     -------------------------------------------------------------------------- */
  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    const moreWrap = document.getElementById("projects-more-wrap");
    const moreBtn = document.getElementById("projects-more-btn");

    const projects = data.projects || [];
    const initialCount = (data.projectsConfig && data.projectsConfig.initialVisibleCount) || 4;
    let expanded = false;

    function draw() {
      grid.innerHTML = "";
      const visible = expanded ? projects : projects.slice(0, initialCount);

      visible.forEach((proj) => {
        const card = el("article", "project-card");

        const img = document.createElement("img");
        img.className = "project-thumb";
        img.src = proj.screenshot;
        img.alt = proj.screenshotAlt || proj.title;
        img.loading = "lazy";
        img.decoding = "async";
        img.width = 800;
        img.height = 450;
        card.appendChild(img);

        const body = el("div", "project-body");
        body.appendChild(el("h3", "project-title", proj.title));
        body.appendChild(el("p", "project-desc", proj.description));

        if (proj.tags && proj.tags.length) {
          const tagRow = el("div", "tag-row");
          proj.tags.forEach((t) => tagRow.appendChild(el("span", "tag", t)));
          body.appendChild(tagRow);
        }

        const links = el("div", "project-links");
        if (proj.githubUrl) {
          const ghLink = el("a", "project-link");
          ghLink.href = proj.githubUrl;
          ghLink.target = "_blank";
          ghLink.rel = "noopener noreferrer";
          ghLink.innerHTML = ICONS.github;
          ghLink.appendChild(el("span", "", "GitHub"));
          links.appendChild(ghLink);
        }
        if (proj.demoUrl) {
          const demoLink = el("a", "project-link");
          demoLink.href = proj.demoUrl;
          demoLink.target = "_blank";
          demoLink.rel = "noopener noreferrer";
          demoLink.innerHTML = ICONS.external;
          demoLink.appendChild(el("span", "", "Live Demo"));
          links.appendChild(demoLink);
        }

        body.appendChild(links);
        card.appendChild(body);
        grid.appendChild(card);
      });

      if (projects.length > initialCount) {
        moreWrap.hidden = false;
        moreBtn.textContent = expanded
          ? "Show fewer projects"
          : (data.projectsConfig && data.projectsConfig.moreLinkText) || "View more projects";
      }
    }

    moreBtn.addEventListener("click", () => {
      expanded = !expanded;
      draw();
    });

    draw();
  }

  /* --------------------------------------------------------------------------
     REUSABLE PHOTO CAROUSEL
     -------------------------------------------------------------------------- */
  function renderCarousel(containerId, slides) {
    const container = document.getElementById(containerId);
    const validSlides = (slides || []).filter((s) => s.photo);
    if (!validSlides.length) {
      container.hidden = true;
      return;
    }

    let index = 0;

    const stage = el("div", "carousel-stage");
    stage.tabIndex = 0;

    const img = document.createElement("img");
    img.className = "carousel-img";
    img.loading = "lazy";
    img.decoding = "async";
    img.width = 800;
    img.height = 450;

    const caption = el("div", "carousel-caption");
    const prevBtn = el("button", "carousel-btn carousel-prev");
    prevBtn.type = "button";
    prevBtn.setAttribute("aria-label", "Previous photo");
    prevBtn.innerHTML = ICONS.chevronLeft;

    const nextBtn = el("button", "carousel-btn carousel-next");
    nextBtn.type = "button";
    nextBtn.setAttribute("aria-label", "Next photo");
    nextBtn.innerHTML = ICONS.chevronRight;

    stage.appendChild(img);
    stage.appendChild(caption);
    if (validSlides.length > 1) {
      stage.appendChild(prevBtn);
      stage.appendChild(nextBtn);
    }

    const dotsWrap = el("div", "carousel-dots");
    const dotButtons = validSlides.map((_, i) => {
      const dot = el("button", "carousel-dot");
      dot.type = "button";
      dot.setAttribute("aria-label", `Photo ${i + 1} of ${validSlides.length}`);
      dot.addEventListener("click", () => {
        index = i;
        update();
      });
      dotsWrap.appendChild(dot);
      return dot;
    });

    function update() {
      const slide = validSlides[index];
      img.src = slide.photo;
      img.alt = slide.alt || slide.caption || "";
      caption.textContent = slide.caption || "";
      caption.hidden = !slide.caption;
      dotButtons.forEach((dot, i) => {
        dot.setAttribute("aria-current", i === index ? "true" : "false");
      });
    }

    prevBtn.addEventListener("click", () => {
      index = (index - 1 + validSlides.length) % validSlides.length;
      update();
    });

    nextBtn.addEventListener("click", () => {
      index = (index + 1) % validSlides.length;
      update();
    });

    stage.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") prevBtn.click();
      if (e.key === "ArrowRight") nextBtn.click();
    });

    container.appendChild(stage);
    if (validSlides.length > 1) container.appendChild(dotsWrap);
    update();
  }

  /* --------------------------------------------------------------------------
     7. ACHIEVEMENTS
     -------------------------------------------------------------------------- */
  function renderAchievements() {
    const items = data.achievements || [];
    renderCarousel(
      "achievements-carousel",
      items.map((a) => ({ photo: a.photo, alt: a.photoAlt, caption: a.title }))
    );

    const list = document.getElementById("achievements-list");
    const moreWrap = document.getElementById("achievements-more-wrap");
    const moreBtn = document.getElementById("achievements-more-btn");
    const initialCount =
      (data.achievementsConfig && data.achievementsConfig.initialVisibleCount) || 2;
    let expanded = false;

    function draw() {
      list.innerHTML = "";
      const visible = expanded ? items : items.slice(0, initialCount);

      visible.forEach((item) => {
        const card = el("article", "item-card award-card");
        const titleRow = el("div", "item-title-row");
        titleRow.appendChild(el("h3", "item-title", item.title));
        if (item.date) titleRow.appendChild(el("span", "badge", item.date));
        card.appendChild(titleRow);

        if (item.issuer) card.appendChild(el("p", "item-subtitle", item.issuer));
        if (item.description) card.appendChild(el("p", "award-desc", item.description));
        list.appendChild(card);
      });

      if (items.length > initialCount) {
        moreWrap.hidden = false;
        moreBtn.textContent = expanded ? "Show fewer" : "View more";
      }
    }

    moreBtn.addEventListener("click", () => {
      expanded = !expanded;
      draw();
    });

    draw();
  }

  /* --------------------------------------------------------------------------
     8. COMMUNITY WORK
     -------------------------------------------------------------------------- */
  function renderCommunity() {
    const items = data.community || [];
    renderCarousel(
      "community-carousel",
      items.map((c) => ({
        photo: c.photo,
        alt: c.photoAlt,
        caption: `${c.role} — ${c.organization}`
      }))
    );

    const list = document.getElementById("community-list");
    items.forEach((item) => {
      list.appendChild(
        createExpandableCard({
          title: item.role,
          subtitle: item.organization,
          meta: item.dates,
          bullets: item.description,
          expandedByDefault: item.expandedByDefault
        })
      );
    });
  }

  /* --------------------------------------------------------------------------
     9. THOUGHTS & WRITING (Only rendered if articles exist)
     -------------------------------------------------------------------------- */
  function renderArticles() {
    const articles = data.articles || [];
    const section = document.getElementById("writing");
    if (!articles.length) {
      section.hidden = true;
      return;
    }

    section.hidden = false;
    const list = document.getElementById("articles-list");

    articles.forEach((art) => {
      const link = el("a", "article-card");
      link.href = art.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      if (art.thumbnail) {
        const img = document.createElement("img");
        img.className = "article-thumb";
        img.src = art.thumbnail;
        img.alt = art.thumbnailAlt || art.title;
        img.loading = "lazy";
        img.decoding = "async";
        img.width = 400;
        img.height = 260;
        link.appendChild(img);
      }

      const body = el("div", "article-body");
      body.appendChild(el("h3", "article-title", art.title));
      if (art.readTime) body.appendChild(el("div", "article-meta", art.readTime));

      if (art.tags && art.tags.length) {
        const tagRow = el("div", "tag-row");
        art.tags.forEach((t) => tagRow.appendChild(el("span", "tag", t)));
        body.appendChild(tagRow);
      }

      link.appendChild(body);
      list.appendChild(link);
    });
  }

  /* --------------------------------------------------------------------------
     BOOT
     -------------------------------------------------------------------------- */
  initThemeToggle();
  renderProfile();
  renderToolkit();
  renderGitHubHeatmap();
  renderExperience();
  renderEducation();
  renderProjects();
  renderAchievements();
  renderCommunity();
  renderArticles();
})();
