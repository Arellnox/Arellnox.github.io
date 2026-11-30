/* ==========================================================================
   MAIN CONTROLLER — ARELLNOX CASE ARCHIVE
   ========================================================================== */

(function () {
  "use strict";

  const TRANSLATIONS = {
    en: {
      status_badge: "[STATUS: OPEN FOR INTERNSHIP / WORK-STUDY]",
      hero_overline: "// GAMEPLAY & ARTIFICIAL INTELLIGENCE ENGINEERING",
      hero_role: "Gameplay AI Programmer — C++ / C# (Unreal Engine & Unity)",
      hero_bio:
        "Designing reactive, atmospheric AI architectures, spatial perception systems, and tension-driven gameplay mechanics. Focused on clean, decoupled C++/C# codebases that give autonomous agents believable behavior under strict frame budgets.",
      radar_hint: "[MOVE CURSOR: SIMULATE PLAYER LOS]",
      cases_title: "EVIDENCE & CASE FILES",
      inspect_btn: "INSPECT_FILE",
      status_verified: "STATUS: VERIFIED",
      hover_report: "[OPEN_INCIDENT_REPORT]",
      stack_title: "TECHNICAL CAPABILITIES & PIPELINE",
      contact_title: "READY TO DEPLOY ON YOUR TEAM",
      contact_desc:
        "Currently seeking a Gameplay / AI Programming internship or work-study opportunity. Reach out directly via email or inspect my repositories.",
      copy_email: "[COPY_EMAIL]",
      prob_label: "01 // TECHNICAL_PROBLEM",
      arch_label: "02 // SYSTEM_ARCHITECTURE",
      opt_label: "03 // OPTIMIZATION_&_TELEMETRY",
      repo_btn: "[VIEW_SOURCE_ON_GITHUB ↗]",
      toast_copied: (email) => `> EMAIL COPIED TO CLIPBOARD [${email}]`
    },
    fr: {
      status_badge: "[STATUT : RECHERCHE STAGE / ALTERNANCE]",
      hero_overline: "// PROGRAMMATION GAMEPLAY & INTELLIGENCE ARTIFICIELLE",
      hero_role: "Programmeur IA Gameplay — C++ / C# (Unreal Engine & Unity)",
      hero_bio:
        "Conception d'architectures IA réactives, de systèmes de perception spatiale et de mécaniques de tension psychologique. Code C++/C# modulaire et optimisé pour des comportements autonomes crédibles.",
      radar_hint: "[CURSEUR : SIMULER LIGNE DE VUE JOUEUR]",
      cases_title: "DOSSIERS D'ARCHIVES & PROJETS",
      inspect_btn: "OUVRIR_DOSSIER",
      status_verified: "STATUT : VÉRIFIÉ",
      hover_report: "[OUVRIR_RAPPORT]",
      stack_title: "ARCHITECTURE TECHNIQUE & PIPELINE",
      contact_title: "PRÊT À REJOINDRE VOTRE ÉQUIPE",
      contact_desc:
        "Actuellement à la recherche d'un stage ou d'une alternance en programmation Gameplay / IA. Contactez-moi directement ou explorez mes dépôts GitHub.",
      copy_email: "[COPIER_EMAIL]",
      prob_label: "01 // PROBLEMATIQUE_TECHNIQUE",
      arch_label: "02 // ARCHITECTURE_SYSTEME",
      opt_label: "03 // OPTIMISATION_&_TELEMETRIE",
      repo_btn: "[VOIR_CODE_SUR_GITHUB ↗]",
      toast_copied: (email) => `> EMAIL COPIÉ DANS LE PRESSE-PAPIERS [${email}]`
    }
  };

  let currentLang = "en";
  let activeFilter = "all";
  let crtEnabled = true;
  let activeModalKey = null;

  const dom = {
    clock: document.getElementById("hud-clock"),
    crtOverlay: document.getElementById("crt-overlay"),
    crtToggle: document.getElementById("crt-toggle"),
    crtDot: document.getElementById("crt-dot"),
    langToggle: document.getElementById("lang-toggle"),
    filtersRow: document.getElementById("filters-row"),
    projectsGrid: document.getElementById("projects-grid"),
    stackGrid: document.getElementById("stack-grid"),
    modal: document.getElementById("case-modal"),
    modalClose: document.getElementById("modal-close"),
    modalCaseId: document.getElementById("modal-case-id"),
    modalEngine: document.getElementById("modal-engine"),
    modalTitle: document.getElementById("modal-title"),
    modalProbLabel: document.getElementById("modal-prob-label"),
    modalArchLabel: document.getElementById("modal-arch-label"),
    modalOptLabel: document.getElementById("modal-opt-label"),
    modalProb: document.getElementById("modal-problem"),
    modalArch: document.getElementById("modal-arch"),
    modalOpt: document.getElementById("modal-opt"),
    modalCode: document.getElementById("modal-code"),
    modalRepoLink: document.getElementById("modal-repo-link"),
    copyEmailBtn: document.getElementById("copy-email-btn"),
    toast: document.getElementById("terminal-toast"),
    toastMessage: document.getElementById("toast-message")
  };

  function t(key) {
    return TRANSLATIONS[currentLang]?.[key] ?? TRANSLATIONS.en[key];
  }

  /* --- 1. Clock --- */
  function updateClock() {
    if (!dom.clock) return;
    const now = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    dom.clock.textContent = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  }

  /* --- 2. VHS Overlay --- */
  function setupCrtToggle() {
    if (!dom.crtToggle || !dom.crtOverlay) return;
    dom.crtToggle.addEventListener("click", () => {
      crtEnabled = !crtEnabled;
      dom.crtOverlay.classList.toggle("is-off", !crtEnabled);
      const labelSpan = dom.crtToggle.querySelector("span:last-child");
      if (labelSpan) labelSpan.textContent = crtEnabled ? "VHS: ON" : "VHS: OFF";
      if (dom.crtDot) dom.crtDot.classList.toggle("is-off", !crtEnabled);
    });
  }

  /* --- 3. Filters --- */
  function renderFilters() {
    if (!dom.filtersRow) return;
    dom.filtersRow.innerHTML = "";

    PORTFOLIO_DATA.filters.forEach((f) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-btn" + (f.id === activeFilter ? " is-active" : "");
      btn.textContent = f.label[currentLang] || f.label.en;
      btn.addEventListener("click", () => {
        activeFilter = f.id;
        renderFilters();
        renderProjects();
        initCardCanvases();
      });
      dom.filtersRow.appendChild(btn);
    });
  }

  /* --- 4. Projects Grid --- */
  function renderProjects() {
    if (!dom.projectsGrid) return;
    dom.projectsGrid.innerHTML = "";

    const filtered =
      activeFilter === "all"
        ? PORTFOLIO_DATA.projects
        : PORTFOLIO_DATA.projects.filter((p) => p.categories.includes(activeFilter));

    filtered.forEach((p, idx) => {
      const uniqueCanvasId = `${p.canvasId}-${idx}`;
      const article = document.createElement("article");
      article.className = "case-card";

      const titleText = p.title[currentLang] || p.title.en;
      const summaryText = p.summary[currentLang] || p.summary.en;

      article.innerHTML = `
        <div>
          <div class="case-card__top">
            <span style="color: var(--text-mist); font-weight: 600;">${p.code}</span>
            <span style="color: ${idx % 2 === 1 ? "var(--accent-eucalyptus)" : "var(--accent-mauve)"};">${p.engineBadge}</span>
          </div>

          <div class="case-card__media">
            <canvas id="${uniqueCanvasId}"></canvas>
            <div class="case-card__debug-badge">${p.canvasTag}</div>
            <button type="button" class="case-card__hover-btn" data-open-case="${p.key}">
              <span class="case-card__hover-pill">${t("hover_report")}</span>
            </button>
          </div>

          <div class="case-card__body">
            <div class="case-card__meta">
              <span class="case-card__pill">${p.tagLabel}</span>
              <span>•</span>
              <a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline; text-underline-offset: 2px;">REPO ↗</a>
            </div>

            <h3 class="case-card__title">${titleText}</h3>
            <p class="case-card__desc">${summaryText}</p>

            <div class="case-card__tags">
              ${p.tech.map((tag) => `<span class="case-tag">${tag}</span>`).join("")}
            </div>
          </div>
        </div>

        <div class="case-card__foot">
          <span style="color: rgba(191, 198, 209, 0.7);">${t("status_verified")}</span>
          <button type="button" class="case-card__inspect" data-open-case="${p.key}">
            <span>${t("inspect_btn")}</span>
            <span>→</span>
          </button>
        </div>
      `;

      article.querySelectorAll("[data-open-case]").forEach((btn) => {
        btn.addEventListener("click", () => openCaseModal(p.key));
      });

      dom.projectsGrid.appendChild(article);
    });
  }

  /* --- 5. Stack Grid --- */
  function renderStack() {
    if (!dom.stackGrid) return;
    dom.stackGrid.innerHTML = "";

    PORTFOLIO_DATA.stackColumns.forEach((col) => {
      const card = document.createElement("div");
      card.className = `stack-card stack-card--${col.tone}`;

      card.innerHTML = `
        <div class="stack-card__head">
          <span style="font-size: 0.75rem; font-weight: 600; color: ${col.kickerColor};">${col.kicker}</span>
          <span style="font-size: 0.625rem; color: var(--text-moonlight);">${col.badge}</span>
        </div>
        <ul class="stack-list">
          ${col.items
            .map(
              (item) => `
            <li class="stack-item">
              <span style="color: var(--text-mist); font-weight: 500;">${item.name}</span>
              <span style="font-size: 0.75rem; color: ${item.metaColor};">${item.meta}</span>
            </li>
          `
            )
            .join("")}
        </ul>
      `;

      dom.stackGrid.appendChild(card);
    });
  }

  /* --- 6. Modal --- */
  function fillModalContent(project) {
    if (!project) return;
    dom.modalCaseId.textContent = `INCIDENT_REPORT // ${project.code.split("//")[0].trim()}`;
    dom.modalEngine.textContent = project.reportEngine;
    dom.modalTitle.textContent = project.title[currentLang] || project.title.en;
    dom.modalProbLabel.textContent = t("prob_label");
    dom.modalArchLabel.textContent = t("arch_label");
    dom.modalOptLabel.textContent = t("opt_label");
    dom.modalProb.textContent = project.problem[currentLang] || project.problem.en;
    dom.modalArch.textContent = project.architecture[currentLang] || project.architecture.en;
    dom.modalOpt.textContent = project.optimization[currentLang] || project.optimization.en;
    dom.modalCode.textContent = project.codeExcerpt;
    dom.modalRepoLink.textContent = t("repo_btn");
    dom.modalRepoLink.href = project.repoUrl;
  }

  function openCaseModal(caseKey) {
    const project = PORTFOLIO_DATA.projects.find((p) => p.key === caseKey);
    if (!project || !dom.modal) return;
    activeModalKey = caseKey;
    fillModalContent(project);
    dom.modal.classList.add("is-open");
    dom.modal.setAttribute("aria-hidden", "false");
  }

  function closeCaseModal() {
    if (!dom.modal) return;
    activeModalKey = null;
    dom.modal.classList.remove("is-open");
    dom.modal.setAttribute("aria-hidden", "true");
  }

  /* --- 7. Language Switch --- */
  function applyLanguage() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (typeof val === "string") el.textContent = val;
    });
    renderFilters();
    renderProjects();
    initCardCanvases();
    if (activeModalKey) {
      const proj = PORTFOLIO_DATA.projects.find((p) => p.key === activeModalKey);
      fillModalContent(proj);
    }
  }

  /* --- 8. Copy Email & Toast --- */
  function setupCopyEmail() {
    if (!dom.copyEmailBtn) return;
    dom.copyEmailBtn.addEventListener("click", async () => {
      const email = PORTFOLIO_DATA.profile.email;
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const tmp = document.createElement("input");
        tmp.value = email;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        document.body.removeChild(tmp);
      }

      if (dom.toast && dom.toastMessage) {
        dom.toastMessage.textContent = t("toast_copied")(email);
        dom.toast.classList.add("is-visible");
        setTimeout(() => dom.toast.classList.remove("is-visible"), 3000);
      }
    });
  }

  /* --- 9. Hero Radar Canvas --- */
  function initHeroRadar() {
    const canvas = document.getElementById("hero-ai-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let width = 0;
    let height = 0;
    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = canvas.width = Math.max(1, rect.width);
      height = canvas.height = Math.max(1, rect.height);
    }
    resize();
    window.addEventListener("resize", resize);

    const player = { x: 0.72, y: 0.55 };
    const stalker = { x: 0.25, y: 0.45, angle: 0 };
    const obstacle = { x: 0.48, y: 0.35, w: 0.06, h: 0.32 };

    canvas.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      player.x = Math.max(0.08, Math.min(0.92, (e.clientX - rect.left) / rect.width));
      player.y = Math.max(0.12, Math.min(0.88, (e.clientY - rect.top) / rect.height));
    });

    canvas.addEventListener(
      "touchmove",
      (e) => {
        const rect = canvas.getBoundingClientRect();
        const touch = e.touches[0];
        player.x = Math.max(0.08, Math.min(0.92, (touch.clientX - rect.left) / rect.width));
        player.y = Math.max(0.12, Math.min(0.88, (touch.clientY - rect.top) / rect.height));
      },
      { passive: true }
    );

    function lineIntersectsRect(x1, y1, x2, y2, rx, ry, rw, rh) {
      function segSeg(ax, ay, bx, by, cx, cy, dx, dy) {
        const denom = (dy - cy) * (bx - ax) - (dx - cx) * (by - ay);
        if (denom === 0) return false;
        const uA = ((dx - cx) * (ay - cy) - (dy - cy) * (ax - cx)) / denom;
        const uB = ((bx - ax) * (ay - cy) - (by - ay) * (ax - cx)) / denom;
        return uA >= 0 && uA <= 1 && uB >= 0 && uB <= 1;
      }
      return (
        segSeg(x1, y1, x2, y2, rx, ry, rx + rw, ry) ||
        segSeg(x1, y1, x2, y2, rx + rw, ry, rx + rw, ry + rh) ||
        segSeg(x1, y1, x2, y2, rx, ry + rh, rx + rw, ry + rh) ||
        segSeg(x1, y1, x2, y2, rx, ry, rx, ry + rh)
      );
    }

    function loop() {
      ctx.clearRect(0, 0, width, height);

      ctx.strokeStyle = "rgba(63, 66, 71, 0.25)";
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 24) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += 24) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      const px = player.x * width;
      const py = player.y * height;
      const sx = stalker.x * width;
      const sy = stalker.y * height;
      const ox = obstacle.x * width;
      const oy = obstacle.y * height;
      const ow = obstacle.w * width;
      const oh = obstacle.h * height;

      ctx.fillStyle = "#2A2D31";
      ctx.strokeStyle = "#6A5A74";
      ctx.lineWidth = 1.5;
      ctx.fillRect(ox, oy, ow, oh);
      ctx.strokeRect(ox, oy, ow, oh);

      const occluded = lineIntersectsRect(sx, sy, px, py, ox, oy, ow, oh);
      const dx = px - sx;
      const dy = py - sy;
      const dist = Math.hypot(dx, dy);
      stalker.angle = Math.atan2(dy, dx);

      if (!occluded && dist > 26) {
        stalker.x += (dx / dist) * 0.0022;
        stalker.y += (dy / dist) * 0.0022;
      }

      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(stalker.angle);
      const grad = ctx.createRadialGradient(0, 0, 5, 0, 0, 120);
      if (!occluded) {
        grad.addColorStop(0, "rgba(106, 90, 116, 0.45)");
        grad.addColorStop(1, "rgba(106, 90, 116, 0)");
      } else {
        grad.addColorStop(0, "rgba(85, 107, 94, 0.32)");
        grad.addColorStop(1, "rgba(85, 107, 94, 0)");
      }
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, 120, -0.38, 0.38);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      ctx.beginPath();
      ctx.setLineDash([4, 4]);
      ctx.moveTo(sx, sy);
      ctx.lineTo(px, py);
      ctx.strokeStyle = occluded ? "rgba(85, 107, 94, 0.6)" : "rgba(239, 68, 68, 0.75)";
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = occluded ? "#556B5E" : "#ef4444";
      ctx.beginPath();
      ctx.arc(sx, sy, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#F2F3F5";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = "#F2F3F5";
      ctx.beginPath();
      ctx.arc(px, py, 5, 0, Math.PI * 2);
      ctx.fill();

      const stateLabel = document.getElementById("radar-state-label");
      const losLabel = document.getElementById("radar-los");
      const distLabel = document.getElementById("radar-dist");
      const tensionLabel = document.getElementById("radar-tension");

      if (stateLabel && losLabel && distLabel && tensionLabel) {
        stateLabel.textContent = occluded ? "STATE: DORMANT" : "STATE: HUNTING";
        stateLabel.className = "radar-state " + (occluded ? "is-dormant" : "is-hunting");
        losLabel.textContent = occluded ? "OCCLUDED" : "IN_FRUSTUM";
        distLabel.textContent = `DIST: ${(dist * 0.08).toFixed(1)}m`;
        const tension = Math.min(99, Math.max(18, Math.round(100 - (dist / Math.max(1, width)) * 90)));
        tensionLabel.textContent = `${tension}%`;
      }

      requestAnimationFrame(loop);
    }
    loop();
  }

  /* --- 10. Card Canvases --- */
  function animateCard(canvas, mode) {
    if (!canvas || !canvas.parentElement) return;
    const ctx = canvas.getContext("2d");
    let t = Math.random() * 10;

    function frame() {
      if (!canvas.isConnected) return;
      canvas.width = Math.max(1, canvas.parentElement.clientWidth);
      canvas.height = Math.max(1, canvas.parentElement.clientHeight);
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      t += mode === "fog" ? 0.015 : 0.025;

      if (mode === "frustum") {
        const sweep = Math.sin(t) * 0.45;
        ctx.save();
        ctx.translate(w * 0.22, h * 0.55);
        ctx.rotate(sweep);
        ctx.fillStyle = "rgba(85, 107, 94, 0.22)";
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, w * 0.58, -0.35, 0.35);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "#556B5E";
        ctx.stroke();
        ctx.restore();

        const inCone = Math.abs(sweep) < 0.22;
        ctx.fillStyle = inCone ? "#ef4444" : "#6A5A74";
        ctx.beginPath();
        ctx.arc(w * 0.72, h * 0.55, inCone ? 7 : 5, 0, Math.PI * 2);
        ctx.fill();
      } else if (mode === "grid") {
        const cols = 7;
        const rows = 4;
        for (let i = 0; i < cols; i++) {
          for (let j = 0; j < rows; j++) {
            const x = (i + 1) * (w / (cols + 1));
            const y = (j + 1) * (h / (rows + 1));
            const score = (Math.sin(t + i * 0.8 + j) + 1) * 0.5;
            ctx.fillStyle = score > 0.75 ? "#556B5E" : score > 0.4 ? "#4C3D5A" : "#2A2D31";
            ctx.beginPath();
            ctx.arc(x, y, 3 + score * 3, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      } else {
        for (let layer = 0; layer < 4; layer++) {
          ctx.beginPath();
          ctx.moveTo(0, h);
          for (let x = 0; x <= w; x += 12) {
            const y = h * (0.45 + layer * 0.12) + Math.sin(x * 0.015 + t + layer) * 14;
            ctx.lineTo(x, y);
          }
          ctx.lineTo(w, h);
          ctx.closePath();
          ctx.fillStyle = layer % 2 === 0 ? "rgba(30, 45, 36, 0.7)" : "rgba(26, 20, 29, 0.8)";
          ctx.fill();
          ctx.strokeStyle = "rgba(191, 198, 209, 0.25)";
          ctx.stroke();
        }
        const fogGrad = ctx.createLinearGradient(0, h * 0.4, 0, h);
        fogGrad.addColorStop(0, "rgba(214, 219, 225, 0)");
        fogGrad.addColorStop(1, "rgba(214, 219, 225, 0.22)");
        ctx.fillStyle = fogGrad;
        ctx.fillRect(0, 0, w, h);
      }

      requestAnimationFrame(frame);
    }
    frame();
  }

  function initCardCanvases() {
    document.querySelectorAll('[id^="card-canvas-"]').forEach((c) => {
      if (c.id.startsWith("card-canvas-1")) animateCard(c, "frustum");
      else if (c.id.startsWith("card-canvas-2")) animateCard(c, "grid");
      else animateCard(c, "fog");
    });
  }

  /* --- Init --- */
  updateClock();
  setInterval(updateClock, 1000);
  setupCrtToggle();
  setupCopyEmail();

  dom.langToggle?.addEventListener("click", () => {
    currentLang = currentLang === "en" ? "fr" : "en";
    applyLanguage();
  });

  dom.modalClose?.addEventListener("click", closeCaseModal);
  dom.modal?.addEventListener("click", (e) => {
    if (e.target === dom.modal) closeCaseModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && dom.modal?.classList.contains("is-open")) {
      closeCaseModal();
    }
  });

  renderFilters();
  renderProjects();
  renderStack();

  window.addEventListener("load", () => {
    initHeroRadar();
    initCardCanvases();
  });
})();