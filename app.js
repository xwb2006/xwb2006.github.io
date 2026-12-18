(() => {
  const DATA = window.SITE_DATA;
  if (!DATA) return;

  const STORAGE_LANG = "xwb_site_lang";
  const STORAGE_THEME = "xwb_site_theme";

  let currentLang = localStorage.getItem(STORAGE_LANG) || DATA.meta.defaultLang || "en";
  if (currentLang !== "en" && currentLang !== "zh") currentLang = "en";

  let currentFilter = "all";
  let newsExpanded = false;
  const NEWS_COLLAPSED_COUNT = 5;

  const ICONS = {
    sun: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    moon: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    university: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
    lab: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6m-5 0v6l-4.5 8A2 2 0 0 0 7.2 20h9.6a2 2 0 0 0 1.7-3L14 9V3"/></svg>`,
    pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.54 2.87 8.39 6.84 9.75.5.09.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.35 1.12 2.92.85.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.36 9.36 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2z"/></svg>`,
    scholar: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z"/></svg>`,
    orcid: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zM8.6 17H7.2V9.3h1.4zm-.7-8.9a.9.9 0 1 1 .9-.9.9.9 0 0 1-.9.9zm8.4 5c0 2.4-1.6 3.9-4.1 3.9H10V9.3h2.3c2.5 0 4 1.4 4 3.8zm-1.4 0c0-1.6-.9-2.6-2.7-2.6h-.8v5.2h.8c1.8 0 2.7-1 2.7-2.6z"/></svg>`,
    portfolio: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
    cv: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`
  };

  function t(obj) {
    if (obj == null) return "";
    if (typeof obj === "string") return obj;
    return obj[currentLang] ?? obj.en ?? obj.zh ?? "";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* Toast */
  let toastTimer = null;
  function showToast(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(successMsg);
    }
  }

  /* Theme Management */
  function initTheme() {
    const saved = localStorage.getItem(STORAGE_THEME);
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = saved || (prefersDark ? "dark" : "light");
    applyTheme(theme);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_THEME, theme);
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.innerHTML = theme === "dark" ? ICONS.sun : ICONS.moon;
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    }
  }

  /* Renderers */
  function renderNav() {
    document.getElementById("brand-name").textContent = t(DATA.profile.name);
    const navEl = document.getElementById("nav-links");
    const keys = ["about", "news", "research", "publications", "education", "honors", "skills", "activities"];
    navEl.innerHTML = keys
      .map((key) => `<a class="nav-link" href="#${key}" data-section="${key}">${escapeHtml(t(DATA.ui.nav[key]))}</a>`)
      .join("");

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === currentLang);
    });

    document.querySelectorAll("[data-heading]").forEach((el) => {
      const key = el.dataset.heading;
      if (DATA.ui.headings[key]) {
        el.textContent = t(DATA.ui.headings[key]);
      }
    });
  }

  function renderProfile() {
    const p = DATA.profile;
    const linksHtml = (p.links || [])
      .filter((l) => l.url)
      .map(
        (l) => `
        <a class="social-pill" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">
          ${ICONS[l.icon] || ""}
          <span>${escapeHtml(t(l.label))}</span>
        </a>`
      )
      .join("");

    document.getElementById("profile-card").innerHTML = `
      <div class="avatar-wrap">
        <img class="avatar-img" src="${escapeHtml(p.avatar)}" alt="${escapeHtml(t(p.name))}" />
      </div>

      <div class="profile-identity">
        <h1>${escapeHtml(t(p.name))}</h1>
        <div class="profile-alt-name">${escapeHtml(t(p.altName))}</div>
      </div>

      <div class="profile-meta">
        <div class="profile-meta-line">
          ${ICONS.university}
          <span><strong>${escapeHtml(t(p.affiliation))}</strong><br/>${escapeHtml(t(p.role))}</span>
        </div>
        <div class="profile-meta-line">
          ${ICONS.lab}
          <span>${escapeHtml(t(p.lab))}</span>
        </div>
        <div class="profile-meta-line">
          ${ICONS.pin}
          <span>${escapeHtml(t(p.location))}</span>
        </div>
      </div>

      <p class="seeking-note">${escapeHtml(t(p.seeking))}</p>

      <div class="contact-actions">
        <button type="button" class="email-chip" id="copy-email-btn" title="${escapeHtml(t(DATA.ui.buttons.copyEmail))}">
          <span>${escapeHtml(p.email)}</span>
          ${ICONS.copy}
        </button>
        <div class="social-row">
          <a class="social-pill" href="mailto:${escapeHtml(p.email)}">
            ${ICONS.mail}
            <span>Email</span>
          </a>
          ${linksHtml}
        </div>
      </div>
    `;

    const emailBtn = document.getElementById("copy-email-btn");
    if (emailBtn) {
      emailBtn.addEventListener("click", () => {
        copyText(p.email, t(DATA.ui.buttons.emailCopied));
      });
    }
  }

  function renderAbout() {
    const paragraphs = DATA.about.paragraphs[currentLang] || DATA.about.paragraphs.en;
    document.getElementById("about-body").innerHTML = paragraphs.map((p) => `<p>${p}</p>`).join("");

    document.getElementById("interests-list").innerHTML = DATA.about.interests
      .map((item) => `<span class="tag tag-accent">${escapeHtml(t(item))}</span>`)
      .join("");
  }

  function renderNews() {
    const listEl = document.getElementById("news-list");
    const toggleBtn = document.getElementById("news-toggle");
    const items = DATA.news || [];
    const visible = newsExpanded ? items : items.slice(0, NEWS_COLLAPSED_COUNT);

    listEl.innerHTML = visible
      .map(
        (n) => `
        <li class="news-item">
          <span class="news-date">${escapeHtml(n.date)}</span>
          <span class="news-text">${t(n)}</span>
        </li>`
      )
      .join("");

    if (items.length > NEWS_COLLAPSED_COUNT) {
      toggleBtn.hidden = false;
      toggleBtn.textContent = newsExpanded
        ? t(DATA.ui.buttons.showLessNews)
        : `${t(DATA.ui.buttons.showAllNews)} (${items.length})`;
    } else {
      toggleBtn.hidden = true;
    }
  }

  function renderResearch() {
    const filtersEl = document.getElementById("research-filters");
    const listEl = document.getElementById("research-list");

    filtersEl.innerHTML = DATA.research.categories
      .map(
        (cat) => `
        <button type="button" class="filter-btn ${cat.id === currentFilter ? "active" : ""}" data-filter="${cat.id}" role="tab" aria-selected="${cat.id === currentFilter}">
          ${escapeHtml(t(cat.label))}
        </button>`
      )
      .join("");

    filtersEl.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentFilter = btn.dataset.filter;
        renderResearch();
      });
    });

    const filtered = DATA.research.items.filter(
      (item) => currentFilter === "all" || item.category === currentFilter
    );

    listEl.innerHTML = filtered
      .map((item) => {
        const metricsHtml = (item.metrics || [])
          .map((m) => `<span class="metric-chip">${escapeHtml(t(m))}</span>`)
          .join("");

        const tracksHtml = (item.tracks || [])
          .map(
            (tr) => `
            <div class="track-item">
              <div class="track-name">${escapeHtml(t(tr.name))}</div>
              <p class="track-desc">${escapeHtml(t(tr.desc))}</p>
            </div>`
          )
          .join("");

        const tagsHtml = (item.tags || [])
          .map((tag) => `<span class="mini-tag">${escapeHtml(tag)}</span>`)
          .join("");

        return `
          <article class="card">
            <div class="card-top">
              <span class="card-org">${escapeHtml(t(item.org))}</span>
              <span class="card-period">${escapeHtml(t(item.period))}</span>
            </div>
            <div class="card-title-row">
              <h3 class="card-title">${escapeHtml(t(item.title))}</h3>
              <span class="role-badge">${escapeHtml(t(item.role))} · ${escapeHtml(t(item.badge))}</span>
            </div>
            ${metricsHtml ? `<div class="metric-row">${metricsHtml}</div>` : ""}
            <div class="track-list">${tracksHtml}</div>
            ${tagsHtml ? `<div class="card-tags">${tagsHtml}</div>` : ""}
          </article>
        `;
      })
      .join("");
  }

  function formatAuthors(authors) {
    const highlights = new Set(DATA.publications.highlightAuthors || []);
    return authors
      .map((a) => (highlights.has(a) ? `<strong>${escapeHtml(a)}</strong>` : escapeHtml(a)))
      .join(", ");
  }

  function renderPublications() {
    const listEl = document.getElementById("publications-list");
    const items = DATA.publications.items || [];

    if (items.length === 0) {
      const notice = DATA.publications.emptyNotice;
      listEl.innerHTML = `
        <div class="pub-empty">
          <div class="pub-empty-title">${escapeHtml(t(notice.title))}</div>
          <p class="pub-empty-desc">${escapeHtml(t(notice.desc))}</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = items
      .map((pub) => {
        const linkButtons = [];
        const linkMap = ["paper", "arxiv", "code", "project", "slides"];
        linkMap.forEach((key) => {
          if (pub.links && pub.links[key]) {
            linkButtons.push(
              `<a class="pub-btn" href="${escapeHtml(pub.links[key])}" target="_blank" rel="noopener noreferrer">${escapeHtml(t(DATA.ui.buttons[key]))}</a>`
            );
          }
        });

        if (pub.abstract && t(pub.abstract)) {
          linkButtons.push(
            `<button type="button" class="pub-btn" data-toggle="abs-${escapeHtml(pub.id)}">${escapeHtml(t(DATA.ui.buttons.abstract))}</button>`
          );
        }

        if (pub.bibtex) {
          linkButtons.push(
            `<button type="button" class="pub-btn" data-toggle="bib-${escapeHtml(pub.id)}">${escapeHtml(t(DATA.ui.buttons.bibtex))}</button>`
          );
        }

        return `
          <article class="pub-card">
            <div class="pub-header">
              ${pub.venueTag ? `<span class="venue-badge">${escapeHtml(pub.venueTag)}</span>` : ""}
            </div>
            <h3 class="pub-title">${escapeHtml(pub.title)}</h3>
            <div class="pub-authors">${formatAuthors(pub.authors || [])}</div>
            <div class="pub-venue-full">${escapeHtml(t(pub.venue))}</div>
            <div class="pub-actions">${linkButtons.join("")}</div>

            ${
              pub.abstract && t(pub.abstract)
                ? `<div class="pub-collapse" id="abs-${escapeHtml(pub.id)}" hidden>${escapeHtml(t(pub.abstract))}</div>`
                : ""
            }

            ${
              pub.bibtex
                ? `
                <div class="pub-collapse bibtex-wrap" id="bib-${escapeHtml(pub.id)}" hidden>
                  <pre class="bibtex-code">${escapeHtml(pub.bibtex)}</pre>
                  <button type="button" class="copy-bib-btn" data-copy-bib="${escapeHtml(pub.id)}">
                    ${escapeHtml(t(DATA.ui.buttons.copyBibtex))}
                  </button>
                </div>`
                : ""
            }
          </article>
        `;
      })
      .join("");

    listEl.querySelectorAll("[data-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.dataset.toggle);
        if (target) target.hidden = !target.hidden;
      });
    });

    listEl.querySelectorAll("[data-copy-bib]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pub = items.find((p) => p.id === btn.dataset.copyBib);
        if (pub?.bibtex) {
          copyText(pub.bibtex, t(DATA.ui.buttons.bibtexCopied));
        }
      });
    });
  }

  function renderEducation() {
    document.getElementById("education-list").innerHTML = DATA.education
      .map(
        (ed) => `
        <article class="edu-card">
          <div class="edu-top">
            <h3 class="edu-school">${escapeHtml(t(ed.school))}</h3>
            <span class="card-period">${escapeHtml(ed.period)} · ${escapeHtml(t(ed.location))}</span>
          </div>
          <div class="edu-degree">${escapeHtml(t(ed.degree))}</div>
          ${ed.gpa ? `<div class="edu-gpa">${escapeHtml(t(ed.gpa))}</div>` : ""}
          <div class="edu-courses">
            <div class="sub-label">${escapeHtml(t(ed.coursesLabel))}</div>
            <div class="tag-list">
              ${ed.courses.map((c) => `<span class="tag">${escapeHtml(t(c))}</span>`).join("")}
            </div>
          </div>
        </article>`
      )
      .join("");
  }

  function renderHonors() {
    document.getElementById("honors-list").innerHTML = DATA.honors
      .map(
        (h) => `
        <div class="honor-row">
          <span class="honor-year">${escapeHtml(h.year)}</span>
          <span class="honor-cat">${escapeHtml(t(h.category))}</span>
          <div class="honor-content">
            <div class="honor-main-title">${escapeHtml(t(h.title))}</div>
            <div class="honor-org">${escapeHtml(t(h.org))}</div>
          </div>
        </div>`
      )
      .join("");
  }

  function renderSkills() {
    document.getElementById("skills-list").innerHTML = DATA.skills
      .map(
        (sk) => `
        <article class="skill-card">
          <h3 class="skill-title">${escapeHtml(t(sk.title))}</h3>
          <p class="skill-summary">${escapeHtml(t(sk.summary))}</p>
          <div class="tag-list">
            ${sk.tags.map((tag) => `<span class="mini-tag">${escapeHtml(tag)}</span>`).join("")}
          </div>
        </article>`
      )
      .join("");
  }

  function renderActivities() {
    document.getElementById("activities-list").innerHTML = DATA.activities
      .map(
        (act) => `
        <article class="card">
          <div class="card-top">
            <span class="card-org">${escapeHtml(t(act.org))}</span>
            <span class="card-period">${escapeHtml(t(act.period))}</span>
          </div>
          <div class="card-title-row">
            <h3 class="card-title">${escapeHtml(t(act.role))}</h3>
          </div>
          <ul class="activity-bullets">
            ${(act.bullets[currentLang] || act.bullets.en)
              .map((b) => `<li>${escapeHtml(b)}</li>`)
              .join("")}
          </ul>
        </article>`
      )
      .join("");
  }

  function renderFooter() {
    const year = new Date().getFullYear();
    document.getElementById("footer-copy").textContent = `© ${year} ${t(DATA.profile.name)} · ${t(DATA.ui.footer)}`;
    document.getElementById("footer-updated").textContent =
      currentLang === "zh"
        ? `最后更新：${t(DATA.meta.lastUpdated)}`
        : `Last updated: ${t(DATA.meta.lastUpdated)}`;
  }

  function updateDocumentMeta() {
    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
    document.title =
      currentLang === "zh"
        ? `${DATA.profile.name.zh} · 学术主页`
        : `${DATA.profile.name.en} (${DATA.profile.name.zh}) · Academic Homepage`;
  }

  function renderAll() {
    updateDocumentMeta();
    renderNav();
    renderProfile();
    renderAbout();
    renderNews();
    renderResearch();
    renderPublications();
    renderEducation();
    renderHonors();
    renderSkills();
    renderActivities();
    renderFooter();
    setupScrollSpy();
  }

  /* Scroll Spy */
  let observer = null;
  function setupScrollSpy() {
    if (observer) observer.disconnect();
    const sections = document.querySelectorAll("main .section");
    const links = document.querySelectorAll(".nav-link");
    if (!sections.length || !links.length) return;

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            links.forEach((l) => l.classList.toggle("active", l.dataset.section === id));
          }
        });
      },
      { rootMargin: "-20% 0px -68% 0px", threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  /* Event Bindings */
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang;
      if (lang && lang !== currentLang) {
        currentLang = lang;
        localStorage.setItem(STORAGE_LANG, currentLang);
        renderAll();
      }
    });
  });

  document.getElementById("theme-toggle").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    applyTheme(current === "dark" ? "light" : "dark");
  });

  document.getElementById("news-toggle").addEventListener("click", () => {
    newsExpanded = !newsExpanded;
    renderNews();
  });

  initTheme();
  renderAll();
})();
