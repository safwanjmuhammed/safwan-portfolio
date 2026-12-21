// =========================================================
// 2. MINIMAL MONOCHROME SVG VISUALS FOR PROJECT CARDS
// =========================================================
function getProjectVisualSVG(type) {
  const commonClass = "card-visual-svg w-full h-36 rounded-xl border border-hairline surface-muted overflow-hidden flex items-center justify-center mb-5";
  if (type === "workspace") {
    return `<div class="${commonClass}">
      <svg viewBox="0 0 360 120" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="1.2">
        <rect x="24" y="20" width="66" height="28" rx="6" opacity="0.9"/>
        <text x="57" y="38" text-anchor="middle" fill="currentColor" stroke="none" font-size="9" font-family="JetBrains Mono">app</text>
        <rect x="147" y="20" width="66" height="28" rx="6" opacity="0.75"/>
        <text x="180" y="38" text-anchor="middle" fill="currentColor" stroke="none" font-size="9" font-family="JetBrains Mono">features</text>
        <rect x="270" y="20" width="66" height="28" rx="6" opacity="0.75"/>
        <text x="303" y="38" text-anchor="middle" fill="currentColor" stroke="none" font-size="9" font-family="JetBrains Mono">catalogs</text>
        <rect x="85" y="74" width="66" height="28" rx="6" opacity="0.55"/>
        <text x="118" y="92" text-anchor="middle" fill="currentColor" stroke="none" font-size="9" font-family="JetBrains Mono">sdk</text>
        <rect x="208" y="74" width="76" height="28" rx="6" opacity="0.55"/>
        <text x="246" y="92" text-anchor="middle" fill="currentColor" stroke="none" font-size="9" font-family="JetBrains Mono">foundation</text>
        <path d="M90 34 H147 M213 34 H270 M180 48 V62 H118 V74 M180 62 H246 V74" class="svg-pulse-path" opacity="0.55"/>
      </svg>
    </div>`;
  }
  if (type === "thermal") {
    return `<div class="${commonClass}">
      <svg viewBox="0 0 360 120" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="1.3">
        <line x1="28" y1="90" x2="332" y2="90" opacity="0.2"/>
        <line x1="28" y1="60" x2="332" y2="60" stroke-dasharray="3 4" opacity="0.25"/>
        <line x1="28" y1="30" x2="332" y2="30" opacity="0.2"/>
        <path d="M28 82 C70 82, 92 64, 134 52 C176 40, 202 36, 238 48 C272 58, 298 62, 332 58" class="svg-pulse-path" stroke-width="1.8" opacity="0.85"/>
        <circle cx="134" cy="52" r="3.5" fill="currentColor"/>
        <circle cx="238" cy="48" r="3.5" fill="currentColor"/>
        <text x="34" y="24" fill="currentColor" stroke="none" font-size="9" opacity="0.55" font-family="JetBrains Mono">ThermalTrend: rising → stable</text>
      </svg>
    </div>`;
  }
  if (type === "fitness") {
    return `<div class="${commonClass}">
      <svg viewBox="0 0 360 120" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="1.2">
        <rect x="46" y="18" width="110" height="84" rx="10" opacity="0.4"/>
        <text x="60" y="36" fill="currentColor" stroke="none" font-size="8.5" opacity="0.65" font-family="JetBrains Mono">TRAINER</text>
        <rect x="60" y="46" width="82" height="14" rx="3" opacity="0.25"/>
        <rect x="60" y="68" width="54" height="20" rx="3" opacity="0.45"/>
        <rect x="204" y="18" width="110" height="84" rx="10" opacity="0.75"/>
        <text x="218" y="36" fill="currentColor" stroke="none" font-size="8.5" opacity="0.75" font-family="JetBrains Mono">CLIENT</text>
        <path d="M218 76 L236 62 L254 68 L276 48 L298 54" class="svg-pulse-path" stroke-width="1.6"/>
        <path d="M156 60 H204" stroke-dasharray="3 3" opacity="0.5"/>
      </svg>
    </div>`;
  }
  if (type === "campus") {
    return `<div class="${commonClass}">
      <svg viewBox="0 0 360 120" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="1.2">
        <path d="M40 86 Q110 26 180 62 T320 38" class="svg-pulse-path" stroke-width="1.6" opacity="0.8"/>
        <circle cx="40" cy="86" r="4" fill="currentColor"/>
        <circle cx="180" cy="62" r="5" opacity="0.45"/>
        <circle cx="180" cy="62" r="2.5" fill="currentColor"/>
        <circle cx="320" cy="38" r="4" fill="currentColor"/>
        <text x="48" y="102" fill="currentColor" stroke="none" font-size="8.5" opacity="0.55" font-family="JetBrains Mono">GPS + Camera Bus Sync</text>
      </svg>
    </div>`;
  }
  if (type === "matrimony") {
    return `<div class="${commonClass}">
      <svg viewBox="0 0 360 120" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="1.2">
        <rect x="74" y="22" width="64" height="76" rx="8" opacity="0.4"/>
        <circle cx="106" cy="46" r="10" opacity="0.5"/>
        <line x1="88" y1="68" x2="124" y2="68" opacity="0.4"/>
        <rect x="222" y="22" width="64" height="76" rx="8" opacity="0.8"/>
        <circle cx="254" cy="46" r="10" opacity="0.7"/>
        <line x1="236" y1="68" x2="272" y2="68" opacity="0.6"/>
        <path d="M138 60 H222" class="svg-pulse-path" stroke-dasharray="4 3" opacity="0.65"/>
        <circle cx="180" cy="60" r="10" opacity="0.8"/>
        <path d="M176 60 l3 3 5-6" stroke-width="1.5"/>
      </svg>
    </div>`;
  }
  if (type === "vendor") {
    return `<div class="${commonClass}">
      <svg viewBox="0 0 360 120" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="1.2">
        <rect x="44" y="24" width="272" height="72" rx="8" opacity="0.45"/>
        <line x1="44" y1="44" x2="316" y2="44" opacity="0.3"/>
        <rect x="60" y="56" width="64" height="24" rx="4" opacity="0.65"/>
        <rect x="140" y="56" width="64" height="24" rx="4" opacity="0.4"/>
        <rect x="220" y="56" width="80" height="24" rx="4" opacity="0.8"/>
        <text x="60" y="37" fill="currentColor" stroke="none" font-size="8.5" opacity="0.6" font-family="JetBrains Mono">CATALOG · ORDERS · SETTLEMENTS</text>
      </svg>
    </div>`;
  }
  // shopper
  return `<div class="${commonClass}">
    <svg viewBox="0 0 360 120" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="1.2">
      <rect x="52" y="22" width="76" height="76" rx="8" opacity="0.4"/>
      <text x="90" y="64" text-anchor="middle" fill="currentColor" stroke="none" font-size="8.5" font-family="JetBrains Mono">DATA</text>
      <rect x="142" y="22" width="76" height="76" rx="8" opacity="0.65"/>
      <text x="180" y="64" text-anchor="middle" fill="currentColor" stroke="none" font-size="8.5" font-family="JetBrains Mono">DOMAIN</text>
      <rect x="232" y="22" width="76" height="76" rx="8" opacity="0.9"/>
      <text x="270" y="64" text-anchor="middle" fill="currentColor" stroke="none" font-size="8.5" font-family="JetBrains Mono">UI</text>
    </svg>
  </div>`;
}

// =========================================================
// 3. RENDER PROJECTS + FILTERING + 3D TILT / SPOTLIGHT
// =========================================================
let activeFilter = "all";

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  const filtered = activeFilter === "all"
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeFilter);

  grid.innerHTML = filtered.map((p, idx) => {
    const spanClass = (activeFilter === "all" && p.featured) ? "md:col-span-2" : "";
    const accent = PROJECT_ACCENTS[p.id] || "#027DFD";
    const linksHtml = p.links.map(l => {
      const iconObj = getStoreLinkIcon(l.label);
      return `
      <a href="${l.url}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" style="--link-accent: ${iconObj.color}" class="store-link-badge inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium">
        ${iconObj.svg}
        <span>${l.label}</span>
      </a>
    `;
    }).join("");

    return `
      <article class="project-card rounded-2xl p-6 flex flex-col justify-between cursor-pointer ${spanClass}" data-project-id="${p.id}" style="--card-accent: ${accent}; transition-delay: ${Math.min(idx * 45, 220)}ms">
        <div>
          ${getProjectVisualSVG(p.visualType)}
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <span class="inline-flex items-center gap-2 font-mono-code text-[11px] uppercase tracking-wider text-tertiary">
              <span class="card-domain-dot"></span>
              <span>${p.categoryLabel}</span>
            </span>
            <span class="font-mono-code text-[11px] px-2.5 py-0.5 rounded-full surface-muted border border-hairline text-secondary">${p.status}</span>
          </div>
          <h3 class="text-lg sm:text-xl font-semibold tracking-tight text-primary mb-1.5">${p.title}</h3>
          <p class="text-sm text-secondary leading-relaxed mb-4">${p.description}</p>
        </div>

        <div>
          <div class="flex flex-wrap gap-1.5 mb-5">
            ${p.stack.slice(0, 5).map(s => { const m = getStackIconMeta(s); return `<span class="brand-chip inline-flex items-center gap-1.5 font-mono-code text-[11px] px-2.5 py-0.5 rounded-md" style="--brand-color: ${m.color}">${m.svg}<span>${s}</span></span>`; }).join("")}
            ${p.stack.length > 5 ? `<span class="font-mono-code text-[11px] px-2 py-0.5 text-tertiary">+${p.stack.length - 5}</span>` : ""}
          </div>

          <div class="pt-4 border-t border-hairline flex items-center justify-between gap-3">
            <div class="flex items-center gap-4">
              ${linksHtml || `<span class="font-mono-code text-[11px] text-tertiary">${p.platform}</span>`}
            </div>
            <button type="button" class="inline-flex items-center gap-1.5 text-xs font-medium text-secondary hover:text-primary transition-colors">
              <span>Inspect</span>
              <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");

  attachCardInteractions();
}

function attachCardInteractions() {
  const cards = document.querySelectorAll(".project-card");
  cards.forEach(card => {
    card.addEventListener("click", () => openProjectModal(card.dataset.projectId));
    card.addEventListener("mousemove", e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
      const rotY = ((x / rect.width) - 0.5) * 4;
      const rotX = ((y / rect.height) - 0.5) * -4;
      card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-3px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

// Filter pill click listeners
document.querySelectorAll("#project-filters .filter-pill").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#project-filters .filter-pill").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    renderProjects();
  });
});

// =========================================================
// 4. PROJECT MODAL
// =========================================================
const modal = document.getElementById("project-modal");
const modalClose = document.getElementById("modal-close");

function openProjectModal(id) {
  const p = PROJECTS.find(item => item.id === id);
  if (!p) return;
  document.getElementById("modal-category").textContent = p.categoryLabel;
  document.getElementById("modal-platform").textContent = p.platform;
  document.getElementById("modal-title").textContent = p.title;
  document.getElementById("modal-meta").textContent = `${p.company} · ${p.period}`;
  document.getElementById("modal-desc").textContent = p.description;

  document.getElementById("modal-contributions").innerHTML = p.contributions.map(c => `
    <li class="flex items-start gap-2.5 leading-relaxed">
      <span class="w-1.5 h-1.5 rounded-full bg-current mt-2 shrink-0 opacity-60"></span>
      <span>${c}</span>
    </li>
  `).join("");

  document.getElementById("modal-stack").innerHTML = p.stack.map(s => {
    const m = getStackIconMeta(s);
    return `<span class="brand-chip inline-flex items-center gap-1.5 font-mono-code text-xs px-2.5 py-1 rounded-md" style="--brand-color: ${m.color}">${m.svg}<span>${s}</span></span>`;
  }).join("");

  const linksContainer = document.getElementById("modal-links");
  if (p.links.length > 0) {
    linksContainer.innerHTML = p.links.map(l => `
      <a href="${l.url}" target="_blank" rel="noopener noreferrer" class="btn-primary inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium">
        <span>Open ${l.label}</span>
        <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M7 7h10v10"/></svg>
      </a>
    `).join("");
  } else {
    linksContainer.innerHTML = `<span class="font-mono-code text-xs text-tertiary">Status: ${p.status}</span>`;
  }

  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  modal.classList.remove("open");
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeProjectModal);
modal.addEventListener("click", e => {
  if (e.target === modal) closeProjectModal();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && modal.classList.contains("open")) closeProjectModal();
});

// =========================================================
// 5. EXPERIENCE ACCORDION
// =========================================================
function renderExperience() {
  const container = document.getElementById("experience-list");
  container.innerHTML = EXPERIENCE.map((exp, idx) => `
    <div class="reveal exp-item surface border rounded-2xl transition-colors ${idx === 1 ? "open" : ""}">
      <button type="button" class="exp-trigger w-full text-left p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <h3 class="text-base sm:text-lg font-semibold text-primary">${exp.role}</h3>
            <span class="text-tertiary">·</span>
            <span class="text-sm font-medium text-secondary">${exp.company}</span>
          </div>
          <p class="font-mono-code text-xs text-tertiary mt-1">${exp.project}</p>
        </div>
        <div class="flex items-center justify-between sm:justify-end gap-4 shrink-0">
          <span class="font-mono-code text-xs text-secondary">${exp.period}</span>
          <svg class="exp-chevron w-4 h-4 text-tertiary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
            <path d="m6 9 6 6 6-6"></path>
          </svg>
        </div>
      </button>
      <div class="exp-body">
        <div class="exp-body-inner">
          <div class="px-5 sm:px-6 pb-6 pt-1 border-t border-hairline">
            <p class="text-sm text-secondary leading-relaxed mt-4 mb-4">${exp.summary}</p>
            <ul class="space-y-2 text-sm text-primary">
              ${exp.bullets.map(b => `
                <li class="flex items-start gap-2.5 leading-relaxed">
                  <span class="w-1.5 h-1.5 rounded-full bg-current mt-2 shrink-0 opacity-50"></span>
                  <span>${b}</span>
                </li>
              `).join("")}
            </ul>
          </div>
        </div>
      </div>
    </div>
  `).join("");

  container.querySelectorAll(".exp-trigger").forEach(btn => {
    btn.addEventListener("click", () => {
      btn.closest(".exp-item").classList.toggle("open");
    });
  });
}

// =========================================================
// 6. TECHNICAL STACK MATRIX
// =========================================================
function renderSkills() {
  const grid = document.getElementById("skills-grid");
  grid.innerHTML = SKILLS.map(group => `
    <div class="surface border rounded-xl p-5 hover:border-zinc-500 transition-colors">
      <p class="font-mono-code text-[11px] uppercase tracking-wider text-tertiary mb-3">${group.category}</p>
      <div class="flex flex-wrap gap-1.5">
        ${group.items.map(item => {
    const m = getStackIconMeta(item);
    return `<span class="brand-chip inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-md font-medium cursor-default" style="--brand-color: ${m.color}">${m.svg}<span>${item}</span></span>`;
  }).join("")}
      </div>
    </div>
  `).join("");
}

// =========================================================
// 7. THEME TOGGLE (LIGHT / DARK MONOCHROME)
// =========================================================
const themeToggle = document.getElementById("theme-toggle");
const iconSun = document.getElementById("icon-sun");
const iconMoon = document.getElementById("icon-moon");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  if (theme === "dark") {
    iconSun.classList.remove("hidden");
    iconMoon.classList.add("hidden");
  } else {
    iconSun.classList.add("hidden");
    iconMoon.classList.remove("hidden");
  }
  try { localStorage.setItem("sj_portfolio_theme", theme); } catch (e) { }
}

try {
  const saved = localStorage.getItem("sj_portfolio_theme");
  if (saved === "dark" || saved === "light") applyTheme(saved);
} catch (e) { }

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  applyTheme(current === "light" ? "dark" : "light");
});

// Mobile menu
const mobileBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
mobileBtn.addEventListener("click", () => mobileMenu.classList.toggle("hidden"));
document.querySelectorAll(".mobile-nav-link").forEach(link => {
  link.addEventListener("click", () => mobileMenu.classList.add("hidden"));
});

// =========================================================
// 8. COPY TO CLIPBOARD + TOAST
// =========================================================
let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function copyText(text, label) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast(`${label} copied`)).catch(() => fallbackCopy(text, label));
  } else {
    fallbackCopy(text, label);
  }
}

function fallbackCopy(text, label) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
    showToast(`${label} copied`);
  } catch (e) {
    showToast(text);
  }
  document.body.removeChild(ta);
}

document.getElementById("hero-copy-email").addEventListener("click", () => copyText("safwanjmuhammed@gmail.com", "Email"));
document.getElementById("footer-copy-email").addEventListener("click", () => copyText("safwanjmuhammed@gmail.com", "Email"));
document.getElementById("footer-copy-phone").addEventListener("click", () => copyText("+91 9567173440", "Phone number"));

// =========================================================
// 9. IMMERSIVE ANIMATIONS: MAGNETIC BUTTONS, SCROLL REVEAL,
//    SCROLL PROGRESS, ACTIVE NAV & INTERACTIVE HERO CANVAS
// =========================================================
function initMagneticButtons() {
  document.querySelectorAll(".magnetic").forEach(btn => {
    btn.addEventListener("mousemove", e => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - rect.left - rect.width / 2) * 0.18;
      const dy = (e.clientY - rect.top - rect.height / 2) * 0.18;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });
}

function initScrollObservers() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

  document.querySelectorAll(".reveal, .draw-line").forEach(el => observer.observe(el));

  // Active nav link on scroll
  const sections = ["work", "experience", "stack", "contact"];
  const navLinks = document.querySelectorAll(".nav-link");
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle("active", link.dataset.section === entry.target.id);
        });
      }
    });
  }, { threshold: 0.35 });

  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el) sectionObserver.observe(el);
  });
}

const scrollProgress = document.getElementById("scroll-progress");
const siteHeader = document.getElementById("site-header");
window.addEventListener("scroll", () => {
  const docH = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docH > 0 ? Math.min(Math.max(window.scrollY / docH, 0), 1) : 0;
  scrollProgress.style.transform = `scaleX(${pct})`;
  siteHeader.classList.toggle("scrolled", window.scrollY > 16);
}, { passive: true });

// Interactive ambient monochrome dot-grid canvas
function initHeroCanvas() {
  const canvas = document.getElementById("hero-canvas");
  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let pointer = { x: -9999, y: -9999 };
  let rafId = null;

  function resize() {
    const parent = canvas.parentElement;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = parent.clientWidth;
    height = parent.clientHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", e => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
  }, { passive: true });

  function draw(time) {
    ctx.clearRect(0, 0, width, height);
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const spacing = 34;
    const cols = Math.ceil(width / spacing);
    const rows = Math.ceil(height / spacing);
    const t = time * 0.0012;

    for (let i = 0; i <= cols; i++) {
      for (let j = 0; j <= rows; j++) {
        const baseX = i * spacing;
        const baseY = j * spacing;
        const dx = pointer.x - baseX;
        const dy = pointer.y - baseY;
        const dist = Math.hypot(dx, dy);
        const influence = Math.max(0, 1 - dist / 180);
        const wave = Math.sin(i * 0.35 + t) * Math.cos(j * 0.35 + t) * 0.5 + 0.5;

        const offsetX = influence > 0 ? -(dx / (dist || 1)) * influence * 7 : 0;
        const offsetY = influence > 0 ? -(dy / (dist || 1)) * influence * 7 : 0;
        const radius = 0.9 + wave * 0.45 + influence * 1.45;
        const alpha = (0.07 + wave * 0.06 + influence * 0.42);

        ctx.fillStyle = isDark
          ? `rgba(250, 250, 250, ${alpha.toFixed(3)})`
          : `rgba(9, 9, 11, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(baseX + offsetX, baseY + offsetY, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    rafId = requestAnimationFrame(draw);
  }

  resize();
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    rafId = requestAnimationFrame(draw);
  } else {
    draw(0);
  }
}

// =========================================================
// 10. BOOTSTRAP
// =========================================================
renderProjects();
renderExperience();
renderSkills();
initMagneticButtons();
initScrollObservers();
initHeroCanvas();
