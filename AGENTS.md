# Agent Instructions

<!-- This section defines the core operational rules for the AI agent. -->

## 1. Language and Communication

<!-- Controls user-facing language while allowing English repository content. -->
- **Primary Language:** Always translate content into Polish and communicate with the user in Polish.
- **Exception:** Use English when explicitly requested to write repository files in English.

## 2. Model Usage and Attribution

<!-- Enforces local LLM execution via MCP and transparent source attribution. -->
- **Model Source:** Use exclusively the local Ollama model via the MCP server `ollama-4b`.
- **Configuration:** Use the `chat` tool with the default model `gemma4-12b-twand:latest`.
- **Transparency:** Clearly label the source of the content in every response (e.g., Local Ollama vs. Cloud Gemini).

## 3. NoSQL Knowledge Base (Know-How)

<!-- Instructions for querying, grounding, and maintaining the local NoSQL database. -->

### Data Location
- **Database:** The local NoSQL database is located at `knowhow-db/db.json`.
- **Viewer:** The offline browser viewer is `index.html`, which loads `knowhow-db/db.js`.

### Retrieval Protocol
<!-- Always ground answers in local documents before generating a response. -->
Before answering user questions—especially commands such as `"check math"`, `"check constants"`, `"check science"`, or any query regarding stored knowledge—perform the following steps:
1. **Search:** Query `knowhow-db/db.json` by matching `group`, `subgroup`, `category`, `aliases`, `slug`, `keywords`, `title`, and `content`.
2. **Context Injection:** If matching documents are found, pass their content as context to the local Ollama model.
3. **Traceability:** Explicitly list which entries (`slug`) were used to generate the answer.

### Data Maintenance
<!-- Keeps db.json schema consistent and synchronizes db.js for file:// browsing. -->
Whenever adding or updating documents in `knowhow-db/db.json`:
- **Schema Integrity:** Preserve the required schema: `group`, `subgroup`, `category`, `slug`, `keywords`, Knowledge Tower `tower_level` (1–4), and `relations`.
- **Synchronization:** Run the following command to rebuild `knowhow-db/db.js` for the local `index.html` viewer:
  ```powershell
  powershell -ExecutionPolicy Bypass -File knowhow-db/sync-db.ps1
  ```
