# Knowledge Tower — Local NoSQL Know-How Base & Local LLM RAG

A lightweight, zero-server, file-based **NoSQL document knowledge base** with an offline browser UI (`index.html`), designed as a reusable GitHub starter template for collecting, distilling, and querying personal or team know-how — both by humans and by **local LLMs (e.g., Ollama)** via grounded Retrieval-Augmented Generation (RAG).

---

## Core Concept: The 4-Level Knowledge Tower

Knowledge is not static — it moves upward through four levels of distillation:

| Level | Name | Subtitle | Purpose |
| :---: | :--- | :--- | :--- |
| **L1** | **Foundation** | Raw Capture | Quick notes, definitions, constants, quotes, links, and raw observations. |
| **L2** | **Processing** | Structured Context | Summaries, domain overviews, synthesis matrices, and linked notes. |
| **L3** | **Application** | Playbooks & SOPs | Actionable checklists, proof methods, workflows, and daily protocols. |
| **L4** | **Summit** | Mental Models & Synthesis | High-leverage mental models, unifying theorems, milestones, and trade-offs. |

---

## How It Works: End-to-End Local NoSQL RAG Example

Instead of letting an LLM hallucinate or pull from unverified memory, an agent queries `knowhow-db/db.json` first, extracts only the matching documents, passes them as strict context to a local Ollama model, and cites every source `slug` in the final answer.

```mermaid
flowchart LR
    U["User Query"] --> R["1. Search knowhow-db/db.json<br/>(slug, keywords, category, aliases, content)"]
    R --> C["2. Build Strict Context Payload<br/>(matched documents only)"]
    C --> O["3. Local LLM via Ollama<br/>(e.g. gemma4-12b-twand:latest)"]
    O --> A["4. Grounded Answer<br/>(with slug citations & source labels)"]
```

### Step 1 — User Query

> *"Using ONLY the NoSQL database, find everything about prime numbers."*

### Step 2 — Retrieve Matching Documents from `knowhow-db/db.json`

The retrieval step scans `slug`, `title`, `summary`, `keywords`, `category`/`aliases`, and `content`:

```powershell
$db = Get-Content -Raw -Encoding UTF8 .\knowhow-db\db.json | ConvertFrom-Json
$db.documents | Where-Object {
  ($_.slug + " " + $_.title + " " + $_.summary + " " + $_.content + " " + ($_.keywords -join " ")) -match "prime"
} | Select-Object slug, title, tower_level
```

**Matched entries (4 documents):**
- `math-arithmetic-and-number-theory` (L2)
- `math-historic-milestones` (L4)
- `math-fundamental-theorems` (L4)
- `math-millennium-and-open-problems` (L4)

### Step 3 — Grounded Prompt Payload Sent to Local Ollama

Only the retrieved excerpts are injected into the local LLM request with a strict anti-hallucination rule:

```json
{
  "model": "gemma4-12b-twand:latest",
  "prompt": "Answer the user's question in English: \"Using ONLY the NoSQL database, find everything about prime numbers.\"\n\nCRITICAL RULE: Use EXCLUSIVELY the NoSQL database context provided below. Do not add any external facts, definitions, or examples outside this context. Cite the source document `slug` in parentheses for every bullet point.\n\nNOSQL DATABASE CONTEXT:\n\n[1] slug: math-arithmetic-and-number-theory | title: Arithmetic and Number Theory | level: L2\n- Prime Numbers: The indivisible building blocks of ℤ with exactly two positive divisors.\n- Fundamental Theorem of Arithmetic: Every integer greater than 1 has a unique prime factorization (up to order).\n- Analytic Number Theory: Using complex analysis to study prime distribution and the Riemann zeta function.\n\n[2] slug: math-historic-milestones | title: Major Historical Milestones in Mathematics | level: L4\n- Euclid's Elements (~300 BCE): Formalized the axiomatic-deductive method and proved the infinitude of prime numbers.\n\n[3] slug: math-fundamental-theorems | title: Core Unifying Theorems of Mathematics | level: L4\n- Fundamental Theorem of Arithmetic: Every integer > 1 factors uniquely into prime numbers.\n- Prime Number Theorem: Describes the asymptotic density of prime numbers via x / ln(x).\n\n[4] slug: math-millennium-and-open-problems | title: Millennium Prize Problems and Open Frontiers | level: L4\n- Goldbach Conjecture: Every even integer > 2 is the sum of two primes.\n- Twin Primes Conjecture: There are infinitely many prime pairs separated by 2.\n- (Note: This document also contains the Riemann Hypothesis: All non-trivial zeros of the Riemann zeta function lie on the critical line Re(s) = 1/2 — linked in the database to the Riemann zeta function in [1].)\n\nProvide a clear, concise summary in English based strictly on these 4 entries.",
  "system": "You are a grounded RAG assistant answering strictly in English and exclusively from the provided NoSQL database context. Never add outside knowledge.",
  "think": false,
  "timeout_ms": 120000
}
```

### Step 4 — Grounded Answer Returned to the User

> **[Source: Retrieval / Orchestrator]**  
> Searched `knowhow-db/db.json` and matched 4 entries: `math-arithmetic-and-number-theory`, `math-historic-milestones`, `math-fundamental-theorems`, `math-millennium-and-open-problems`. Their content was passed as the sole context to the local Ollama model (`gemma4-12b-twand:latest`).
>
> **[Source: Local Ollama (`gemma4-12b-twand:latest`)]**  
> Based on the provided NoSQL database, here is the information regarding prime numbers:
>
> - **Definition:** Prime numbers are the indivisible building blocks of ℤ with exactly two positive divisors (`math-arithmetic-and-number-theory`).
> - **Historical Milestones:** Euclid's Elements (~300 BCE) formalized the axiomatic-deductive method and proved that there is an infinitude of prime numbers (`math-historic-milestones`).
> - **Fundamental Theorem of Arithmetic:** Every integer greater than 1 has a unique prime factorization (up to order), or factors uniquely into prime numbers (`math-arithmetic-and-number-theory`, `math-fundamental-theorems`).
> - **Prime Number Theorem:** This theorem describes the asymptotic density of prime numbers via `x / ln(x)` (`math-fundamental-theorems`).
> - **Analytic Number Theory:** Complex analysis is used to study prime distribution and the Riemann zeta function (`math-arithmetic-and-number-theory`).
> - **Conjectures:**
>   - **Goldbach Conjecture:** Every even integer > 2 is the sum of two primes (`math-millennium-and-open-problems`).
>   - **Twin Primes Conjecture:** There are infinitely many prime pairs separated by 2 (`math-millennium-and-open-problems`).

Every statement is traceable to a concrete document `slug` inside `knowhow-db/db.json`, with zero ungrounded outside facts.

---

## Starter Taxonomy Included

The starter dataset in `knowhow-db/db.json` comes pre-configured with **6 domains, 14 subgroups, 25 categories, and 20 documents** organized as **Group → Subgroup → Category**:

1. **Science & Research** — Research Methodology (`scientific-method`, `literature-reviews`, `experimental-design`), Data & Analysis (`statistics-and-metrics`)
2. **Management & Strategy** — Decision Frameworks (`mental-models`), Project & Team Operations (`project-management`, `team-operations`)
3. **Knowledge Systems & PKM** — Methodology (`knowledge-tower`, `taxonomy-and-tagging`), AI & Retrieval (`rag-and-indexing`)
4. **Technology & Engineering** — Software Architecture (`system-design`), DevOps & Automation (`cicd-and-pipelines`)
5. **Productivity & Learning** — Time & Focus (`focus-protocols`), Learning Systems (`memory-and-learning`)
6. **Mathematics** — Foundations & Axioms (`logic-and-set-theory`, `foundational-principles`), Core Branches (`arithmetic-and-number-theory`, `algebra-and-structures`, `geometry-and-topology`, `calculus-and-analysis`, `probability-and-statistics`, `discrete-and-applied-math`), Mathematical Constants (`fundamental-constants`), Achievements & Frontiers (`major-theorems-and-milestones`, `open-problems-and-frontiers`)

---

## Repository Structure

```text
.
├── index.html               # Offline single-file HTML/CSS/JS viewer (no external dependencies)
├── README.md                # Documentation & end-to-end local NoSQL RAG walkthrough
└── knowhow-db/
    ├── db.json              # Source-of-truth NoSQL document database
    ├── db.js                # Auto-generated file:// wrapper (window.KNOWHOW_DB)
    └── sync-db.ps1          # PowerShell helper that validates db.json and rebuilds db.js
```

---

## Quick Start

### Option 1: Open directly from disk (zero setup)
Double-click `index.html`. It automatically loads `knowhow-db/db.js` via `file://` without triggering browser CORS errors.

### Option 2: Load any `db.json` manually
Click **📂 Load db.json** in the top bar of `index.html` and choose any compatible JSON database file directly from disk.

### Option 3: Serve over HTTP (auto-fetches `db.json`)
When opened via a local web server (e.g., `python -m http.server` or GitHub Pages), `index.html` automatically fetches the latest `knowhow-db/db.json`.

---

## Updating the Database

1. Add or edit documents inside `knowhow-db/db.json` following the document schema:
   - `id`: unique identifier (e.g., `sci-003`)
   - `slug`: lowercase kebab-case identifier (e.g., `ab-testing-checklist`)
   - `title`: human-readable title
   - `group`, `subgroup`, `category`: matching IDs from `taxonomy.groups`
   - `tower_level`: integer `1`–`4`
   - `keywords`: lowercase kebab-case tags
   - `summary`: one-sentence overview
   - `content`: document body
   - `relations`: array of related document `slug` values
   - `source`, `created_at`, `updated_at`
2. Sync `db.js` for offline `file://` browsing:
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\knowhow-db\sync-db.ps1
   ```
3. Refresh `index.html`.

---

## License

Use, fork, and adapt freely as a template for your own personal or organizational knowledge base.
