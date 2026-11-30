/* ==========================================================================
   MAIN CONTROLLER — ARELLNOX PORTFOLIO
   ========================================================================== */

(function () {
  "use strict";

  const state = {
    activeFilter: "all",
    vhsEnabled: true
  };

  const els = {
    projectsGrid: document.getElementById("projects-grid"),
    filtersContainer: document.getElementById("project-filters"),
    stackGrid: document.getElementById("stack-grid"),
    modal: document.getElementById("project-modal"),
    modalBody: document.getElementById("modal-body"),
    modalClose: document.getElementById("modal-close"),
    vhsToggle: document.getElementById("vhs-toggle"),
    copyEmailBtn: document.getElementById("copy-email-btn"),
    copyFeedback: document.getElementById("copy-feedback"),
    radarCanvas: document.getElementById("ai-radar-canvas"),
    radarStatus: document.getElementById("radar-status")
  };

  /* --- 1. Rendu des Filtres --- */
  function renderFilters() {
    if (!els.filtersContainer) return;
    els.filtersContainer.innerHTML = "";

    PORTFOLIO_DATA.filters.forEach((filter) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-chip" + (filter.id === state.activeFilter ? " is-active" : "");
      btn.textContent = filter.label;
      btn.dataset.filter = filter.id;

      btn.addEventListener("click", () => {
        state.activeFilter = filter.id;
        renderFilters();
        renderProjects();
      });

      els.filtersContainer.appendChild(btn);
    });
  }

  /* --- 2. Rendu des Cartes Projets --- */
  function createMediaPreview(project) {
    const wrapper = document.createElement("div");
    wrapper.className = "project-card__media";

    const badge = document.createElement("span");
    badge.className = "project-card__tag-code";
    badge.textContent = project.code;
    wrapper.appendChild(badge);

    if (project.preview?.type === "video") {
      const video = document.createElement("video");
      video.src = project.preview.src;
      video.autoplay = true;
      video.loop = true;
      video.muted = true;
      video.playsInline = true;
      wrapper.appendChild(video);
    } else if (project.preview?.type === "image") {
      const img = document.createElement("img");
      img.src = project.preview.src;
      img.alt = project.title;
      img.loading = "lazy";
      wrapper.appendChild(img);
    } else {
      const placeholder = document.createElement("div");
      placeholder.style.cssText =
        "height:100%;display:flex;align-items:center;justify-content:center;padding:1rem;text-align:center;font-family:var(--font-mono);font-size:var(--text-xs);color:var(--text-muted);background:repeating-linear-gradient(45deg,rgba(255,255,255,0.015),rgba(255,255,255,0.015) 8px,transparent 8px,transparent 16px);";
      placeholder.textContent = project.preview?.caption || "[NO_SIGNAL // ADD_PREVIEW]";
      wrapper.appendChild(placeholder);
    }

    return wrapper;
  }

  function renderProjects() {
    if (!els.projectsGrid) return;
    els.projectsGrid.innerHTML = "";

    const list =
      state.activeFilter === "all"
        ? PORTFOLIO_DATA.projects
        : PORTFOLIO_DATA.projects.filter((p) => p.category === state.activeFilter);

    list.forEach((project) => {
      const card = document.createElement("article");
      card.className = "project-card";

      const body = document.createElement("div");
      body.className = "project-card__body";

      const title = document.createElement("h3");
      title.className = "project-card__title";
      title.textContent = project.title;

      const summary = document.createElement("p");
      summary.className = "project-card__summary";
      summary.textContent = project.summary;

      const techList = document.createElement("ul");
      techList.className = "tech-list";
      project.tech.forEach((t) => {
        const li = document.createElement("li");
        li.className = "tech-badge";
        li.textContent = t;
        techList.appendChild(li);
      });

      body.append(title, summary, techList);

      const footer = document.createElement("div");
      footer.className = "project-card__footer";

      const engineSpan = document.createElement("span");
      engineSpan.textContent = project.engine;

      const inspectBtn = document.createElement("button");
      inspectBtn.type = "button";
      inspectBtn.className = "btn-chip";
      inspectBtn.textContent = "INSPECT_LOG >";
      inspectBtn.addEventListener("click", () => openModal(project));

      footer.append(engineSpan, inspectBtn);
      card.append(createMediaPreview(project), body, footer);
      els.projectsGrid.appendChild(card);
    });
  }

  /* --- 3. Modale d'Analyse Technique --- */
  function openModal(project) {
    if (!els.modal || !els.modalBody) return;

    const linksHtml = [];
    if (project.links?.itch) {
      linksHtml.push(
        `<a class="btn-chip" href="${project.links.itch}" target="_blank" rel="noopener noreferrer">ITCH.IO</a>`
      );
    }
    if (project.links?.repo) {
      linksHtml.push(
        `<a class="btn-chip" href="${project.links.repo}" target="_blank" rel="noopener noreferrer">GITHUB</a>`
      );
    }

    els.modalBody.innerHTML = `
      <div class="modal__header">
        <div>
          <p style="font-family:var(--font-mono);font-size:var(--text-xs);color:var(--accent-highlight);">${project.code} · ${project.year}</p>
          <h3 style="font-family:var(--font-mono);font-size:var(--text-xl);margin-top:4px;">${project.title}</h3>
        </div>
        <div style="display:flex;gap:8px;">${linksHtml.join("")}</div>
      </div>
      <div class="modal__section">
        <h4>[01 // TECHNICAL_CHALLENGE]</h4>
        <p style="color:var(--text-secondary);font-size:var(--text-sm);">${project.details.problem}</p>
      </div>
      <div class="modal__section">
        <h4>[02 // SYSTEM_ARCHITECTURE]</h4>
        <p style="color:var(--text-secondary);font-size:var(--text-sm);">${project.details.architecture}</p>
      </div>
      <div class="modal__section">
        <h4>[03 // OPTIMIZATION_NOTES]</h4>
        <p style="color:var(--text-secondary);font-size:var(--text-sm);">${project.details.optimization}</p>
      </div>
    `;

    els.modal.classList.add("is-open");
    els.modal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    if (!els.modal) return;
    els.modal.classList.remove("is-open");
    els.modal.setAttribute("aria-hidden", "true");
  }

  /* --- 4. Rendu de la Stack --- */
  function renderStack() {
    if (!els.stackGrid) return;
    els.stackGrid.innerHTML = "";

    PORTFOLIO_DATA.stackGroups.forEach((group) => {
      const box = document.createElement("div");
      box.className = "stack-box";

      const heading = document.createElement("h3");
      heading.className = "stack-box__title";
      heading.textContent = group.title;

      const ul = document.createElement("ul");
      group.items.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = `> ${item}`;
        ul.appendChild(li);
      });

      box.append(heading, ul);
      els.stackGrid.appendChild(box);
    });
  }

  /* --- 5. Toggle VHS & Copie Email --- */
  function setupControls() {
    if (els.vhsToggle) {
      els.vhsToggle.addEventListener("click", () => {
        state.vhsEnabled = !state.vhsEnabled;
        document.body.classList.toggle("vhs-off", !state.vhsEnabled);
        els.vhsToggle.textContent = state.vhsEnabled ? "VHS: ON" : "VHS: OFF";
        els.vhsToggle.classList.toggle("is-active", state.vhsEnabled);
      });
    }

    if (els.copyEmailBtn) {
      els.copyEmailBtn.addEventListener("click", async () => {
        const email = PORTFOLIO_DATA.profile.email;
        try {
          await navigator.clipboard.writeText(email);
          if (els.copyFeedback) {
            els.copyFeedback.textContent = `> COPIED: ${email}`;
          }
        } catch {
          if (els.copyFeedback) {
            els.copyFeedback.textContent = `> ${email}`;
          }
        }
      });
    }

    if (els.modalClose) {
      els.modalClose.addEventListener("click", closeModal);
    }
    if (els.modal) {
      els.modal.addEventListener("click", (e) => {
        if (e.target === els.modal) closeModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

  /* --- 6. Petit Radar IA Interactif (Reverse Weeping Angel) --- */
  function setupRadar() {
    const canvas = els.radarCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    ctx.scale(dpr, dpr);

    const w = rect.width;
    const h = rect.height;

    const target = { x: w * 0.72, y: h * 0.5 };
    const ai = { x: w * 0.22, y: h * 0.5, speed: 0.9 };
    const wall = { x: w * 0.48, y: h * 0.18, width: 10, height: h * 0.64 };

    canvas.addEventListener("pointermove", (e) => {
      const r = canvas.getBoundingClientRect();
      target.x = e.clientX - r.left;
      target.y = e.clientY - r.top;
    });

    function isLineBlockedByWall(x1, y1, x2, y2) {
      // Vérification simple d'intersection segment / rectangle (mur d'occlusion)
      const left = wall.x;
      const right = wall.x + wall.width;
      const top = wall.y;
      const bottom = wall.y + wall.height;

      const steps = 24;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const px = x1 + (x2 - x1) * t;
        const py = y1 + (y2 - y1) * t;
        if (px >= left && px <= right && py >= top && py <= bottom) {
          return true;
        }
      }
      return false;
    }

    function tick() {
      ctx.clearRect(0, 0, w, h);

      // Grille discrète
      ctx.strokeStyle = "rgba(191, 198, 209, 0.07)";
      ctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 24) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = 0; gy < h; gy += 24) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      const occluded = isLineBlockedByWall(ai.x, ai.y, target.x, target.y);
      const dx = target.x - ai.x;
      const dy = target.y - ai.y;
      const dist = Math.hypot(dx, dy);

      // Règle "Reverse Weeping Angel" : avance si la cible est hors de vue (occultée) et assez proche
      let stateLabel = "FROZEN [OBSERVED]";
      if (occluded && dist > 18) {
        ai.x += (dx / dist) * ai.speed;
        ai.y += (dy / dist) * ai.speed;
        stateLabel = "STALKING [UNOBSERVED]";
      } else if (!occluded) {
        stateLabel = "FROZEN [LINE_OF_SIGHT]";
      }

      // Ligne de détection
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = occluded ? "rgba(106, 90, 116, 0.45)" : "rgba(85, 107, 94, 0.65)";
      ctx.beginPath();
      ctx.moveTo(ai.x, ai.y);
      ctx.lineTo(target.x, target.y);
      ctx.stroke();
      ctx.restore();

      // Mur d'occlusion
      ctx.fillStyle = "#3F4247";
      ctx.fillRect(wall.x, wall.y, wall.width, wall.height);

      // Entité IA
      ctx.fillStyle = occluded ? "#6A5A74" : "#556B5E";
      ctx.beginPath();
      ctx.arc(ai.x, ai.y, 7, 0, Math.PI * 2);
      ctx.fill();

      // Joueur / Cible (curseur)
      ctx.strokeStyle = "#F2F3F5";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(target.x, target.y, 6, 0, Math.PI * 2);
      ctx.stroke();

      if (els.radarStatus) {
        els.radarStatus.textContent = stateLabel;
      }

      requestAnimationFrame(tick);
    }

    tick();
  }

  /* --- Initialisation --- */
  renderFilters();
  renderProjects();
  renderStack();
  setupControls();
  setupRadar();
})();