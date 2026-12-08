# STEM-тести І семестру — план

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Два JSON-набори питань для vseosvita: підсумковий тест STEM (24) і наскрізна історія «Чим ми дихаємо?» (18).

**Architecture:** Контент у `questions/*.json` у форматі, який читає `create --load-questions`; структурну коректність перевіряє тест на Node test runner.

**Tech Stack:** Node 18+, `node --test`.

**Spec:** `docs/superpowers/specs/2026-12-08-stem-tests-design.md`

## Global Constraints
- Формат: масив `{type, question, answers:[{text, correct}]}`; `type` ∈ `single|multiple|text`.
- `single`: рівно 4 варіанти, рівно 1 правильний. `multiple`: 5–6 варіантів, ≥2 правильні, ≥1 хибний. `text`: усі answers правильні, кожен ≤ 20 символів.
- Українська, звертання на «ти», гендерно нейтрально.
- Підсумковий: 24 питання (~12/7/5), теми 1–16 у порядку календаря. Історія: 18 (~9/5/4), герої й цифри сталі.

## Review Focus
- Поле вводу з кількома допустимими написаннями (напр. «209» vs «209 грн») — формулювання питання має явно казати «лише число»; тест перевіряє, що в `text`-питанні є «Впиши».
- Дублікати варіантів у одному питанні — тест на унікальність `answers[].text`.
- Правильна відповідь завжди найдовша/перша — тест: позиція правильної в `single` не однакова в усіх питаннях.
- Арифметика історії (кошторис, ризик, тиждень) — звіряється вручну під час рев'ю, одні й ті самі числа скрізь.

---

### Task 1: Валідатор наборів
**Files:** Create `tests/stem-questions.test.js`
- [ ] Тест для кожного з двох файлів: масив; кількість (24 / 18); правила Global Constraints; унікальні варіанти; у `text` є «Впиши»; ≥2 різні позиції правильної в `single`.
- [ ] `npm test` → FAIL (файлів ще немає).

### Task 2: Підсумковий тест
**Files:** Create `questions/2026-12-08T10-00_STEM_Підсумковий_1_семестр.json`
- [ ] Написати 24 питання за темами 1–16 (джерела: назви тем, `new_school/lessons/1[3-6]-stem-*`, `lessons/stem-cases`, тест уроку 16 — переформульовано).
- [ ] `npm test` → блок підсумкового PASS.

### Task 3: Наскрізна історія
**Files:** Create `questions/2026-12-08T10-10_STEM_Наскрізна_історія.json`
- [ ] Написати 18 питань по арці спеки, з пастками уроків.
- [ ] `npm test` → усе PASS. Коміт — лише на прохання користувача.
