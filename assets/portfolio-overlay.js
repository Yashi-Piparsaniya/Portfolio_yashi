const PROFILE = {
  name: "Yashi Piparsaniya",
  shortName: "Yashi",
  college: "National Institute of Technology Jamshedpur",
  location: "Jamshedpur, Jharkhand",
  degree: "Bachelor of Technology in Engineering and Computational Mechanics",
  cgpa: "7.91",
  years: "2024 – 2028",
  phone: "+91-8085153656",
  email: "2024ugcm024@nitjsr.ac.in",
  linkedin: "https://www.linkedin.com/in/yashi-piparsaniya",
  github: "https://github.com/Yashi-Piparsaniya",
  photo: "/images/yashi.jpg",
  photoCaption: "AI Impact Summit Bharat 2026 Finalist",
  bio: "B.Tech student at NIT Jamshedpur building scalable full-stack platforms, production AI agents, Web3 smart-contract systems, and Play Store apps — backed by Top 2% LeetCode problem-solving and national hackathon finishes.",
  stats: [
    { value: "Top 2%", label: "LeetCode DSA Ranking" },
    { value: "Top 2% / 40K+", label: "AI Impact Summit Buildathon 2026" },
    { value: "1,000+ Users", label: "Platforms & UI Libraries Shipped" },
    { value: "1st Runner-up", label: "RanchiHacks 2026 (250+ Teams)" },
  ],
  experiences: [
    {
      org: "Team Innoreva NIT Jamshedpur",
      role: "Software Developer",
      mode: "Remote",
      period: "2025 – Present",
      bullets: [
        "Developed and maintained scalable full-stack applications used by 500+ students, with efficient backend integration that improved system performance and reliability.",
        "Implemented error logging and monitored API performance, improving system observability and reliability in production.",
      ],
    },
    {
      org: "HireTip",
      role: "UX Developer",
      mode: "Remote",
      period: "Feb 2026 – May 2026",
      bullets: [
        "Designed and developed responsive user interfaces for a resume-building platform serving 1000+ users, improving usability and overall user experience.",
        "Set up CI/CD pipeline using GitHub Actions for automated build, lint, and deployment checks, reducing manual release effort and catching integration issues before merge.",
      ],
    },
    {
      org: "Quanta AI Labs",
      role: "Frontend Developer",
      mode: "Remote",
      period: "Sep 2025 – Oct 2025",
      bullets: [
        "Developed and deployed reusable UI component libraries for a platform serving 1,000+ users, achieving measurable improvements in rendering performance and seamless backend system integration.",
      ],
    },
  ],
  projects: [
    {
      name: "TrustVault",
      tagline: "Tamper-Proof Digital Evidence & Deepfake Trust Platform",
      stack: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Solidity",
        "FastAPI",
        "JWT",
        "Polygon",
      ],
      links: [{ label: "GitHub", href: "https://github.com/Yashi-Piparsaniya" }],
      bullets: [
        "Built a secure full-stack platform for tamper-proof digital evidence management, implementing SHA-256 integrity verification, JWT authentication, and RBAC with access-control validation across API endpoints.",
        "Designed Polygon smart contracts for evidence tracking and integrated AI-based deepfake detection to generate an Evidence Trust Score.",
      ],
    },
    {
      name: "MergeFlow",
      tagline: "Automated GitHub PR Review SaaS",
      stack: [
        "React",
        "Vite",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Groq API",
        "JWT",
        "Vercel",
        "Render",
      ],
      links: [{ label: "GitHub", href: "https://github.com/Yashi-Piparsaniya" }],
      bullets: [
        "Built a SaaS platform automating GitHub PR reviews via webhook-based orchestration, handling event triggers, retries, and failure states across the OAuth and API integration layer.",
        "Built and tested REST APIs, validating request/response contracts, error paths, and edge cases; optimized MongoDB schemas for reliable repository data management.",
      ],
    },
  ],
  skills: [
    {
      group: "Core CS",
      items: [
        "Data Structures & Algorithms (Top 2% on LeetCode)",
        "OOP",
        "DBMS",
        "Operating Systems",
        "Computer Networks",
      ],
    },
    {
      group: "Languages",
      items: ["C++", "JavaScript", "TypeScript", "Python", "SQL"],
    },
    {
      group: "Frontend",
      items: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "DOM",
        "React.js",
        "Next.js",
        "Tailwind CSS",
      ],
    },
    {
      group: "Backend",
      items: [
        "Node.js",
        "Express.js",
        "FastAPI",
        "REST APIs",
        "JWT Authentication",
        "OAuth 2.0",
      ],
    },
    {
      group: "Databases",
      items: ["MongoDB", "PostgreSQL"],
    },
    {
      group: "Cloud & DevOps",
      items: ["Docker", "AWS (EC2)", "Vercel", "Render"],
    },
    {
      group: "Tools",
      items: ["Git", "GitHub", "Postman", "Figma"],
    },
  ],
  achievements: [
    "First Runner-up at RanchiHacks 2026 (GDG Ranchi) among 250+ teams.",
    "Ranked in the Top 2% among 40,000+ participants; selected as Finalist at AI Impact Summit Buildathon 2026.",
    "Qualified for Google Big Code 2026.",
    "Semi-Finalist in HackVega 2.0.",
    "Reached finals of HackOdisha.",
    "Recipient of full scholarship from the Madhya Pradesh Government.",
    "Built and deployed production-grade AI agents, web applications, and Play Store apps.",
  ],
};

// Detailed floating cards synced with Intro and Chapters 01–17
const CHAPTER_CARDS = {
  intro: {
    eyebrow: "Interactive 3D Portfolio · Yashi Piparsaniya",
    title: "Tap the 3D Book to Explore",
    subtitle: "NIT Jamshedpur '28 · Full-Stack, AI & Web3 Developer",
    desc: "Walk through 17 interactive 3D chapters covering my education, engineering internships, TrustVault & MergeFlow builds, skills, and hackathon wins — or open the full resume anytime.",
    chips: ["Top 2% LeetCode", "AI Impact Summit Finalist", "CGPA 7.91", "1,000+ Users Served"],
    links: [
      { label: "LinkedIn", href: PROFILE.linkedin },
      { label: "GitHub", href: PROFILE.github },
      { label: "Email", href: `mailto:${PROFILE.email}` },
    ],
  },
  1: {
    eyebrow: "Page 01 / 17 · About Me & Full Portrait",
    isHeroPage: true,
    showFullPortrait: true,
    title: "Yashi Piparsaniya",
    subtitle: "B.Tech in Engineering & Computational Mechanics · NIT Jamshedpur (2024 – 2028) · CGPA: 7.91",
    desc: "Full-Stack, AI & Web3 Developer building production-grade AI agents, scalable web platforms serving 1,000+ users, and Play Store apps — backed by Top 2% LeetCode problem-solving.",
    chips: ["Top 2% LeetCode", "AI Impact Summit Top 2% (40K+)", "RanchiHacks 1st Runner-up", "MP Govt Full Scholar"],
    links: [
      { label: "LinkedIn", href: PROFILE.linkedin },
      { label: "GitHub", href: PROFILE.github },
      { label: "2024ugcm024@nitjsr.ac.in", href: `mailto:${PROFILE.email}` },
      { label: "+91-8085153656", href: "tel:+918085153656" },
    ],
  },
  2: {
    eyebrow: "Page 02 / 17 · Education",
    title: "National Institute of Technology Jamshedpur",
    subtitle: "Jamshedpur, Jharkhand · 2024 – 2028",
    bullets: [
      "Bachelor of Technology in Engineering and Computational Mechanics — CGPA: 7.91.",
      "Recipient of a full scholarship from the Madhya Pradesh Government for academic merit.",
      "Active software builder in campus tech initiatives while maintaining strong CS fundamentals.",
    ],
    chips: ["NIT Jamshedpur '28", "CGPA: 7.91", "MP Govt Full Scholarship"],
  },
  3: {
    eyebrow: "Page 03 / 17 · Core CS & Languages",
    title: "Problem Solving & Foundations",
    subtitle: "Top 2% on LeetCode · 5 Core Languages",
    bullets: [
      "Core CS: Data Structures & Algorithms (Top 2% on LeetCode), Object-Oriented Programming (OOP), DBMS, Operating Systems, and Computer Networks.",
      "Languages: C++, JavaScript, TypeScript, Python, and SQL — applied across competitive coding, web platforms, and AI backends.",
    ],
    chips: ["Top 2% LeetCode", "C++", "Python", "TypeScript", "JavaScript", "SQL", "OOP", "DBMS", "OS", "CN"],
  },
  4: {
    eyebrow: "Page 04 / 17 · Experience (1/3)",
    title: "Team Innoreva NIT Jamshedpur",
    subtitle: "Software Developer · Remote · 2025 – Present",
    bullets: [
      "Developed and maintained scalable full-stack applications actively used by 500+ students.",
      "Architected efficient backend integrations that measurably improved overall system performance and reliability.",
    ],
    chips: ["500+ Students", "Full-Stack", "Backend Integration", "2025 – Present"],
  },
  5: {
    eyebrow: "Page 05 / 17 · Production Observability",
    title: "Reliability & API Monitoring",
    subtitle: "Team Innoreva NIT Jamshedpur · Production Engineering",
    bullets: [
      "Implemented structured error logging and monitored live API performance metrics.",
      "Improved system observability and runtime reliability across production student-facing services.",
    ],
    chips: ["Error Logging", "API Performance", "Observability", "Production Reliability"],
  },
  6: {
    eyebrow: "Page 06 / 17 · Experience (2/3)",
    title: "Quanta AI Labs",
    subtitle: "Frontend Developer · Remote · Sep 2025 – Oct 2025",
    bullets: [
      "Developed and deployed reusable UI component libraries for a production platform serving 1,000+ users.",
      "Achieved measurable improvements in frontend rendering performance and delivered seamless backend system integration.",
    ],
    chips: ["1,000+ Users", "UI Component Libraries", "Rendering Performance", "React / Next.js"],
  },
  7: {
    eyebrow: "Page 07 / 17 · Experience (3/3)",
    title: "HireTip",
    subtitle: "UX Developer · Remote · Feb 2026 – May 2026",
    bullets: [
      "Designed and developed responsive user interfaces for a resume-building platform serving 1,000+ users, elevating usability and overall UX.",
      "Set up CI/CD pipelines using GitHub Actions for automated build, lint, and deployment checks, reducing manual release effort and catching integration bugs pre-merge.",
    ],
    chips: ["1,000+ Users", "Responsive UX", "GitHub Actions CI/CD", "Automated Lint & Build"],
  },
  8: {
    eyebrow: "Page 08 / 17 · Project 1 (Security & Backend)",
    title: "TrustVault — Digital Evidence Platform",
    subtitle: "Tamper-Proof Security Architecture",
    bullets: [
      "Built a secure full-stack platform for tamper-proof digital evidence management.",
      "Implemented SHA-256 cryptographic integrity verification, JWT authentication, and Role-Based Access Control (RBAC) with access-control validation across API endpoints.",
    ],
    chips: ["React.js", "Node.js", "Express.js", "MongoDB", "SHA-256", "JWT", "RBAC"],
    links: [{ label: "View on GitHub", href: PROFILE.github }],
  },
  9: {
    eyebrow: "Page 09 / 17 · Project 1 (Web3 + AI)",
    title: "TrustVault — Polygon & Deepfake AI",
    subtitle: "On-Chain Provenance + Evidence Trust Score",
    bullets: [
      "Designed Solidity smart contracts on Polygon for immutable, verifiable evidence tracking.",
      "Integrated AI-based deepfake detection via FastAPI to compute an automated Evidence Trust Score for submitted media.",
    ],
    chips: ["Solidity", "Polygon", "FastAPI", "AI Deepfake Detection", "Evidence Trust Score"],
    links: [{ label: "View on GitHub", href: PROFILE.github }],
  },
  10: {
    eyebrow: "Page 10 / 17 · Project 2 (AI SaaS)",
    title: "MergeFlow — Automated GitHub PR Reviews",
    subtitle: "Webhook Orchestration & Groq AI SaaS",
    bullets: [
      "Built a SaaS platform automating GitHub Pull Request reviews via webhook-based orchestration, handling event triggers, retries, and failure states across OAuth and API layers.",
      "Built and tested REST APIs validating request/response contracts, error paths, and edge cases; optimized MongoDB schemas for reliable repository management.",
    ],
    chips: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Groq API", "JWT", "Vercel", "Render"],
    links: [{ label: "GitHub", href: PROFILE.github }],
  },
  11: {
    eyebrow: "Page 11 / 17 · Full Technical Stack",
    title: "Frontend, Backend, Cloud & DevOps",
    subtitle: "End-to-End Production Tooling",
    bullets: [
      "Frontend: HTML5, CSS3, JavaScript, DOM, React.js, Next.js, Tailwind CSS.",
      "Backend & DB: Node.js, Express.js, FastAPI, REST APIs, JWT Auth, OAuth 2.0, MongoDB, PostgreSQL.",
      "Cloud, DevOps & Tools: Docker, AWS (EC2), Vercel, Render, Git, GitHub, Postman, Figma.",
    ],
    chips: ["React / Next.js", "FastAPI / Express", "MongoDB / PostgreSQL", "Docker", "AWS EC2", "Vercel", "Figma"],
  },
  12: {
    eyebrow: "Page 12 / 17 · National Recognition",
    title: "AI Impact Summit Buildathon 2026",
    subtitle: "Top 2% among 40,000+ Participants · Finalist",
    bullets: [
      "Ranked in the Top 2% out of 40,000+ participants nationwide.",
      "Selected as a Finalist at the AI Impact Summit Buildathon Bharat 2026.",
    ],
    chips: ["Top 2% / 40,000+", "National Finalist", "AI Impact Summit 2026"],
  },
  13: {
    eyebrow: "Page 13 / 17 · Competitive Wins",
    title: "RanchiHacks 2026 & Google Big Code",
    subtitle: "Podium Finishes & Coding Qualifiers",
    bullets: [
      "First Runner-up at RanchiHacks 2026 (GDG Ranchi) competing against 250+ teams.",
      "Qualified for Google Big Code 2026.",
    ],
    chips: ["1st Runner-up (250+ Teams)", "GDG Ranchi", "Google Big Code 2026"],
  },
  14: {
    eyebrow: "Page 14 / 17 · Achievements & Shipped Apps",
    title: "Hackathons, Scholarship & Production Releases",
    subtitle: "From Ideation to Play Store & Web",
    bullets: [
      "Reached Finals of HackOdisha and Semi-Finals of HackVega 2.0.",
      "Recipient of full scholarship from the Madhya Pradesh Government.",
      "Built and deployed production-grade AI agents, web applications, and Play Store apps.",
    ],
    chips: ["HackOdisha Finalist", "HackVega 2.0 Semi-Finalist", "AI Agents", "Play Store Apps"],
  },
  15: {
    eyebrow: "Page 15 / 17 · Engineering Approach",
    title: "Craft, Security & Observability",
    subtitle: "Bridging UX Design and Resilient Systems",
    desc: "Whether crafting reusable React/Next.js component libraries, validating REST API contracts & RBAC policies, or automating CI/CD workflows, I focus on software that stays reliable under real user load.",
    chips: ["UX + Systems", "Contract Testing", "CI/CD Automation", "Clean Architecture"],
  },
  16: {
    eyebrow: "Page 16 / 17 · Looking Ahead",
    title: "Open to Software & AI Engineering Roles",
    subtitle: "Internships · Full-Stack · Frontend/UX · AI Systems",
    desc: "Actively seeking high-ownership software engineering opportunities where I can build user-centric interfaces, scalable backend services, and intelligent AI workflows.",
    chips: ["Software Engineer", "Full-Stack", "Frontend / UX", "AI & Web3"],
  },
  17: {
    eyebrow: "Page 17 / 17 · Connect",
    title: "Let's Build Something That Ships",
    subtitle: "Yashi Piparsaniya · NIT Jamshedpur '28",
    desc: "Reach out anytime via LinkedIn, GitHub, email, or phone — or open the complete interactive resume dossier to explore all details in one view.",
    chips: ["Available for Opportunities", "Remote / India"],
    links: [
      { label: "LinkedIn", href: PROFILE.linkedin },
      { label: "GitHub", href: PROFILE.github },
      { label: "2024ugcm024@nitjsr.ac.in", href: `mailto:${PROFILE.email}` },
      { label: "+91-8085153656", href: "tel:+918085153656" },
    ],
  },
};

function esc(str) {
  return String(str).replace(/[&<>"']/g, (ch) => {
    switch (ch) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      case "'":
        return "&#39;";
      default:
        return ch;
    }
  });
}

// Drawn icons: one 16px grid, 1.6 stroke, round caps. Styled by .yp-icon.
const ICON = {
  left: `<svg class="yp-icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M9.75 3.25 5 8l4.75 4.75" /></svg>`,
  right: `<svg class="yp-icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M6.25 3.25 11 8l-4.75 4.75" /></svg>`,
};

function buildTags(items, label) {
  if (!items?.length) return "";
  return `<ul class="yp-tags"${label ? ` aria-label="${esc(label)}"` : ""}>${items
    .map((item) => `<li>${esc(item)}</li>`)
    .join("")}</ul>`;
}

function buildList(items, modifier = "") {
  if (!items?.length) return "";
  return `<ul class="yp-list${modifier ? ` ${modifier}` : ""}">${items
    .map((item) => `<li>${esc(item)}</li>`)
    .join("")}</ul>`;
}

function buildModalMarkup(fallbackMode) {
  return `
    <div class="yp-dialog" role="dialog" aria-modal="true" aria-labelledby="yp-portfolio-title">
      ${
        fallbackMode
          ? ""
          : `<header class="yp-topbar">
        <button type="button" class="yp-close" data-yp-close="true">${ICON.left}<span>Back to 3D Story</span></button>
      </header>`
      }
      <div class="yp-scroll">
        ${
          fallbackMode
            ? `<p class="yp-fallback-banner">WebGPU 3D mode requires a WebGPU-enabled browser (latest Chrome or Edge on desktop). Displaying the full interactive portfolio experience below.</p>`
            : ""
        }
        <section class="yp-hero">
          <figure class="yp-photo-card">
            <img src="${esc(PROFILE.photo)}" alt="${esc(PROFILE.name)} at ${esc(PROFILE.photoCaption)}" />
            <figcaption class="yp-photo-card__caption">${esc(PROFILE.photoCaption)}</figcaption>
          </figure>
          <div class="yp-hero__text">
            <h2 class="yp-hero__name" id="yp-portfolio-title">${esc(PROFILE.name)}</h2>
            <p class="yp-hero__subtitle">${esc(PROFILE.degree)}</p>
            <p class="yp-hero__meta">
              <span>NIT Jamshedpur '28</span>
              <span>CGPA ${esc(PROFILE.cgpa)}</span>
              <span>${esc(PROFILE.location)}</span>
            </p>
            <p class="yp-hero__bio">${esc(PROFILE.bio)}</p>
            <div class="yp-hero__links">
              <a class="yp-link-pill yp-link-pill--primary" href="${esc(PROFILE.linkedin)}" target="_blank" rel="noreferrer">LinkedIn</a>
              <a class="yp-link-pill" href="${esc(PROFILE.github)}" target="_blank" rel="noreferrer">GitHub</a>
              <a class="yp-link-pill" href="mailto:${esc(PROFILE.email)}">${esc(PROFILE.email)}</a>
              <a class="yp-link-pill" href="tel:${esc(PROFILE.phone.replace(/[^+\d]/g, ""))}">${esc(PROFILE.phone)}</a>
            </div>
          </div>
        </section>

        <dl class="yp-stats" aria-label="Highlights">
          ${PROFILE.stats
            .map(
              (s) => `
            <div class="yp-stat">
              <dt class="yp-stat__label">${esc(s.label)}</dt>
              <dd class="yp-stat__value">${esc(s.value)}</dd>
            </div>`
            )
            .join("")}
        </dl>

        <nav class="yp-tabs" aria-label="Portfolio sections">
          <button type="button" class="yp-tab is-active" data-yp-tab="all" aria-pressed="true">All</button>
          <button type="button" class="yp-tab" data-yp-tab="experience" aria-pressed="false">Experience</button>
          <button type="button" class="yp-tab" data-yp-tab="projects" aria-pressed="false">Projects</button>
          <button type="button" class="yp-tab" data-yp-tab="skills" aria-pressed="false">Skills</button>
          <button type="button" class="yp-tab" data-yp-tab="achievements" aria-pressed="false">Achievements &amp; Education</button>
        </nav>

        <section class="yp-section" data-yp-section="experience">
          <h3 class="yp-section__title">Experience</h3>
          <div class="yp-entries">
            ${PROFILE.experiences
              .map(
                (exp) => `
            <article class="yp-entry">
              <header class="yp-entry__head">
                <h4 class="yp-entry__title">${esc(exp.org)}</h4>
                <p class="yp-entry__meta"><span>${esc(exp.period)}</span><span>${esc(exp.mode)}</span></p>
                <p class="yp-entry__role">${esc(exp.role)}</p>
              </header>
              ${buildList(exp.bullets)}
            </article>`
              )
              .join("")}
          </div>
        </section>

        <section class="yp-section" data-yp-section="projects">
          <h3 class="yp-section__title">Featured Projects</h3>
          <div class="yp-entries yp-entries--cols">
            ${PROFILE.projects
              .map(
                (proj) => `
            <article class="yp-entry">
              <header class="yp-entry__head">
                <h4 class="yp-entry__title">${esc(proj.name)}</h4>
                <p class="yp-entry__meta">
                  ${proj.links
                    .map(
                      (l) =>
                        `<a class="yp-link" href="${esc(l.href)}" target="_blank" rel="noreferrer">${esc(l.label)}</a>`
                    )
                    .join(" ")}
                </p>
                <p class="yp-entry__role">${esc(proj.tagline)}</p>
              </header>
              ${buildList(proj.bullets)}
              ${buildTags(proj.stack, `${proj.name} stack`)}
            </article>`
              )
              .join("")}
          </div>
        </section>

        <section class="yp-section" data-yp-section="skills">
          <h3 class="yp-section__title">Technical Skills</h3>
          <dl class="yp-skills">
            ${PROFILE.skills
              .map(
                (sg) => `
            <div class="yp-skill">
              <dt class="yp-skill__name">${esc(sg.group)}</dt>
              <dd class="yp-skill__items">${buildTags(sg.items)}</dd>
            </div>`
              )
              .join("")}
          </dl>
        </section>

        <section class="yp-section" data-yp-section="achievements">
          <h3 class="yp-section__title">Achievements &amp; Education</h3>
          <div class="yp-entries">
            <article class="yp-entry">
              <header class="yp-entry__head">
                <h4 class="yp-entry__title">${esc(PROFILE.college)}</h4>
                <p class="yp-entry__meta"><span>${esc(PROFILE.years)}</span><span>${esc(PROFILE.location)}</span></p>
                <p class="yp-entry__role">${esc(PROFILE.degree)} — CGPA: ${esc(PROFILE.cgpa)}</p>
              </header>
            </article>
          </div>
          ${buildList(PROFILE.achievements, "yp-list--cols")}
        </section>
      </div>
    </div>
  `;
}

function buildFloatingCardContent(card, chapterId, isCollapsed) {
  const detailsHtml = `
    <p class="yp-float__subtitle">${esc(card.subtitle)}</p>
    ${card.desc ? `<p class="yp-float__desc">${esc(card.desc)}</p>` : ""}
    ${buildList(card.bullets)}
    ${buildTags(card.chips)}
    ${
      card.links?.length
        ? `<div class="yp-float__links">${card.links
            .map(
              (l) =>
                `<a class="yp-link" href="${esc(l.href)}" ${
                  l.href.startsWith("http") ? 'target="_blank" rel="noreferrer"' : ""
                }>${esc(l.label)}</a>`
            )
            .join("")}</div>`
        : ""
    }
  `;

  const bodyInner = card.showFullPortrait
    ? `
      <div class="yp-float__hero-grid">
        <figure class="yp-float__portrait">
          <img src="${esc(PROFILE.photo)}" alt="${esc(PROFILE.name)} full portrait at ${esc(PROFILE.photoCaption)}" />
          <figcaption class="yp-float__portrait-cap">${esc(PROFILE.photoCaption)}</figcaption>
        </figure>
        <div class="yp-float__details">
          ${detailsHtml}
        </div>
      </div>`
    : `<div class="yp-float__details">${detailsHtml}</div>`;

  const isChapter = typeof chapterId === "number";
  const prevDisabled = !isChapter || chapterId <= 1 ? "disabled" : "";
  const nextDisabled = !isChapter || chapterId >= 17 ? "disabled" : "";

  return `
    <div class="yp-float__head">
      <h2 class="yp-float__title">${esc(card.title)}</h2>
      <button type="button" class="yp-float__toggle" data-yp-float-toggle="true" aria-expanded="${
        isCollapsed ? "false" : "true"
      }">${isCollapsed ? "Expand" : "Minimize"}</button>
    </div>
    <div class="yp-float__body">
      ${bodyInner}
    </div>
    <div class="yp-float__foot">
      ${
        isChapter
          ? `
        <div class="yp-float__nav">
          <button type="button" class="yp-float__step" data-yp-prev="true" aria-label="Previous page" ${prevDisabled}>${ICON.left}</button>
          <span class="yp-float__folio" aria-label="Page ${chapterId} of 17">${String(chapterId).padStart(2, "0")}<span aria-hidden="true"> / 17</span></span>
          <button type="button" class="yp-float__step" data-yp-next="true" aria-label="Next page" ${nextDisabled}>${ICON.right}</button>
        </div>`
          : `<span class="yp-float__nav"></span>`
      }
      <button type="button" class="yp-float__open" data-yp-open-full="true">Full Resume</button>
    </div>
  `;
}

function initPortfolioOverlay() {
  document.title = "Yashi Piparsaniya — Interactive 3D Portfolio";
  const isStoryDebug = window.location.hash
    .slice(1)
    .split(/[&?]/)
    .some((part) => part === "story-debug");
  if (isStoryDebug) return;

  const triggerBtn = document.createElement("button");
  triggerBtn.type = "button";
  triggerBtn.className = "yp-trigger";
  triggerBtn.setAttribute("aria-label", "Open Yashi Piparsaniya Portfolio and Resume");
  triggerBtn.innerHTML = `
    <span class="yp-trigger__mark" aria-hidden="true"></span>
    <span class="yp-trigger__label">Resume &amp; About</span>
  `;

  const floatCard = document.createElement("aside");
  floatCard.className = "yp-float";
  floatCard.setAttribute("aria-live", "polite");

  const modal = document.createElement("div");
  modal.className = "yp-modal";
  modal.setAttribute("aria-hidden", "true");

  let renderedFallback = null;
  let currentStage = "loading";
  let currentChapterId = null;
  let isFloatCollapsed = false;
  let floatRevealTimer = null;

  function renderModal(fallbackMode) {
    if (renderedFallback === fallbackMode) return;
    renderedFallback = fallbackMode;
    modal.classList.toggle("is-fallback", Boolean(fallbackMode));
    modal.innerHTML = buildModalMarkup(Boolean(fallbackMode));

    modal.querySelectorAll("[data-yp-close]").forEach((el) => {
      el.addEventListener("click", () => closeModal());
    });

    const tabs = Array.from(modal.querySelectorAll("[data-yp-tab]"));
    const sections = Array.from(modal.querySelectorAll("[data-yp-section]"));
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.ypTab;
        tabs.forEach((t) => {
          t.classList.toggle("is-active", t === tab);
          t.setAttribute("aria-pressed", t === tab ? "true" : "false");
        });
        sections.forEach((sec) => {
          sec.hidden = target !== "all" && sec.dataset.ypSection !== target;
        });
      });
    });
  }

  function openModal(options = {}) {
    const fallbackMode = Boolean(options.fallbackMode);
    renderModal(fallbackMode);
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    if (fallbackMode) {
      triggerBtn.style.display = "none";
      floatCard.classList.remove("is-visible");
    }
  }

  function closeModal() {
    if (renderedFallback) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  }

  function renderFloatCard(key, chapterId, delayMs = 0) {
    if (floatRevealTimer) {
      window.clearTimeout(floatRevealTimer);
      floatRevealTimer = null;
    }

    const card = CHAPTER_CARDS[key];
    if (!card || renderedFallback) {
      floatCard.classList.remove("is-visible");
      return;
    }

    floatCard.setAttribute("aria-label", card.eyebrow);
    floatCard.classList.toggle("is-hero-page", Boolean(card.isHeroPage));
    floatCard.classList.toggle("is-collapsed", isFloatCollapsed);
    floatCard.innerHTML = buildFloatingCardContent(card, chapterId, isFloatCollapsed);

    floatCard.querySelector("[data-yp-float-toggle]")?.addEventListener("click", (e) => {
      e.stopPropagation();
      isFloatCollapsed = !isFloatCollapsed;
      floatCard.classList.toggle("is-collapsed", isFloatCollapsed);
      const btn = floatCard.querySelector("[data-yp-float-toggle]");
      if (btn) {
        btn.textContent = isFloatCollapsed ? "Expand" : "Minimize";
        btn.setAttribute("aria-expanded", isFloatCollapsed ? "false" : "true");
      }
    });

    floatCard.querySelector("[data-yp-open-full]")?.addEventListener("click", (e) => {
      e.stopPropagation();
      openModal({ fallbackMode: false });
    });

    floatCard.querySelector("[data-yp-prev]")?.addEventListener("click", (e) => {
      e.stopPropagation();
      const mgr = window.__yashiChapterManager;
      if (mgr && !mgr.isFlipping && typeof currentChapterId === "number" && currentChapterId > 1) {
        mgr.flipTo(currentChapterId - 1);
      }
    });

    floatCard.querySelector("[data-yp-next]")?.addEventListener("click", (e) => {
      e.stopPropagation();
      const mgr = window.__yashiChapterManager;
      if (mgr && !mgr.isFlipping && typeof currentChapterId === "number" && currentChapterId < 17) {
        mgr.flipTo(currentChapterId + 1);
      }
    });

    if (delayMs > 0) {
      floatCard.classList.remove("is-visible");
      floatRevealTimer = window.setTimeout(() => {
        floatRevealTimer = null;
        floatCard.classList.add("is-visible");
      }, delayMs);
    } else {
      window.requestAnimationFrame(() => floatCard.classList.add("is-visible"));
    }
  }

  window.__onYashiStageChange = (stageName) => {
    currentStage = stageName;
    if (stageName === "intro") {
      currentChapterId = null;
      renderFloatCard("intro", null, 1800);
    } else if (stageName === "loading" || stageName === "end") {
      currentChapterId = null;
      if (floatRevealTimer) {
        window.clearTimeout(floatRevealTimer);
        floatRevealTimer = null;
      }
      floatCard.classList.remove("is-visible");
    }
  };

  window.__onYashiChapterChange = (chapterId) => {
    currentStage = "chapter";
    const isFirstEntryToCh1 = currentChapterId === null && chapterId === 1;
    currentChapterId = chapterId;
    renderFloatCard(chapterId, chapterId, isFirstEntryToCh1 ? 1150 : 120);
  };

  triggerBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    openModal({ fallbackMode: false });
  });

  // Prevent Three.js / camera controls from capturing wheel/pointer/touch inside overlays
  ["pointerdown", "pointermove", "pointerup", "wheel", "touchstart", "touchmove"].forEach(
    (evtName) => {
      modal.addEventListener(evtName, (e) => e.stopPropagation(), { passive: true });
      triggerBtn.addEventListener(evtName, (e) => e.stopPropagation(), { passive: true });
      floatCard.addEventListener(evtName, (e) => e.stopPropagation(), { passive: true });
    }
  );

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });

  document.body.appendChild(triggerBtn);
  document.body.appendChild(floatCard);
  document.body.appendChild(modal);

  window.__openYashiPortfolio = openModal;
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPortfolioOverlay);
} else {
  initPortfolioOverlay();
}
