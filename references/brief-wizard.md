# Browser intake before design

Use the [English-language wizard](../assets/brief-wizard/index.html) when a browser form would make gathering a new brief easier or the user requests it. It collects information before design, not opinions about an already-built page. It is an optional alternative to focused conversation, not an approval gate or a form required for every change.

## Start and handoff

Run `node scripts/serve-brief.mjs --open` from the skill checkout, or copy `assets/brief-wizard/` to a permitted project workspace and serve that directory with the host's available tools. `--port 0` selects an available port; `--dir /path/to/copy` serves a copied wizard. If the host cannot open a browser, provide the printed address. Do not claim it opened when only the URL is available.

The interface is English; answers may use the user's preferred language. The renderer uses system fonts and has no external assets, analytics, accounts, API keys or runtime dependencies. It starts with blank project data. Reuse an existing complete brief instead of asking the user to enter it again. When a handoff integration is available and authorized, describe its actual behaviour; the bundled version uses a downloaded package.

The user downloads `design-brief.zip` and supplies it to the agent in the design conversation. Read `design-brief.md` or `design-brief.json` and inspect the supplied material. Preserve explicit requirements and resolve only material gaps before research. The references are user input to inspect later; collecting a URL does not establish that it was researched. A brief authorizes the design work requested in the conversation, not unrelated publication, purchases or external actions.

## Collected information

Three short sections cover the project and its audience and goal; existing material and optional inspiration; and deliverables or practical constraints. A final review enables export. Develop detailed flows, typography, colour, motion and technical choices through research and conversation, unless the user already has requirements.

The core details are name, description, main goal and audience, but every answer can remain open and the brief can be exported as a draft. Optional answers remain open for recommendations. The user can revisit or skip steps and export an explicitly labelled draft with unresolved essentials. Avoid turning optional fields into requirements or importing a previous project's taste as a new default.

For references, collect what interested the user, why it is useful and what should change for their project. A reference can inform a footer, navigation, typography or interaction without determining the whole page. Accept an absence of references and research from the brief. Supplied material is context unless the user specifically requires its use; representative placeholders can support exploration.

## Storage and export

Text is saved locally in `localStorage`; files use IndexedDB. A fresh brief has a separate identifier and the confirmed reset clears its attached files. A returning user resumes the current browser's draft. There is no shared server storage or automatic transfer to the agent.

The ZIP includes Markdown, JSON and available original files under `assets/`. Individual Markdown/JSON exports list attachments without embedding their bytes. There is currently no JSON-import UI. Files are limited to 25 MB each and 100 MB total; the ZIP is uncompressed. Missing files are identified rather than silently represented as included. With storage blocked, the current tab retains data for export and explains that it must be downloaded before leaving.

Do not treat local drafts as backups or assume another person can see the answers. Explain the download-and-share step. Keep an existing project's site navigation separate from these process controls.

## Verification

The portable browser check is `node scripts/check-brief.cjs` with Playwright available. It exercises empty intake, required fields, all sections on desktop and mobile, references, attachment persistence, Unicode ZIP packaging, exports, reset, invalid data and blocked storage. The standalone server is also exercised by the browser check. No real participant study is implied by these functional checks.
