/* ==========================================================================
   NeoMaths — quiz.js
   Moteur de quiz : filtres matière / niveau / difficulté / longueur,
   correction immédiate, explications, score, bilan par chapitre,
   révision des erreurs, historique local. Aucune dépendance.
   ========================================================================== */
(function () {
  "use strict";

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const root = $("[data-quiz-app]");
  if (!root) return;

  const bank = window.NEOMATHS_QUIZ || { questions: [] };
  const ALL = bank.questions || [];
  const esc = (window.NeoMaths && window.NeoMaths.esc) || ((s) => String(s == null ? "" : s));
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const SUBJECT_LABEL = { maths: "Mathématiques", physique: "Physique-Chimie" };
  const LEVEL_LABEL = { "1APIC": "1ʳᵉ année", "2APIC": "2ᵉ année", "3APIC": "3ᵉ année" };
  const DIFF_LABEL = { 1: "Découverte", 2: "Consolidation", 3: "Examen" };
  const KEYS = ["A", "B", "C", "D"];
  const STORE_HISTORY = "neomaths.quiz.history.v1";
  const STORE_PREFS = "neomaths.quiz.prefs.v1";

  /* ------------------------------------------------------------------ state */
  const DEFAULT_PREFS = { subject: "all", level: "all", difficulty: 0, count: 10 };
  let prefs = Object.assign({}, DEFAULT_PREFS, readJSON(STORE_PREFS) || {});

  let run = null; // current session
  let selected = null; // index of chosen option, or null
  let revealed = false;

  /* --------------------------------------------------------------- helpers */
  function readJSON(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || "null");
    } catch (e) {
      return null;
    }
  }
  function writeJSON(key, v) {
    try {
      localStorage.setItem(key, JSON.stringify(v));
    } catch (e) {
      /* private mode : on continue sans persistance */
    }
  }
  function shuffle(arr, rnd) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = rnd ? Math.floor(rnd() * (i + 1)) : Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function pool(subject, level, difficulty) {
    return ALL.filter(
      (q) =>
        (subject === "all" || q.subject === subject) &&
        (level === "all" || q.level === level) &&
        (!difficulty || q.difficulty === difficulty)
    );
  }
  function subjectKey(q) {
    return q.subject === "physique" ? "phy" : "math";
  }
  function toast(msg) {
    let el = $(".qz-toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "qz-toast";
      el.setAttribute("role", "status");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("is-on");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("is-on"), 2400);
  }

  /* ============================================================== SETUP === */
  function paintSetup() {
    $$("[data-pref-subject]").forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.prefSubject === prefs.subject))
    );
    $$("[data-pref-level]").forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.prefLevel === prefs.level))
    );
    $$("[data-pref-diff]").forEach((b) =>
      b.setAttribute("aria-pressed", String(Number(b.dataset.prefDiff) === Number(prefs.difficulty)))
    );
    $$("[data-pref-count]").forEach((b) =>
      b.setAttribute("aria-pressed", String(Number(b.dataset.prefCount) === Number(prefs.count)))
    );
    $$("[data-count-badge]").forEach((el) => {
      el.textContent = pool(prefs.subject, prefs.level, prefs.difficulty).length;
    });
    const n = pool(prefs.subject, prefs.level, prefs.difficulty).length;
    const startBtn = $("[data-start]");
    if (startBtn) {
      startBtn.disabled = n === 0;
      startBtn.innerHTML =
        n === 0
          ? 'Aucune question pour ces filtres'
          : `Commencer le quiz ${icon("arrow-right", "arrow")}`;
    }
    // breakdown in the rail
    const rail = $("[data-rail-list]");
    if (rail) {
      const rows = [];
      ["1APIC", "2APIC", "3APIC"].forEach((lvl) => {
        const m = pool("maths", lvl, prefs.difficulty).length;
        const p = pool("physique", lvl, prefs.difficulty).length;
        if (!m && !p) return;
        rows.push(
          `<div><span>${lvl} · <b>${m}</b> maths · <b>${p}</b> physique</span><span>${m + p}</span></div>`
        );
      });
      rail.innerHTML = rows.join("");
    }
    const best = $("[data-rail-best]");
    if (best) {
      const hist = readJSON(STORE_HISTORY) || [];
      if (hist.length) {
        const top = hist.reduce((a, b) => (b.pct > a.pct ? b : a), hist[0]);
        best.innerHTML = `${icon("trending-up")} Meilleur score : <b>${top.score}/${top.total}</b> · ${top.label}`;
        best.hidden = false;
      } else {
        best.hidden = true;
      }
    }
    const filterNote = $("[data-setup-note]");
    if (filterNote) {
      const bits = [];
      bits.push(prefs.subject === "all" ? "toutes les matières" : SUBJECT_LABEL[prefs.subject]);
      bits.push(prefs.level === "all" ? "tous les niveaux" : prefs.level);
      bits.push(!prefs.difficulty ? "toutes les difficultés" : "niveau " + DIFF_LABEL[prefs.difficulty].toLowerCase());
      filterNote.textContent = bits.join(" · ");
    }
  }

  function bindSetup() {
    $$("[data-pref-subject]").forEach((b) =>
      b.addEventListener("click", () => {
        prefs.subject = b.dataset.prefSubject;
        persistPrefs();
        paintSetup();
      })
    );
    $$("[data-pref-level]").forEach((b) =>
      b.addEventListener("click", () => {
        prefs.level = b.dataset.prefLevel;
        persistPrefs();
        paintSetup();
      })
    );
    $$("[data-pref-diff]").forEach((b) =>
      b.addEventListener("click", () => {
        prefs.difficulty = Number(b.dataset.prefDiff);
        persistPrefs();
        paintSetup();
      })
    );
    $$("[data-pref-count]").forEach((b) =>
      b.addEventListener("click", () => {
        prefs.count = Number(b.dataset.prefCount);
        persistPrefs();
        paintSetup();
      })
    );
    $$("[data-start]").forEach((b) => b.addEventListener("click", startRun));
    $$("[data-reset-prefs]").forEach((b) =>
      b.addEventListener("click", () => {
        prefs = Object.assign({}, DEFAULT_PREFS);
        persistPrefs();
        paintSetup();
        toast("Filtres réinitialisés");
      })
    );
  }

  function persistPrefs() {
    writeJSON(STORE_PREFS, prefs);
  }

  /* =============================================================== RUN ==== */
  function startRun() {
    const candidates = pool(prefs.subject, prefs.level, prefs.difficulty);
    if (!candidates.length) {
      toast("Aucune question ne correspond à ces filtres.");
      return;
    }
    const wanted = Math.min(prefs.count, candidates.length);
    const picked = pickQuestions(candidates, wanted);

    run = {
      questions: picked,
      index: 0,
      answers: new Array(picked.length).fill(null), // {choice, correct}
      startedAt: Date.now(),
      elapsed: 0,
      label: labelFor(prefs),
      interrupted: false,
    };
    selected = null;
    revealed = false;
    showScreen("play");
    setHeroTitle(run.label);
    paintHud();
    renderQuestion();
    window.scrollTo({ top: root.offsetTop - 90, behavior: reduced ? "auto" : "smooth" });
  }

  /* Draw `wanted` questions: chapters are visited in random order (one question
     at a time, round-robin), and when both subjects are allowed the draw is
     balanced 50/50 so a "toutes matières" quiz never ends up one-sided. */
  function pickQuestions(candidates, wanted) {
    const byChapter = {};
    candidates.forEach((q) => {
      (byChapter[q.chapter] = byChapter[q.chapter] || []).push(q);
    });

    const rotate = (list) => {
      const keys = shuffle(list);
      const out = [];
      let guard = 0;
      while (out.length < wanted && guard < 600) {
        guard++;
        let added = false;
        for (const k of keys) {
          if (out.length >= wanted) break;
          const deck = byChapter[k];
          if (deck && deck.length) {
            out.push(deck.splice(Math.floor(Math.random() * deck.length), 1)[0]);
            added = true;
          }
        }
        if (!added) break;
      }
      return out;
    };

    const subjects = Array.from(new Set(candidates.map((q) => q.subject)));
    if (subjects.length === 1 || wanted < 4) {
      return rotate(Object.keys(byChapter));
    }

    // balanced quota per subject, proportional to the requested length
    const quota = {};
    subjects.forEach((s, i) => {
      quota[s] = Math.floor(wanted / subjects.length) + (i < wanted % subjects.length ? 1 : 0);
    });
    let out = [];
    subjects.forEach((s) => {
      const sub = {};
      candidates
        .filter((q) => q.subject === s)
        .forEach((q) => {
          (sub[q.chapter] = sub[q.chapter] || []).push(q);
        });
      const keys = shuffle(Object.keys(sub));
      const need = Math.min(quota[s], Object.values(sub).reduce((n, d) => n + d.length, 0));
      let guard = 0;
      let taken = 0;
      while (taken < need && guard < 400) {
        guard++;
        for (const k of keys) {
          if (taken >= need) break;
          const deck = sub[k];
          if (deck && deck.length) {
            out.push(deck.splice(Math.floor(Math.random() * deck.length), 1)[0]);
            taken++;
          }
        }
      }
    });
    // top up if a subject had fewer questions than its quota
    if (out.length < wanted) {
      const used = new Set(out.map((q) => q.id));
      out = out.concat(shuffle(candidates.filter((q) => !used.has(q.id))).slice(0, wanted - out.length));
    }
    return shuffle(out);
  }

  function labelFor(p) {
    const parts = [];
    if (p.subject !== "all") parts.push(SUBJECT_LABEL[p.subject]);
    if (p.level !== "all") parts.push(p.level);
    if (p.difficulty) parts.push("questions d’examen");
    return parts.length ? parts.join(" · ") : "Toutes matières · tous niveaux";
  }

  function paintHud() {
    const n = run.questions.length;
    const done = run.index;
    const bar = $("[data-hud-bar]");
    if (bar) bar.style.width = `${(done / n) * 100}%`;
    const count = $("[data-hud-count]");
    if (count) count.innerHTML = `Question <b>${Math.min(done + 1, n)}</b> / ${n}`;
    const sc = $("[data-hud-score]");
    if (sc) {
      const good = run.answers.filter((a) => a && a.correct).length;
      sc.textContent = `${good} bonne${good > 1 ? "s" : ""}`;
    }
  }

  function renderQuestion() {
    const q = run.questions[run.index];
    if (!q) return;
    const card = $("[data-quiz-card]");
    if (card) {
      card.classList.toggle("qz-card--phy", q.subject === "physique");
      card.dataset.subject = q.subject;
    }
    const meta = $("[data-q-meta]");
    if (meta) {
      meta.innerHTML = `
        <span class="badge badge--${q.subject === "physique" ? "physique" : "maths"}">${
        q.subject === "physique" ? "Physique" : "Maths"
      }</span>
        <span class="badge badge--level">${esc(q.level)}</span>
        <span class="badge badge--type">${DIFF_LABEL[q.difficulty]}</span>
        <span class="qz-meta__chapter">${esc(q.chapter)}</span>
        <span class="qz-meta__diff">${dots(q.difficulty)}</span>`;
    }
    const stem = $("[data-q-stem]");
    if (stem) stem.textContent = q.q;

    const box = $("[data-q-answers]");
    if (box) {
      box.innerHTML = q.options
        .map(
          (o, i) => `<button class="qz-answer" type="button" data-choice="${i}"
            aria-label="Réponse ${KEYS[i]} : ${esc(o)}">
            <span class="k" aria-hidden="true">${KEYS[i]}</span><span>${esc(o)}</span>
          </button>`
        )
        .join("");
      $$("[data-choice]", box).forEach((b) =>
        b.addEventListener("click", () => choose(Number(b.dataset.choice)))
      );
    }
    const ex = $("[data-explain]");
    if (ex) {
      ex.className = "qz-explain";
      ex.innerHTML = "";
    }
    const next = $("[data-next]");
    if (next) {
      next.hidden = true;
      next.textContent = run.index === run.questions.length - 1 ? "Voir mon résultat" : "Question suivante";
    }
    const skip = $("[data-skip]");
    if (skip) skip.hidden = false;
    const hint = $("[data-kbd-hint]");
    if (hint) hint.hidden = false;
    selected = null;
    revealed = false;
    paintHud();
  }

  function dots(n) {
    let s = '<span class="qz-dots" aria-hidden="true">';
    for (let i = 1; i <= 3; i++) s += `<i class="${i <= n ? "on" : ""}"></i>`;
    return s + "</span>";
  }

  function choose(i) {
    if (revealed) return;
    const q = run.questions[run.index];
    selected = i;
    revealed = true;
    const correct = i === q.answer;
    run.answers[run.index] = { choice: i, correct };

    $$("[data-choice]").forEach((b) => {
      const idx = Number(b.dataset.choice);
      b.disabled = true;
      if (idx === q.answer) b.classList.add("is-correct");
      else if (idx === i) b.classList.add("is-wrong");
      else b.classList.add("is-muted");
    });

    const ex = $("[data-explain]");
    if (ex) {
      ex.className = "qz-explain is-open " + (correct ? "qz-explain--ok" : "qz-explain--no");
      ex.innerHTML = `
        <div class="qz-explain__head">${icon(correct ? "check" : "x")}
          ${correct ? "Bonne réponse" : "Réponse incorrecte"}
        </div>
        <div class="qz-explain__body">
          ${correct ? "" : `<span class="right-answer">Bonne réponse : ${KEYS[q.answer]}. ${esc(q.options[q.answer])}</span>`}
          ${esc(q.explain)}
        </div>`;
    }
    const next = $("[data-next]");
    if (next) {
      next.hidden = false;
      next.focus({ preventScroll: true });
    }
    const skip = $("[data-skip]");
    if (skip) skip.hidden = true;
    const hint = $("[data-kbd-hint]");
    if (hint) hint.hidden = true;
    paintHud();
  }

  function next() {
    if (!revealed) {
      // next without answering = skip
      if (!confirmSkip()) return;
    }
    if (run.index >= run.questions.length - 1) {
      finish();
      return;
    }
    run.index++;
    renderQuestion();
  }

  function confirmSkip() {
    const q = run.questions[run.index];
    run.answers[run.index] = { choice: null, correct: false, skipped: true };
    return true;
  }

  function skip() {
    if (revealed) return;
    confirmSkip();
    if (run.index >= run.questions.length - 1) {
      finish();
      return;
    }
    run.index++;
    renderQuestion();
  }

  /* ============================================================ RESULTS === */
  function finish() {
    run.elapsed = Math.round((Date.now() - run.startedAt) / 1000);
    const scored = run.answers.map((a, i) => ({ a, q: run.questions[i] }));
    const answered = scored.filter((x) => x.a);
    const good = answered.filter((x) => x.a.correct).length;
    const total = run.questions.length;
    const pct = Math.round((good / total) * 100);

    // breakdown per subject and per chapter
    const bySubject = {};
    const byChapter = {};
    scored.forEach(({ a, q }) => {
      const s = (bySubject[q.subject] = bySubject[q.subject] || { good: 0, n: 0 });
      s.n++;
      if (a && a.correct) s.good++;
      const c = (byChapter[q.chapter] = byChapter[q.chapter] || { good: 0, n: 0, subject: q.subject, level: q.level });
      c.n++;
      if (a && a.correct) c.good++;
    });

    // verdict
    const v = verdictFor(pct, good, total);

    const screen = $("[data-screen-results]");
    if (!screen) return;
    screen.innerHTML = resultMarkup({ good, total, pct, v, bySubject, byChapter, scored, run });
    bindResults();
    showScreen("results");
    setHeroTitle(`Bilan · ${run.label}`);
    paintRing(pct);
    saveHistory({ score: good, total, pct, label: run.label, at: Date.now() });
    window.scrollTo({ top: root.offsetTop - 90, behavior: reduced ? "auto" : "smooth" });
  }

  function verdictFor(pct, good, total) {
    if (pct === 100)
      return { t: "Sans faute. Bravo !", d: "Tout est juste : les automatismes sont en place sur ce tirage. Augmentez la difficulté ou passez au niveau suivant pour continuer à progresser.", tone: "ok" };
    if (pct >= 80)
      return { t: "Très solide.", d: "Quelques détails à consolider, mais la méthode est là. Relisez les explications des questions manquées : c’est là que se gagnent les derniers points.", tone: "ok" };
    if (pct >= 60)
      return { t: "Les bases sont là.", d: "Le niveau est globalement là. Reprenez les questions signalées en rouge, relisez l’explication de chacune, puis refaites ce quiz d’ici deux jours : la répétition fait la différence.", tone: "mid" };
    if (pct >= 40)
      return { t: "Un vrai chantier, mais récupérable.", d: "Certaines notions ne sont pas encore posées. Commencez par les fiches de cours des chapitres listés ci-dessus, puis revenez sur un quiz plus court.", tone: "mid" };
    return { t: "Il faut reprendre les fondamentaux.", d: "Ce n’est pas une question de talent : les notions de base doivent être retravaillées. Un accompagnement régulier change tout — et ce diagnostic est déjà un bon point de départ.", tone: "no" };
  }

  function resultMarkup({ good, total, pct, v, bySubject, byChapter, scored, run }) {
    const skipped = scored.filter((x) => x.a && x.a.skipped).length;
    const wrong = total - good - skipped;
    const subjectRows = Object.keys(bySubject)
      .map((k) => {
        const s = bySubject[k];
        const p = Math.round((s.good / s.n) * 100);
        return `<div class="qz-bd">
          <div class="qz-bd__head"><b>${SUBJECT_LABEL[k]}</b><span>${s.good}/${s.n} · ${p} %</span></div>
          <div class="qz-bd__bar"><i class="${cls(p)}" style="width:${p}%"></i></div>
          <small>${s.n - s.good} question${s.n - s.good > 1 ? "s" : ""} à revoir</small>
        </div>`;
      })
      .join("");
    const chapterRows = Object.keys(byChapter)
      .sort((a, b) => byChapter[a].good / byChapter[a].n - byChapter[b].good / byChapter[b].n)
      .slice(0, 8)
      .map((k) => {
        const c = byChapter[k];
        const p = Math.round((c.good / c.n) * 100);
        return `<div class="qz-bd">
          <div class="qz-bd__head"><b>${esc(k)}</b><span>${c.good}/${c.n}</span></div>
          <div class="qz-bd__bar"><i class="${cls(p)}" style="width:${p}%"></i></div>
          <small>${esc(c.level)} · ${SUBJECT_LABEL[c.subject]}</small>
        </div>`;
      })
      .join("");

    const review = scored
      .map(({ a, q }, i) => {
        const state = !a || a.skipped ? "skip" : a.correct ? "ok" : "no";
        const mark = state === "ok" ? "✓" : state === "no" ? "✕" : "–";
        return `<details class="qz-review__item is-${state}">
          <summary>
            <span class="mark mark--${state}" aria-hidden="true">${mark}</span>
            <span class="qtext"><b style="font-weight:740;color:var(--navy-800)">${i + 1}.</b> ${esc(q.q)}</span>
            <span class="chev">${icon("chevron-down")}</span>
          </summary>
          <div class="qz-review__body">
            ${
              state === "no" || state === "skip"
                ? `<div class="row"><span class="tag tag--good">Bonne réponse</span><span>${KEYS[q.answer]}. ${esc(q.options[q.answer])}</span></div>`
                : ""
            }
            ${
              state === "no" && a && a.choice != null
                ? `<div class="row"><span class="tag tag--you">Votre réponse</span><span>${KEYS[a.choice]}. ${esc(q.options[a.choice])}</span></div>`
                : ""
            }
            ${state === "skip" ? `<div class="row"><span class="tag tag--you">Votre réponse</span><span>Question passée</span></div>` : ""}
            <div class="row"><span class="tag tag--why">Explication</span><span class="explain">${esc(q.explain)}</span></div>
            <div class="row" style="color:var(--ink-4);font-size:.74rem">${esc(q.chapter)} · ${esc(q.level)} · ${SUBJECT_LABEL[q.subject]}${
          q.subject === "maths"
            ? ` · <a href="/exercices.html?subject=maths&level=${q.level}&q=${encodeURIComponent(q.chapter)}" style="color:var(--navy-800);font-weight:700;text-decoration:underline">fiches</a>`
            : ` · <a href="/exercices.html?subject=physique&level=${q.level}&q=${encodeURIComponent(q.chapter)}" style="color:var(--navy-800);font-weight:700;text-decoration:underline">fiches</a>`
        }</div>
          </div>
        </details>`;
      })
      .join("");

    const gid = "qzGrad" + Date.now().toString(36);
    return `<div class="qz-result">
      <div class="qz-score">
        <div class="qz-ring">
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#C0902A"/><stop offset="100%" stop-color="#E5B24C"/>
            </linearGradient></defs>
            <circle class="qz-ring__track" cx="60" cy="60" r="52"/>
            <circle class="qz-ring__val" cx="60" cy="60" r="52" stroke="url(#${gid})"
              stroke-dasharray="${2 * Math.PI * 52}" stroke-dashoffset="${2 * Math.PI * 52}"/>
          </svg>
          <div class="qz-ring__label">
            <span class="qz-ring__pct">${pct} %</span>
            <span class="qz-ring__sub">${good} / ${total} justes</span>
          </div>
        </div>
        <div class="qz-verdict">
          <span class="eyebrow">Résultat · ${esc(run.label)}</span>
          <h2>${v.t}</h2>
          <p>${v.d}</p>
          <div class="qz-verdict__stats">
            <div><b>${good}</b><span>Correctes</span></div>
            <div><b>${wrong}</b><span>Erreurs</span></div>
            <div><b>${skipped}</b><span>Passées</span></div>
            <div><b>${fmtTime(run.elapsed)}</b><span>Temps</span></div>
          </div>
        </div>
      </div>

      <div class="qz-breakdown">${subjectRows}${chapterRows}</div>

      <div>
        <div style="display:flex;align-items:baseline;justify-content:space-between;gap:1rem;flex-wrap:wrap;margin-bottom:.8rem">
          <h3 style="font-size:1.15rem;font-family:var(--font-sans);font-weight:780">Correction détaillée</h3>
          <span style="font-size:.75rem;color:var(--ink-4)">Cliquez une question pour revoir l’explication</span>
        </div>
        <div class="qz-review">${review}</div>
      </div>

      <div class="qz-actions-final">
        <button class="btn btn--gold" type="button" data-again>Refaire avec ces filtres ${icon("refresh")}</button>
        <button class="btn btn--navy" type="button" data-retry-wrong>Rejouer mes erreurs (${wrong + skipped})</button>
        <button class="btn btn--ghost" type="button" data-print>Imprimer le bilan ${icon("printer")}</button>
        <button class="btn btn--ghost" type="button" data-back-setup>Changer de quiz</button>
      </div>
    </div>`;
  }

  function cls(p) {
    return p >= 70 ? "is-high" : p >= 40 ? "is-mid" : "is-low";
  }

  function paintRing(pct) {
    const ring = $(".qz-ring__val");
    if (!ring) return;
    const c = 2 * Math.PI * 52;
    requestAnimationFrame(() => {
      ring.style.strokeDashoffset = String(c - (c * pct) / 100);
    });
  }

  function bindResults() {
    $$("[data-again]").forEach((b) =>
      b.addEventListener("click", () => {
        startRun();
      })
    );
    $$("[data-back-setup]").forEach((b) =>
      b.addEventListener("click", () => {
        showScreen("setup");
        paintSetup();
        window.scrollTo({ top: root.offsetTop - 90, behavior: reduced ? "auto" : "smooth" });
      })
    );
    $$("[data-print]").forEach((b) => b.addEventListener("click", () => window.print()));
    $$("[data-retry-wrong]").forEach((b) =>
      b.addEventListener("click", () => {
        const wrongQs = run.answers
          .map((a, i) => ({ a, q: run.questions[i] }))
          .filter((x) => !x.a || !x.a.correct)
          .map((x) => x.q);
        if (!wrongQs.length) {
          toast("Aucune erreur à rejouer : sans faute !");
          return;
        }
        run = {
          questions: shuffle(wrongQs),
          index: 0,
          answers: new Array(wrongQs.length).fill(null),
          startedAt: Date.now(),
          elapsed: 0,
          label: "Révision des erreurs",
        };
        showScreen("play");
        setHeroTitle("Révision des erreurs");
        paintHud();
        renderQuestion();
      })
    );
  }

  function saveHistory(entry) {
    const hist = readJSON(STORE_HISTORY) || [];
    hist.unshift(entry);
    writeJSON(STORE_HISTORY, hist.slice(0, 12));
    paintHistory();
  }

  function paintHistory() {
    const wrap = $("[data-history]");
    if (!wrap) return;
    const hist = readJSON(STORE_HISTORY) || [];
    if (!hist.length) {
      wrap.hidden = true;
      return;
    }
    wrap.hidden = false;
    const list = $("[data-history-list]", wrap);
    list.innerHTML = hist
      .map(
        (h) => `<div class="qz-history__row">
          <span class="score">${h.score}<em>/${h.total}</em></span>
          <span class="meta">${esc(h.label || "Quiz")}</span>
          <span class="when">${fmtDate(h.at)}</span>
        </div>`
      )
      .join("");
    const clear = $("[data-clear-history]", wrap);
    if (clear && !clear._bound) {
      clear._bound = true;
      clear.addEventListener("click", () => {
        writeJSON(STORE_HISTORY, []);
        paintHistory();
        paintSetup();
        toast("Historique effacé");
      });
    }
  }

  function fmtDate(ts) {
    try {
      return new Date(ts).toLocaleDateString("fr-FR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
    } catch (e) {
      return "";
    }
  }
  function fmtTime(s) {
    if (!isFinite(s) || s <= 0) return "—";
    const m = Math.floor(s / 60);
    const r = s % 60;
    return m ? `${m} min ${String(r).padStart(2, "0")}` : `${r} s`;
  }

  /* ============================================================== SCREENS = */
  let heroTitleHTML = null;

  // Takes PLAIN TEXT (or null to restore the original title). Writing through
  // textContent avoids both HTML injection and double-escaped entities such as
  // "&middot;" showing up literally in the page heading.
  function setHeroTitle(text) {
    const h1 = $(".page-hero h1");
    if (!h1) return;
    if (heroTitleHTML === null) heroTitleHTML = h1.innerHTML;
    if (text === null) {
      h1.innerHTML = heroTitleHTML;
    } else {
      h1.textContent = text;
    }
  }

  function showScreen(name) {
    ["setup", "play", "results"].forEach((k) => {
      const el = $(`[data-screen-${k}]`);
      if (el) el.classList.toggle("is-active", k === name);
    });
    root.classList.toggle("is-running", name !== "setup");
    if (name === "setup") setHeroTitle(null);
  }

  /* ================================================================= INIT = */
  function init() {
    if (!ALL.length) {
      const setup = $("[data-screen-setup]");
      if (setup)
        setup.innerHTML = `<div class="qz-empty">${icon("file-text")}
          <h3>La banque de questions n’a pas pu être chargée</h3>
          <p>Le fichier de données du quiz est absent ou illisible. Rechargez la page ; si le problème persiste, la bibliothèque de fiches reste entièrement accessible.</p>
          <a class="btn btn--navy btn--sm" href="/exercices.html">Ouvrir la bibliothèque ${icon("arrow-right")}</a>
        </div>`;
      return;
    }
    bindSetup();
    paintSetup();
    paintHistory();

    // deep link : /quiz.html?subject=maths&level=3APIC&count=5&difficulty=2&start=1
    const params = new URLSearchParams(location.search);
    if (params.get("subject")) prefs.subject = params.get("subject");
    if (params.get("level")) prefs.level = params.get("level");
    if (params.get("count")) prefs.count = Number(params.get("count")) || 10;
    if (params.get("difficulty")) prefs.difficulty = Number(params.get("difficulty")) || 0;
    if (params.get("level") && LEVEL_LABEL[params.get("level")] === undefined) prefs.level = "all";
    paintSetup();
    if (params.get("start") === "1" && pool(prefs.subject, prefs.level, prefs.difficulty).length) {
      startRun();
    } else {
      showScreen("setup");
    }

    // play screen controls
    const nextBtn = $("[data-next]");
    if (nextBtn) nextBtn.addEventListener("click", next);
    const skipBtn = $("[data-skip]");
    if (skipBtn) skipBtn.addEventListener("click", skip);
    const quit = $("[data-quit]");
    if (quit)
      quit.addEventListener("click", () => {
        showScreen("setup");
        paintSetup();
        toast("Quiz interrompu — rien n’est enregistré");
      });

    // keyboard: A–D / 1–4 to answer, Enter for next
    document.addEventListener("keydown", (e) => {
      const play = $("[data-screen-play]");
      if (!play || !play.classList.contains("is-active")) return;
      if (e.target.matches("input, textarea, select")) return;
      const k = e.key.toLowerCase();
      const map = { a: 0, b: 1, c: 2, d: 3, "1": 0, "2": 1, "3": 2, "4": 3 };
      if (k in map && !revealed) {
        e.preventDefault();
        choose(map[k]);
      } else if (e.key === "Enter" && revealed) {
        e.preventDefault();
        next();
      } else if (k === "s" && !revealed) {
        e.preventDefault();
        skip();
      }
    });
  }

  function icon(name, cls2) {
    const icons = (window.NEOMATHS_ICONS || {})[name] || "";
    return `<svg class="icon ${cls2 || ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${icons}</svg>`;
  }

  init();
})();
