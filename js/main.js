/* ==========================================================================
   MAIN SCRIPT — ARELLNOX PORTFOLIO
   ========================================================================== */

(function () {
  "use strict";

  const state = {
    filter: "all",
    vhs: true
  };

  const dom = {
    filters: document.getElementById("project-filters"),
    grid: document.getElementById("projects-grid"),
    stack: document.getElementById("stack-grid"),
    modal: document.getElementById("project-modal"),
    modalBody: document.getElementById("modal-body"),
    modalClose: document.getElementById("modal-close"),
    vhsBtn: document.getElementById("vhs-toggle"),
    copyBtn: document.getElementById("copy-email-btn"),
    copyFeedback: document.getElementById("copy-feedback"),
    radar: document.getElementById("ai-radar-canvas"),
    radarStatus: document.getElementById("radar-status")
  };

  function renderFilters() {
    if (!dom.filters) return;
    dom.filters.innerHTML = "";

    PORTFOLIO_DATA.filters.forEach((f) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-chip" + (f.id === state.filter ? " is-active" : "");
      btn.textContent = f.label;
      btn.addEventListener("click", () => {
        state.filter = f.id;
        renderFilters();
        renderProjects();
      });
      dom.filters.appendChild(btn);
    });
  }

  function buildThumb(project) {
    const wrap = document.createElement("div");
    wrap.className = "project-card__thumb";

    const code = document.createElement("span");
    code.className = "project-card__code";
    code.textContent = project.code;
    wrap.appendChild(code);

    const status = document.createElement("span");
    status.className = "project-card__state";
    status.textContent = project.category.toUpperCase();
    wrap.appendChild(status);

    if (project.preview?.type === "video") {
      const vid = document.createElement("video");
      vid.src = project.preview.src;
      vid.autoplay = true;
      vid.loop = true;
      vid.muted = true;
      vid.playsInline = true;
      wrap.appendChild(vid);
    } else if (project.preview?.type === "image") {
      const img = document.createElement("img");
      img.src = project.preview.src;
      img.alt = project.title;
      img.loading = "lazy";
      wrap.appendChild(img);
    } else {
      const ph = document.createElement("div");
      ph.style.cssText =
        "height:100%;display:flex;align-items:center;justify-content:center;padding:1rem;text-align:center;font-family:var(--font-mono);font-size:var(--text-xs);color:var(--text-muted);";
      ph.textContent = project.preview?.caption || "[SIGNAL_PENDING]";
      wrap.appendChild(ph);
    }

    return wrap;
  }

  function renderProjects() {
    if (!dom.grid) return;
    dom.grid.innerHTML = "";

    const items =
      state.filter === "all"
        ? PORTFOLIO_DATA.projects
        : PORTFOLIO_DATA.projects.filter((p) => p.category === state.filter);

    items.forEach((p) => {
      const card = document.createElement("article");
      card.className = "project-card";

      const body = document.createElement("div");
      body.className = "project-card__body";

      const title = document.createElement("h3");
      title.className = "project-card__title";
      title.textContent = p.title;

      const desc = document.createElement("p");
      desc.className = "project-card__desc";
      desc.textContent = p.summary;

      const tags = document.createElement("ul");
      tags.className = "tags";
      p.tech.forEach((t) => {
        const li = document.createElement("li");
        li.className = "tag";
        li.textContent = t;
        tags.appendChild(li);
      });

      body.append(title, desc, tags);

      const foot = document.createElement("div");
      foot.className = "project-card__foot";

      const eng = document.createElement("span");
      eng.textContent = p.engine;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-chip";
      btn.textContent = "OPEN_LOG >";
      btn.addEventListener("click", () => openModal(p));

      foot.append(eng, btn);
      card.append(buildThumb(p), body, foot);
      dom.grid.appendChild(card);
    });
  }

  function openModal(p) {
    if (!dom.modal || !dom.modalBody) return;

    const links = [];
    if (p.links?.itch) {
      links.push(`<a class="btn-chip" href="${p.links.itch}" target="_blank" rel="noopener noreferrer">ITCH.IO</a>`);
    }
    if (p.links?.repo) {
      links.push(`<a class="btn-chip" href="${p.links.repo}" target="_blank" rel="noopener noreferrer">GITHUB</a>`);
    }

    dom.modalBody.innerHTML = `
      <div class="modal__head">
        <div>
          <p class="eyebrow" style="margin-bottom:4px;">${p.code} // ${p.year}</p>
          <h3 style="font-family:var(--font-mono);font-size:var(--text-xl);">${p.title}</h3>
        </div>
        <div style="display:flex;gap:8px;">${links.join("")}</div>
      </div>
      <div class="modal__block">
        <h4>[01 // TECHNICAL_CHALLENGE]</h4>
        <p>${p.details.problem}</p>
      </div>
      <div class="modal__block">
        <h4>[02 // SYSTEM_ARCHITECTURE]</h4>
        <p>${p.details.architecture}</p>
      </div>
      <div class="modal__block">
        <h4>[03 // OPTIMIZATION_NOTES]</h4>
        <p>${p.details.optimization}</p>
      </div>
    `;

    dom.modal.classList.add("is-open");
    dom.modal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    if (!dom.modal) return;
    dom.modal.classList.remove("is-open");
    dom.modal.setAttribute("aria-hidden", "true");
  }

  function renderStack() {
    if (!dom.stack) return;
    dom.stack.innerHTML = "";

    PORTFOLIO_DATA.stackGroups.forEach((g) => {
      const card = document.createElement("div");
      card.className = "panel-card";

      const h3 = document.createElement("h3");
      h3.className = "panel-card__title";
      h3.textContent = g.title;

      const ul = document.createElement("ul");
      g.items.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = `> ${item}`;
        ul.appendChild(li);
      });

      card.append(h3, ul);
      dom.stack.appendChild(card);
    });
  }

  function setupEvents() {
    dom.vhsBtn?.addEventListener("click", () => {
      state.vhs = !state.vhs;
      document.body.classList.toggle("vhs-off", !state.vhs);
      dom.vhsBtn.textContent = state.vhs ? "VHS: ON" : "VHS: OFF";
      dom.vhsBtn.classList.toggle("is-active", state.vhs);
    });

    dom.copyBtn?.addEventListener("click", async () => {
      const mail = PORTFOLIO_DATA.profile.email;
      try {
        await navigator.clipboard.writeText(mail);
        if (dom.copyFeedback) dom.copyFeedback.textContent = `> COPIED: ${mail}`;
      } catch {
        if (dom.copyFeedback) dom.copyFeedback.textContent = `> ${mail}`;
      }
    });

    dom.modalClose?.addEventListener("click", closeModal);
    dom.modal?.addEventListener("click", (e) => {
      if (e.target === dom.modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

  function setupRadar() {
    const canvas = dom.radar;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    ctx.scale(dpr, dpr);

    const w = rect.width;
    const h = rect.height;

    const target = { x: w * 0.75, y: h * 0.5 };
    const ai = { x: w * 0.2, y: h * 0.5, speed: 0.9 };
    const wall = { x: w * 0.48, y: h * 0.16, width: 10, height: h * 0.68 };

    canvas.addEventListener("pointermove", (e) => {
      const r = canvas.getBoundingClientRect();
      target.x = e.clientX - r.left;
      target.y = e.clientY - r.top;
    });

    function blocked(x1, y1, x2, y2) {
      for (let i = 0; i <= 24; i++) {
        const t = i / 24;
        const px = x1 + (x2 - x1) * t;
        const py = y1 + (y2 - y1) * t;
        if (px >= wall.x && px <= wall.x + wall.width && py >= wall.y && py <= wall.y + wall.height) {
          return true;
        }
      }
      return false;
    }

    function loop() {
      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = "rgba(191, 198, 209, 0.08)";
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 24) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = 0; y < h; y += 24) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }

      const isBlocked = blocked(ai.x, ai.y, target.x, target.y);
      const dx = target.x - ai.x;
      const dy = target.y - ai.y;
      const dist = Math.hypot(dx, dy);

      let label = "FROZEN [IN_SIGHT]";
      if (isBlocked && dist > 18) {
        ai.x += (dx / dist) * ai.speed;
        ai.y += (dy / dist) * ai.speed;
        label = "STALKING [OCCLUDED]";
      }

      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = isBlocked ? "rgba(106, 90, 116, 0.6)" : "rgba(85, 107, 94, 0.75)";
      ctx.beginPath();
      ctx.moveTo(ai.x, ai.y);
      ctx.lineTo(target.x, target.y);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = "#3F4247";
      ctx.fillRect(wall.x, wall.y, wall.width, wall.height);

      ctx.fillStyle = isBlocked ? "#6A5A74" : "#556B5E";
      ctx.beginPath();
      ctx.arc(ai.x, ai.y, 7, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "#F2F3F5";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(target.x, target.y, 6, 0, Math.PI * 2);
      ctx.stroke();

      if (dom.radarStatus) dom.radarStatus.textContent = label;
      requestAnimationFrame(loop);
    }

    loop();
  }

  renderFilters();
  renderProjects();
  renderStack();
  setupEvents();
  setupRadar();
})();