# Design Lab

A Codex skill for turning a design brief into researched, interactive website and application proposals.

## Workflow

1. Start in chat with one open English question about the project. Accept a brief in any language, ask only essential follow-ups and inspect existing material; the browser wizard is available on request. Load relevant design skills, sources and team roles from the outset and map the complete experience before design work.
2. Research relevant live products, UX patterns, visual references, palettes and typography.
3. Turn observed details and their purpose into project-specific ideas; show the synthesis, then build proposals with explicit visual foundations.
4. Present the requested screens and flows in a runnable, full-page preview with a floating bottom navigator. Identify simulated, unimplemented and unverified states clearly.
5. Compare directions, record feedback and choose what to develop.
6. Check substantial directions against the main user goal. Requested audits are delivered as PDFs with evidence and priorities.

The preview fills the browser viewport edge to edge, without a presentation container or device frame. The navigator floats above it and includes previous/next navigation, proposal names and counters, Desktop/Mobile views, research details, comparison, comments, saved elements and direction selection. Local previews keep review state in the browser and offer a copy/export summary to share with the agent.

This repository contains skill instructions, a research source catalog and an optional dependency-free [preview shell](references/preview-shell.md). The shell reuses presentation controls, not product styling. The agent builds the actual project-specific designs; no hosted service is bundled.

## Project workspace and implementation handoff

Generated project material stays inside `.design-lab/`, which the agent adds to the project’s `.gitignore`. Previews, case-specific tools, working media, research, screenshots and review exports belong there; existing user files remain in place. The project root stays available for the application.

The [asset retention policy](references/asset-retention.md) keeps exploration from accumulating unnecessary files. Agents replace redundant captures, clean up reproducible temporary material, and check application, CMS and preview dependencies before removing unused design assets. User originals, selected runtime assets, licenses and concise decision evidence are preserved; uncertain candidates are reported and retained. Cleanup is part of the agent workflow, not an installed background service.

HTML previews are temporary design prototypes with component, data and interaction boundaries that support a later React, Vue or existing-framework implementation. Once implementation is authorized, behavior moves into framework state, events and lifecycle rather than retaining global prototype scripts. Approved application code and required assets then move into the application’s normal source structure. This does not change the shared preview shell or require a framework for every prototype.

## Browser brief wizard

The default intake happens in the conversation. On request, the optional [brief wizard](references/brief-wizard.md) collects a short project brief, available material and practical constraints. It starts blank and runs in English; answers can be written in any language. Existing briefs and small revisions never require filling in the wizard.

```sh
node scripts/serve-brief.mjs --open
```

The local server prints its address and can open the browser. No npm installation is required to use the wizard. Drafts stay in the browser; attachments use IndexedDB. Download a ZIP containing the Markdown/JSON brief and available original files, then share it with the design agent. Downloading alone does not transmit information or start design work. Browser-storage restrictions and missing attachments are surfaced before handoff.

Requested audits are a separate deliverable: a readable PDF with the reviewed version, method, screenshots, prioritised findings, recommendations and limitations. See [goal-focused review](references/goal-review.md). Project evidence and client assets remain in the project rather than becoming bundled skill defaults.

## Install

Clone this repository into your Codex skills directory:

```sh
mkdir -p "${CODEX_HOME:-$HOME/.codex}/skills"
git clone https://github.com/apodimi/design-lab.git "${CODEX_HOME:-$HOME/.codex}/skills/design-lab"
```

Start a new Codex session after installation so the skill can be discovered. If the destination already exists, inspect it before updating rather than overwriting it.

## Use

```text
$design-lab Design an onboarding flow for a tutoring-center management app.
```

```text
$design-lab Redesign our analytics dashboard. Keep the existing brand and compare two directions.
```

```text
$design-lab Θέλω να σχεδιάσουμε μια landing page για την εφαρμογή μου.
```

Automatic discovery is enabled by default. Existing context is reused; you will be asked about decisions that are still missing.

Describe the outcome in ordinary language, for example: "Help me design a neighborhood guide with individual shop pages." When the host selects Design Lab, it routes research, UI/UX, component and critique work to relevant available skills automatically; you do not need to supply a list of specialist skills. If the host does not select it automatically, invoke `$design-lab` once with the same request. Specialist packages are not bundled or auto-installed; missing integrations use the documented fallback.

## Capabilities and optional integrations

For the complete workflow, the host agent needs web research, file creation, frontend implementation and browser preview capabilities. Follow the host's permissions and tool availability. If a capability is unavailable, the agent should explain the gap rather than claim research or preview verification it could not perform.

Design Lab can coordinate installed design skills such as Refero Design, Impeccable, UI UX Pro Max and motion or accessibility specialists. See [optional integrations](references/design-skills.md). They are not included or required; the core workflow can run with the host's available tools. No paid accounts, MCP servers or API keys are bundled. Some research sources restrict access; use accessible alternatives where needed.

The catalog covers live websites, identity and publishing, component demos, motion, typography, UX evidence and accessibility. Relevant specialist skills contribute concrete searches, decisions or reviews; naming a skill does not count as applying it. Reference evidence, project-specific composition checks and comparison of the rendered result against the intended direction support design quality without imposing a fixed aesthetic or source quota.

The [default routing](references/design-skills.md#default-routing) makes specialist selection part of the workflow. [First use and continuity](references/first-use.md) covers capability gaps, reviewable deliverables, ordinary-language feedback and resuming work without repeating the brief.

See the [source catalog](references/sources.md) and [preview requirements](references/presentation.md) for details. Examples are not endorsements of every design pattern in a gallery. Research findings should inform the specific audience and task.

For new visual directions, the [research quality checks](references/research-quality.md) distinguish visual foundations from functional references and help prevent cosmetic variants from being presented as separate researched concepts. Full-page presentation applies from the first preview, without a separate lab masthead or bottom tray reducing the page.

The [project material and feedback guidance](references/project-context.md) covers inspecting supplied assets, adapting selected reference traits into custom designs, and retaining feedback at the right scope. Project-specific taste and client material stay in the project; reusable lessons improve the skill.

Research should contribute ideas, not just styling references. The [observation-to-idea guidance](references/research-quality.md#turn-observations-into-ideas) connects an observed choice to its purpose and a useful transformation for the current brief. A brief provides context rather than automatically prescribing final assets: representative placeholders can demonstrate a design before finished content is available. If you choose to work section by section, the skill follows that pace.

## License

[MIT](LICENSE). Third-party fonts, components, images and reference designs retain their own licenses. This repository does not redistribute the optional skills or third-party assets.
