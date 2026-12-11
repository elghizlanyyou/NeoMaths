/* ==========================================================================
   NeoMaths — site.js  v2
   Vanilla ES2020, no dependencies, progressive enhancement.
   Sections
     1 header + reading progress   2 mobile menu      3 search dialog
     4 reveals, counters, meters   5 level tabs       6 FAQ
     7 quiz                        8 contact form      9 misc
   ========================================================================== */
(function () {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const data = window.NEOMATHS_DATA || { resources: [] };

  /* ------------------------------------------------------------------ *
   * 1. Sticky header + reading progress
   * ------------------------------------------------------------------ */
  const header = $(".site-header");
  const progress = $(".progress-bar i");
  let ticking = false;

  function onScroll() {
    const y = window.scrollY;
    if (header) header.classList.toggle("is-stuck", y > 6);
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, (y / max) * 100) : 0;
      progress.style.width = pct.toFixed(2) + "%";
      progress.parentElement.style.opacity = pct > 1 ? "1" : "0";
    }
    ticking = false;
  }
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onScroll);
      }
    },
    { passive: true }
  );
  onScroll();

  /* ------------------------------------------------------------------ *
   * 2. Mobile menu
   * ------------------------------------------------------------------ */
  const menu = $("#mobile-menu");
  const openBtn = $("[data-open-menu]");
  let lastFocus = null;

  function openMenu() {
    if (!menu) return;
    lastFocus = document.activeElement;
    menu.classList.add("is-open");
    menu.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    if (openBtn) openBtn.setAttribute("aria-expanded", "true");
    const links = $$("nav a", menu);
    links.forEach((el, i) => {
      el.tabIndex = 0;
      el.style.transitionDelay = reduced ? "0ms" : 70 + i * 45 + "ms";
    });
    $$("a,button", menu).forEach((el) => (el.tabIndex = 0));
    const close = $("[data-close-menu]", menu);
    if (close) setTimeout(() => close.focus(), 60);
  }
  function closeMenu() {
    if (!menu) return;
    menu.classList.remove("is-open");
    menu.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    if (openBtn) openBtn.setAttribute("aria-expanded", "false");
    $$("nav a", menu).forEach((el) => {
      el.tabIndex = -1;
      el.style.transitionDelay = "0ms";
    });
    if (lastFocus) lastFocus.focus();
  }
  if (openBtn) openBtn.addEventListener("click", openMenu);
  $$("[data-close-menu]").forEach((b) => b.addEventListener("click", closeMenu));
  if (menu) {
    $$("a", menu).forEach((a) => a.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("is-open")) closeMenu();
    });
  }

  /* ------------------------------------------------------------------ *
   * 3. Search dialog (⌘K / Ctrl+K)
   * ------------------------------------------------------------------ */
  const dialog = $("#search-dialog");
  const input = $("#search-input");
  const results = $("[data-search-results]");
  const norm = (s) =>
    String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  const index = (data.resources || []).map((r) => ({
    ...r,
    _hay: norm([r.title, r.desc, r.chapter, r.level, r.typeLabel, (r.tags || []).join(" ")].join(" ")),
  }));

  function openDialog() {
    if (!dialog) return;
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    document.body.classList.add("no-scroll");
    setTimeout(() => input && input.focus(), 40);
    render("");
  }
  function closeDialog() {
    if (!dialog) return;
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
    document.body.classList.remove("no-scroll");
  }
  $$("[data-open-search]").forEach((b) => b.addEventListener("click", openDialog));
  if (dialog) {
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) closeDialog();
    });
    dialog.addEventListener("close", () => document.body.classList.remove("no-scroll"));
    dialog.addEventListener("cancel", () => document.body.classList.remove("no-scroll"));
  }

  function render(query, active = -1) {
    if (!results) return;
    const q = norm(query).trim();
    let list = index;
    if (q) {
      const words = q.split(/\s+/);
      list = index
        .map((r) => {
          let sc = 0;
          words.forEach((w) => {
            const stem = w.length > 5 ? w.slice(0, Math.max(5, w.length - 2)) : w;
            if (norm(r.title).includes(w)) sc += 6;
            else if (norm(r.title).includes(stem)) sc += 4;
            if (norm(r.chapter).includes(w)) sc += 3;
            if ((r.tags || []).some((t) => norm(t).includes(stem))) sc += 2;
            if (r._hay.includes(stem)) sc += 1;
          });
          return { r, sc };
        })
        .filter((x) => x.sc > 0)
        .sort((a, b) => b.sc - a.sc)
        .map((x) => x.r);
    }
    list = list.slice(0, 7);
    if (!list.length) {
      results.innerHTML = `<div class="search-empty">Aucune fiche ne correspond à « ${esc(query)} ».<br>
        <a href="/exercices.html" style="color:var(--navy-800);font-weight:730;text-decoration:underline">Parcourir la bibliothèque</a></div>`;
      return;
    }
    results.innerHTML = list
      .map(
        (r, i) => `<a class="search-result" role="option" aria-selected="${i === active}" href="${r.href}">
        <span class="dot dot--${r.subject === "physique" ? "physique" : "maths"}" aria-hidden="true">${r.subject === "physique" ? "⚛" : "∑"}</span>
        <span><b>${esc(r.title)}</b><small>${esc(r.subjectLabel)} · ${r.level} · ${esc(r.typeLabel)}</small></span></a>`
      )
      .join("");
  }

  if (input) {
    let active = -1;
    input.addEventListener("input", () => {
      active = -1;
      render(input.value);
    });
    input.addEventListener("keydown", (e) => {
      const opts = $$(".search-result", results || document);
      if (e.key === "Escape") {
        // Escape always closes, even inside <input type=search> (Chrome would
        // otherwise only clear the field and keep the dialog mounted).
        e.preventDefault();
        e.stopPropagation();
        closeDialog();
        return;
      }
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        if (!opts.length) return;
        active = e.key === "ArrowDown" ? (active + 1) % opts.length : (active - 1 + opts.length) % opts.length;
        opts.forEach((o, i) => o.setAttribute("aria-selected", String(i === active)));
        opts[active].scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter" && active >= 0 && opts[active]) {
        e.preventDefault();
        window.location.href = opts[active].getAttribute("href");
      }
    });
    const form = $("[data-search-form]");
    if (form)
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const q = input.value.trim();
        window.location.href = "exercices.html" + (q ? "?q=" + encodeURIComponent(q) : "");
      });
  }
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      dialog && dialog.open ? closeDialog() : openDialog();
    }
  });

  /* ------------------------------------------------------------------ *
   * 4. Reveals, counters, meters
   * ------------------------------------------------------------------ */
  // counters: always paint the final value first (print, no-JS-IO safety)
  $$("[data-count]").forEach((el) => {
    el.textContent = fmtCount(el);
    el.dataset.painted = "1";
  });

  function fmtCount(el, v) {
    const target = parseFloat(el.getAttribute("data-count"));
    const dec = parseInt(el.getAttribute("data-decimals") || "0", 10);
    const suffix = el.getAttribute("data-suffix") || "";
    const val = v === undefined ? target : v;
    return (
      val.toLocaleString("fr-FR", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suffix
    );
  }

  function animateCount(el) {
    const target = parseFloat(el.getAttribute("data-count"));
    if (reduced || !isFinite(target)) return;
    const dur = 1400;
    const t0 = performance.now();
    function tick(now) {
      const p = Math.min((now - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmtCount(el, target * eased);
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = fmtCount(el);
    }
    requestAnimationFrame(tick);
  }

  const io =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              entry.target.classList.add("is-inview");
              const c = entry.target.matches("[data-count]") ? entry.target : $("[data-count]", entry.target);
              if (c) animateCount(c);
              const m = entry.target.matches(".meter") ? entry.target : $(".meter", entry.target);
              if (m) m.classList.add("is-inview");
              io.unobserve(entry.target);
            });
          },
          { rootMargin: "0px 0px -6% 0px", threshold: 0.15 }
        )
      : null;

  $$(".reveal, [data-count], .meter").forEach((el) => {
    if (io) io.observe(el);
    else {
      el.classList.add("is-inview");
      if (el.matches("[data-count]")) animateCount(el);
    }
  });

  /* ------------------------------------------------------------------ *
   * 5. Level tabs
   * ------------------------------------------------------------------ */
  const tablist = $(".levels__tabs");
  if (tablist) {
    const tabs = $$(".levels__tab", tablist).filter((t) => t.hasAttribute("data-tab"));
    const panels = $$(".levels__panel");
    const activate = (id) => {
      tabs.forEach((t) => {
        const on = t.getAttribute("data-tab") === id;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
      });
      panels.forEach((p) => {
        const on = p.getAttribute("data-panel") === id;
        p.classList.toggle("is-active", on);
        p.hidden = !on;
      });
      $$(".meter", tablist.parentElement).forEach((m) => m.classList.remove("is-inview"));
      requestAnimationFrame(() => {
        $$(".levels__panel.is-active .meter").forEach((m) => m.classList.add("is-inview"));
      });
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => activate(tab.getAttribute("data-tab")));
      tab.addEventListener("keydown", (e) => {
        let next = null;
        if (e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
        if (e.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === "Home") next = tabs[0];
        if (e.key === "End") next = tabs[tabs.length - 1];
        if (next) {
          e.preventDefault();
          next.focus();
          activate(next.getAttribute("data-tab"));
        }
      });
    });
    const hashLevel = (location.hash || "").replace("#niveau-", "");
    const preset = tabs.find((t) => t.getAttribute("data-tab") === hashLevel);
    if (preset) activate(preset.getAttribute("data-tab"));
  }

  /* ------------------------------------------------------------------ *
   * 6. FAQ
   * ------------------------------------------------------------------ */
  $$(".faq__q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq__item");
      const isOpen = item.classList.contains("is-open");
      $$(".faq__item", item.parentElement).forEach((it) => {
        it.classList.remove("is-open");
        const q = $(".faq__q", it);
        if (q) q.setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* ------------------------------------------------------------------ *
   * 7. Quiz
   * ------------------------------------------------------------------ */
  $$("[data-quiz]").forEach((root) => {
    let questions;
    try {
      questions = JSON.parse(root.getAttribute("data-quiz"));
      if (!Array.isArray(questions) || !questions.length) throw new Error("empty quiz payload");
    } catch (err) {
      console.error("[NeoMaths] Quiz embarqué illisible :", err.message);
      root.innerHTML =
        '<p class="quiz-q">Le quiz n’a pas pu se charger.</p>' +
        '<p class="quiz-feedback"><a href="/quiz.html" style="color:var(--gold-300);text-decoration:underline">Ouvrir le quiz complet</a></p>';
      return;
    }
    let idx = 0;
    let score = 0;
    const qEl = $("[data-quiz-question]", root);
    const optsEl = $("[data-quiz-options]", root);
    const fbEl = $("[data-quiz-feedback]", root);
    const scoreEl = $("[data-quiz-score]", root);
    const bars = $$(".quiz-progress i", root);
    const nextBtn = $("[data-quiz-next]", root);
    const restartBtn = $("[data-quiz-restart]", root);

    function paint() {
      const q = questions[idx];
      qEl.innerHTML = q.q;
      fbEl.textContent = "Choisissez une réponse — l'explication s'affiche ensuite.";
      if (nextBtn) nextBtn.hidden = true;
      if (restartBtn) restartBtn.hidden = true;
      bars.forEach((b, i) => b.classList.toggle("on", i <= idx));
      scoreEl.innerHTML = `Question <b>${idx + 1}</b> / ${questions.length} · Score <b>${score}</b>`;
      optsEl.innerHTML = q.options
        .map(
          (o, i) =>
            `<button class="quiz-opt" type="button" data-i="${i}"><span class="key">${"ABCD"[i]}</span><span>${o}</span></button>`
        )
        .join("");
      $$(".quiz-opt", optsEl).forEach((b) =>
        b.addEventListener("click", () => answer(parseInt(b.dataset.i, 10), b))
      );
    }

    function answer(i, btn) {
      const q = questions[idx];
      const buttons = $$(".quiz-opt", optsEl);
      buttons.forEach((b) => (b.disabled = true));
      buttons[q.answer].classList.add("is-correct");
      if (i === q.answer) {
        score++;
        fbEl.innerHTML = `<strong>Exact.</strong> ${q.explain}`;
      } else {
        btn.classList.add("is-wrong");
        fbEl.innerHTML = `<strong>Pas tout à fait.</strong> ${q.explain}`;
      }
      scoreEl.innerHTML = `Question <b>${idx + 1}</b> / ${questions.length} · Score <b>${score}</b>`;
      if (idx < questions.length - 1) {
        nextBtn.hidden = false;
      } else {
        fbEl.innerHTML += `<br><strong>Terminé — ${score}/${questions.length}.</strong> ${
          score === questions.length ? "Sans faute, bravo." : "Rejouez pour consolider les automatismes."
        }`;
        restartBtn.hidden = false;
      }
    }

    if (nextBtn) nextBtn.addEventListener("click", () => { idx++; paint(); });
    if (restartBtn) restartBtn.addEventListener("click", () => { idx = 0; score = 0; paint(); });
    if (qEl) paint();
  });

  /* ------------------------------------------------------------------ *
   * 8. Contact form
   * ------------------------------------------------------------------ */
  const form = $("[data-contact-form]");
  if (form) {
    const status = $("[data-form-status]");
    const show = (msg, kind) => {
      if (!status) return;
      status.textContent = msg;
      status.className = "form-status is-visible " + (kind === "ok" ? "form-status--ok" : "form-status--err");
    };
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const f = {
        name: form.elements.name.value.trim(),
        email: form.elements.email.value.trim(),
        phone: form.elements.phone ? form.elements.phone.value.trim() : "",
        level: form.elements.level.value,
        subject: form.elements.subject.value,
        message: form.elements.message.value.trim(),
      };
      const missing = [];
      if (!f.name) missing.push("votre nom");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) missing.push("un e-mail valide");
      if (!f.message) missing.push("un message");
      if (missing.length) return show(`Merci d'indiquer ${missing.join(", ")}.`, "err");

      const endpoint = form.getAttribute("data-endpoint");
      if (endpoint) {
        try {
          const res = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(f),
          });
          if (!res.ok) throw new Error(res.status);
          show("Message envoyé. Nous revenons vers vous sous 24 h ouvrées.", "ok");
          form.reset();
        } catch {
          show("L'envoi a échoué. Écrivez-nous directement sur WhatsApp.", "err");
        }
        return;
      }
      // L'adresse vient du formulaire lui-même (data-mailto alimenté par
      // tools/site.json au build) : plus aucune adresse en dur dans le JS.
      const mail = form.getAttribute("data-mailto") || "elghizlanyyou03@gmail.com";
      const subject = `[NeoMaths] ${f.subject} — ${f.level || "Niveau non précisé"}`;
      const body = `Nom : ${f.name}\nE-mail : ${f.email}\n${f.phone ? `Téléphone : ${f.phone}\n` : ""}Niveau : ${f.level || "—"}\nObjet : ${f.subject}\n\n${f.message}\n`;
      show("Votre messagerie s'ouvre avec le message pré-rempli. Vous pouvez aussi nous écrire sur WhatsApp.", "ok");
      window.location.href = `mailto:${mail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  }

  /* ------------------------------------------------------------------ *
   * 9. Misc
   * ------------------------------------------------------------------ */
  $$("[data-current-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
  function esc(s) {
    return String(s == null ? "" : s).replace(
      /[&<>"']/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );
  }
  window.NeoMaths = { esc, escapeHtml: esc, norm };
})();
