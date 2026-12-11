/* ==========================================================================
   NeoMaths — library.js
   Interactive exercise library : live search, combined filters, URL state,
   sorting, keyboard-friendly, with graceful empty states.
   ========================================================================== */
(function () {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const root = $("[data-results]");
  if (!root) return;

  const data = (window.NEOMATHS_DATA && window.NEOMATHS_DATA.resources) || [];
  const norm = (s) =>
    String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

  const state = {
    q: "",
    subject: "all",
    level: "all",
    type: "all",
    sort: "recent",
  };

  const params = new URLSearchParams(location.search);
  ["q", "subject", "level", "type", "sort"].forEach((k) => {
    if (params.get(k)) state[k] = params.get(k);
  });
  // accept legacy hash for corrections
  if (location.hash === "#corrections") state.type = "corriges";

  const els = {
    q: $("#lib-q"),
    clear: $("[data-clear]"),
    type: $("[data-type]"),
    sort: $("[data-sort]"),
    summary: $("[data-summary]"),
    activeFilters: $("[data-active-filters]"),
  };

  const typeLabels = {
    cours: "Cours",
    resume: "Résumé",
    exercices: "Exercices",
    corriges: "Corrigés",
    devoir: "Devoir surveillé",
    "examen-local": "Examen local",
    "examen-regional": "Examen régional",
    methodes: "Méthodes",
  };

  /* ------------------------------------------------------------- counts */
  function paintCounts() {
    $$("[data-count-subject]").forEach((el) => {
      const k = el.getAttribute("data-count-subject");
      el.textContent = k === "all" ? data.length : data.filter((r) => r.subject === k).length;
    });
  }

  /* ------------------------------------------------------------ results */
  function card(r) {
    const subjectClass = r.subject === "physique" ? "physique" : "maths";
    const subjectBadge = r.subject === "physique" ? "Physique" : "Maths";
    const glyphIcon = r.subject === "physique" ? "flask" : "sigma";
    return `
      <article class="res-card res-card--${subjectClass}" data-slug="${r.slug}">
        <div class="res-card__top">
          <span class="badge badge--${subjectClass}">${subjectBadge}</span>
          <span class="badge badge--level">${r.level}</span>
          <span class="res-card__type">${typeLabels[r.type] || r.typeLabel}</span>
        </div>
        <h3 class="res-card__title"><a href="${r.href}" download>${window.NeoMaths.escapeHtml(r.title)}</a></h3>
        <p class="res-card__desc">${window.NeoMaths.escapeHtml(r.desc)}</p>
        <div class="res-card__meta">
          <span>${r.pages} pages · PDF</span>
          <span>${r.minutes} min</span>
        </div>
        <div class="res-card__foot">
          <div class="res-card__actions">
            <a class="mini-btn mini-btn--gold" href="${r.href}" download>PDF</a>
            <a class="mini-btn mini-btn--view" href="${r.href}" target="_blank" rel="noopener">Aperçu</a>
          </div>
        </div>
      </article>`;
  }

  function apply() {
    let out = data.slice();

    if (state.q.trim()) {
      const words = norm(state.q).split(/\s+/).filter(Boolean);
      out = out.filter((r) => {
        const hay = norm([r.title, r.desc, r.chapter, r.level, r.typeLabel, (r.tags || []).join(" ")].join(" "));
        return words.every((w) => hay.includes(w));
      });
    }
    if (state.subject !== "all") out = out.filter((r) => r.subject === state.subject);
    if (state.level !== "all") out = out.filter((r) => r.level === state.level);
    if (state.type !== "all") out = out.filter((r) => r.type === state.type);

    if (state.sort === "az") out.sort((a, b) => a.title.localeCompare(b.title, "fr"));
    else if (state.sort === "level") out.sort((a, b) => a.level.localeCompare(b.level) || a.title.localeCompare(b.title));

    render(out);
    summary(out.length);
    syncUrl();
  }

  function render(list) {
    if (!list.length) {
      root.innerHTML = `
        <div class="empty-state">
          <span class="empty-state__ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="10.8" cy="10.8" r="6.6"/><path d="M15.8 15.8 21 21"/></svg></span>
          <h3 style="font-family:var(--font-serif);font-size:1.3rem;font-weight:450;color:var(--navy-800)">Aucune fiche ne correspond</h3>
          <p>Essayez un autre mot-clé, ou retirez un filtre. Les nouvelles fiches sont publiées chaque semaine.</p>
          <button class="btn btn--ghost btn--sm" type="button" data-reset>Tout réinitialiser</button>
        </div>`;
      const reset = $("[data-reset]", root);
      if (reset) reset.addEventListener("click", clearAll);
      return;
    }
    root.innerHTML = list.map(card).join("");
  }

  function summary(n) {
    if (!els.summary) return;
    const total = data.length;
    els.summary.innerHTML = n === total
      ? `<b>${total}</b> fiches disponibles`
      : `<b>${n}</b> fiche${n > 1 ? "s" : ""} sur ${total}`;
  }

  function chips() {
    if (!els.activeFilters) return;
    const active = [];
    if (state.q.trim()) active.push(["q", `« ${state.q.trim()} »`]);
    if (state.subject !== "all") active.push(["subject", state.subject === "maths" ? "Mathématiques" : "Physique-Chimie"]);
    if (state.level !== "all") active.push(["level", state.level]);
    if (state.type !== "all") active.push(["type", typeLabels[state.type] || state.type]);
    els.activeFilters.innerHTML = active
      .map(
        ([k, label]) =>
          `<span class="active-filter">${window.NeoMaths.escapeHtml(label)}<button type="button" data-remove="${k}" aria-label="Retirer le filtre ${window.NeoMaths.escapeHtml(label)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></span>`
      )
      .join("");
    $$("[data-remove]", els.activeFilters).forEach((b) =>
      b.addEventListener("click", () => {
        const k = b.getAttribute("data-remove");
        state[k] = k === "subject" || k === "level" || k === "type" ? "all" : "";
        syncInputs();
        run();
      })
    );
  }

  function syncInputs() {
    if (els.q) els.q.value = state.q;
    $$("[data-subject]").forEach((c) => c.setAttribute("aria-pressed", String(state.subject === c.getAttribute("data-subject"))));
    $$("[data-level]").forEach((c) => c.setAttribute("aria-pressed", String(state.level === c.getAttribute("data-level"))));
    if (els.type) els.type.value = state.type;
    if (els.sort) els.sort.value = state.sort;
  }

  function syncUrl() {
    const p = new URLSearchParams();
    if (state.q) p.set("q", state.q);
    if (state.subject !== "all") p.set("subject", state.subject);
    if (state.level !== "all") p.set("level", state.level);
    if (state.type !== "all") p.set("type", state.type);
    if (state.sort !== "recent") p.set("sort", state.sort);
    const url = p.toString() ? `?${p}&` : "";
    history.replaceState(null, "", `exercices.html${url}${location.hash}`);
  }

  function run() {
    apply();
    chips();
  }

  function clearAll() {
    state.q = "";
    state.subject = "all";
    state.level = "all";
    state.type = "all";
    state.sort = "recent";
    syncInputs();
    run();
    // reflect result count without reloading
    const n = $$(".res-card", root).length;
    summary(n);
  }

  /* wire controls */
  let t = null;
  if (els.q) {
    els.q.addEventListener("input", () => {
      state.q = els.q.value;
      clearTimeout(t);
      t = setTimeout(run, 90);
    });
    els.clear && els.clear.addEventListener("click", () => { state.q = ""; els.q.value = ""; run(); els.q.focus(); });
    els.q.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && els.q.value) { e.preventDefault(); state.q = ""; els.q.value = ""; run(); }
    });
  }
  const qParam = params.get("q");
  if (els.q && qParam) els.q.value = qParam;

  $$("[data-subject]").forEach((c) =>
    c.addEventListener("click", () => { state.subject = c.getAttribute("data-subject"); syncInputs(); run(); })
  );
  $$("[data-level]").forEach((c) =>
    c.addEventListener("click", () => { state.level = c.getAttribute("data-level"); syncInputs(); run(); })
  );
  if (els.type) els.type.addEventListener("change", () => { state.type = els.type.value; run(); });
  if (els.sort) els.sort.addEventListener("change", () => { state.sort = els.sort.value; run(); });

  // expose a tiny API for hash / external links
  window.NeoMathsLibrary = { setState: (patch) => { Object.assign(state, patch); syncInputs(); run(); } };

  /* boot */
  paintCounts();
  syncInputs();
  apply();
  chips();
})();
