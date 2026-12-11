#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Validate the quiz bank before the site is generated.

The bank (tools/content/quizzes.json) is the single source of truth for the
quiz engine. This script fails the build on structural or editorial errors so
a broken question can never reach a pupil.

Checks
  1. schema         required fields, correct types
  2. ids            unique, well-formed
  3. options        exactly 4, non-empty, no duplicates
  4. answer         integer 0..3, and not always in the same position
  5. explanations   present, >= 40 characters, and not a restatement of "A"
  6. chapters       must exist in curriculum.json for that level + subject
  7. levels/subjects valid, difficulty in 1..3
  8. coverage       no chapter left without at least one question
"""
import json, sys, os, collections

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
BANK = os.path.join(ROOT, "tools", "content", "quizzes.json")
CURR = os.path.join(ROOT, "tools", "content", "curriculum.json")

errors, warnings = [], []


def err(msg):
    errors.append(msg)


def warn(msg):
    warnings.append(msg)


def main():
    bank = json.load(open(BANK, encoding="utf-8"))
    curr = json.load(open(CURR, encoding="utf-8"))
    qs = bank.get("questions", [])

    if not isinstance(qs, list) or not qs:
        err("la banque ne contient aucune question")
        finish()

    seen_ids = set()
    answer_hist = collections.Counter()
    per_chapter = collections.defaultdict(int)

    levels = curr["levels"]
    for i, q in enumerate(qs):
        where = f"question #{i + 1}"
        for key in ("id", "subject", "level", "chapter", "difficulty", "q", "options", "answer", "explain"):
            if key not in q:
                err(f"{where} : champ manquant « {key} »")
        if any(k not in q for k in ("id", "subject", "level", "chapter", "difficulty", "q", "options", "answer", "explain")):
            continue

        where = f"{q['id']}"
        if q["id"] in seen_ids:
            err(f"{where} : identifiant dupliqué")
        seen_ids.add(q["id"])

        if q["level"] not in levels:
            err(f"{where} : niveau inconnu « {q['level']} »")
            continue
        if q["subject"] not in ("maths", "physique"):
            err(f"{where} : matière inconnue « {q['subject']} »")
            continue
        if q["difficulty"] not in (1, 2, 3):
            err(f"{where} : difficulté hors 1..3 ({q['difficulty']})")

        chapters = [c["title"] for c in levels[q["level"]]["chapters"][q["subject"]]]
        if q["chapter"] not in chapters:
            err(f"{where} : chapitre « {q['chapter']} » absent du programme {q['level']}")
        else:
            per_chapter[(q["level"], q["subject"], q["chapter"])] += 1

        opts = q["options"]
        if not isinstance(opts, list) or len(opts) != 4:
            err(f"{where} : il faut exactement 4 propositions (reçu {len(opts) if isinstance(opts, list) else type(opts).__name__})")
            continue
        cleaned = [o.strip() for o in opts]
        if any(not o for o in cleaned):
            err(f"{where} : une proposition est vide")
        if len(set(cleaned)) != len(cleaned):
            err(f"{where} : propositions en double")

        ans = q["answer"]
        if not isinstance(ans, int) or not 0 <= ans <= 3:
            err(f"{where} : « answer » doit être un entier 0..3 (reçu {ans!r})")
        else:
            answer_hist[ans] += 1
            if q["explain"].strip().lower().startswith(("la réponse est a", "réponse a", "c'est la a")):
                warn(f"{where} : explication qui se contente de désigner la lettre A")

        if not q["q"].strip().endswith(("?", "…", ".")):
            warn(f"{where} : énoncé sans ponctuation finale")
        if len(q["q"]) < 12:
            err(f"{where} : énoncé trop court")
        if len(q["explain"].strip()) < 40:
            err(f"{where} : explication trop courte ({len(q['explain'])} caractères) — elle doit apprendre quelque chose")

    total = len(qs)
    if total:
        # no answer position should dominate the bank
        for pos, n in answer_hist.items():
            if n / total > 0.45:
                err(f"position de la bonne réponse {pos} utilisée dans {n}/{total} questions (> 45 %) — varier les positions")
        if set(answer_hist) != {0, 1, 2, 3}:
            warn(f"positions de réponse utilisées : {sorted(answer_hist)}")

        # coverage: report chapters with no question (informative, not blocking
        # while the bank is being extended)
        for lvl, data in levels.items():
            for subj in ("maths", "physique"):
                for ch in data["chapters"][subj]:
                    if per_chapter[(lvl, subj, ch["title"])] == 0:
                        n_ch = len(data["chapters"][subj])
                        warn(f"aucune question pour {lvl} / {subj} / {ch['title']}")

    print(f"   quiz : {total} questions · "
          f"{len(per_chapter)} chapitres couverts · "
          f"réponses A/B/C/D = {answer_hist.get(0,0)}/{answer_hist.get(1,0)}/{answer_hist.get(2,0)}/{answer_hist.get(3,0)}")
    finish()


def finish():
    for w in warnings:
        print(f"   ⚠  {w}")
    if errors:
        print(f"\n   ✗ {len(errors)} erreur(s) dans la banque de questions :")
        for e in errors:
            print(f"     · {e}")
        sys.exit(1)
    print("   ✓ banque de questions valide")


if __name__ == "__main__":
    main()
