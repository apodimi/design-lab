---
name: design-lab
description: Research, prototype and review websites or apps from an ordinary-language brief. Show interactive designs, journeys and relevant multidisciplinary coverage without committing to a particular platform.
---

# Design Lab

## Explain the journey and inputs

Start a new or unclear engagement in the conversation with one open English question inviting a natural-language brief, unless the user requests another language. The user may answer in any language. Reuse known answers and material; do not require a form or a file. Use [brief and first-use flow](references/first-use.md), and offer the browser wizard only if the user requests it. Ask follow-up questions only when missing information materially blocks the next step; make reasonable assumptions for delegated choices. Describe the actual handoff for any browser form; do not imply its local data reaches the agent automatically.

## Start with the complete design workflow

At the beginning of every new design, redesign or substantial exploration, load the available project context, [source catalog](references/sources.md), [design skill routing](references/design-skills.md), [research quality](references/research-quality.md), [team and flow review](references/team-flow-review.md), and presentation requirements before creating visual work. Discover and read all available skills relevant to the brief; use the relevant team roles, research tools and user-provided sources proactively. Do not wait for the user to request each skill, source, journey or screen. Respect invocation rules, tool availability and the user's scope; unavailable integrations require a documented fallback, not invented research or automatic installation.

For a complete product or shop, identify the full scope and map the principal journeys, supporting screens, transitions and important states from entry through completion before building. Research real visual examples, comparable product screens and multi-step flows, then show a specific synthesis and source-backed direction before implementation. Carry that direction across the entire requested experience, not just the home page. Deliver the mapped flows as navigable, full-page designs where requested, with realistic prototype interactions and a clear map from each screen to its states. Mark missing or simulated views and integrations explicitly; a three-page mockup or a modal cannot stand in for a complete checkout. If breadth or validation cannot be completed, continue the authorized work and report the exact outstanding items instead of presenting a partial flow as complete. Small fixes and research-only requests retain their explicit scope.

## Cover the experience with the team

For substantive exploration or review, apply the multidisciplinary roles and proportional coverage in [team and flow review](references/team-flow-review.md), using the bundled [Omada team](references/omada.md). The team is part of this skill and does not require a separate installation. One lead integrates decisions; independent agents are optional and used only when available, permitted and worthwhile. Do not claim independent review when performed by one agent. Do not turn a design brief into authorization for deployment, production changes, tracking or purchases.

Show a navigable map of relevant screens, transitions and important states for multi-step experiences, linked to the actual preview where feasible. Make coverage and evidence understandable: inspected/tested, partial, outstanding or not applicable. A prototype, design assessment, automated check and live verification are distinct; never imply that backend, security, SEO or actual user testing has been verified from a mockup. Do not manufacture exhaustive scenarios or mark unexamined work complete.

Scale research, specialist work, variants, artifacts and verification to impact and task scope. Reuse existing context, previews, components and prior evidence; recheck affected journeys after changes. Keep records compact and do not generate parallel applications or redundant reports. Never automatically delete user work, feedback, selected directions or assets. Do not claim a particular cost saving or complete security, search ranking or AI visibility.

## Clarify the brief first

When the brief is not yet supplied, begin by asking in English, unless the user requests another language: “What would you like to create? Tell me about your idea in as much or as little detail as you like.” Accept the answer in any language. Infer product, audience and goal where possible from the brief and project context. Ask concise follow-up questions only if a missing decision materially blocks research or design. Let the user delegate visual, technical and other choices; develop them through research and discussion instead of asking for a long list up front.

Wait for answers to questions that determine the brief before choosing a direction or starting the deep research. Continue independent inspection of existing project context while waiting. When the user has already supplied a complete brief, summarize that understanding instead of repeating questions. If the user delegates choices, make and state reasonable assumptions.

If the user explicitly requests browser-based intake, use the optional English-language [brief wizard](references/brief-wizard.md). It collects the project, audience and goal, any existing material or inspiration, and practical constraints in three short sections. Defer detailed design and implementation choices to research and later discussion unless the user volunteers them. Keep known context and unresolved choices visible; do not make a user repeat a complete brief or complete a long form for a minor revision. This intake is separate from reviewing an existing design.

Before choosing a visual direction, inspect available project context and carry forward the user's feedback using [project material and feedback](references/project-context.md). Use the brief to understand intent, audience and constraints; supplied examples and assets are not automatically mandatory production content. Use representative placeholders where they help demonstrate the design, respecting explicit requirements to use particular material. Keep project-specific preferences in the project; generalize only the reusable method into the skill.

## Keep design exploration in its own workspace

Before generating project-specific design material, create `.design-lab/` inside the project and add `.design-lab/` to the project’s `.gitignore`, preserving its existing entries. This folder contains all material generated or copied for the exploration: previews, case-specific tools, reference notes, downloaded or generated media, screenshots, feedback exports, audits and temporary build dependencies. Organize it using [the workspace and component handoff guide](references/framework-handoff.md); do not scatter these files or a separate prototype application across the project root.

Read user-supplied assets in their existing locations; do not move or delete them without authorization. If a standalone preview requires working copies, put those copies under `.design-lab/`. Keep secrets out of the design workspace. When working on this skill itself, its own maintained examples and tools remain source files; this rule concerns artifacts generated for a user project.

For substantial exploration, keep a short local handoff note identifying the brief, selected direction, preview entry point, framework target when known, component boundaries and custom behavior still requiring migration. Ignored previews are local working material; include only requested deliverables in an authorized handoff or publication.

## Limit generated material and clean up after exploration

Apply [asset retention and cleanup](references/asset-retention.md) during iteration, when directions are retired, and after the selected design has been handed off and verified. Reuse working assets and replace redundant captures rather than accumulating copies. Keep brief ownership, current uses and retention intent in the existing project notes when they are not obvious.

Clean up known agent-generated, reproducible temporary files within the authorized workspace when they are no longer in use. Before removing design assets, check code, styles, data/CMS references and active previews; missing imports alone do not prove an asset is unused. Preserve user originals, selected runtime assets, required licenses and compact decision evidence. Keep uncertain candidates and explain the gap. Report actual space reclaimed and what remains; moving files into another local archive does not free disk space.

## Prototype for a framework handoff

Plain HTML/CSS and small JavaScript interactions are suitable for fast standalone design exploration. Organize them around meaningful component boundaries, data and UI states so the selected design can move into the project’s framework, such as React or Vue. In an existing application, work in its stack directly unless the user requests an isolated prototype. Do not select or install a framework merely because a future migration is possible.

Separate content from rendering and interaction logic, and keep product behavior separate from presentation controls. Avoid global state and document-wide selectors where they couple unrelated widgets. Capture relevant loading, empty, error, keyboard and reduced-motion behavior without building a speculative framework for a visual prototype.

When the user asks to turn a selected prototype into an application, translate its behavior into that framework’s components, state, events and lifecycle with cleanup. Copying HTML into JSX or Vue templates while retaining global script loaders is not a completed migration. Keep public content, links and metadata available for SEO; isolate client behavior to interactive components. Reuse existing primitives and consider maintained libraries where they remove meaningful complexity; retain justified custom artwork and interactions.

Before implementing a nontrivial component or interaction, research implementation options for the actual stack. Check native/framework capabilities and installed dependencies first, then inspect maintained library candidates and their primary documentation or demos. Compare relevant accessibility, framework/SSR compatibility, maintenance, licensing and integration cost. Record the choice and the meaningful custom behavior that remains in the handoff; do not reinvent standard dialogs, carousels, map bindings, export formats or persistence infrastructure by default. Scale this research to the change, and do not install dependencies without the user’s authorization.

Move approved application code and required runtime assets from the design workspace into the application’s normal source structure during the authorized implementation. Preserve the approved appearance, and verify the actual user journeys after conversion. Do not move an existing application or rewrite the shared Design Lab tools merely to satisfy the preview-folder convention.

## Research before design

After clarifying the brief, conduct in-depth research relevant to the product, audience, platform and requested scope. Use existing project context and user references. Preserve an established design system when the task calls for it. Scale research to the change; a small adjustment needs focused research rather than a full exploration.

Research comparable products and relevant live experiences alongside curated galleries. Explore UX and flows, visual composition, color, typography and accessibility as relevant to the brief. Depth means inspecting useful examples and explaining decisions, rather than collecting large lists of links. Compare plausible approaches and use the findings to create distinct, coherent proposals when alternatives are appropriate. Do not prescribe a fixed number of proposals; follow the user's scope or choose a useful number for comparison.

Read [sources](references/sources.md) at the start and actively investigate appropriate sources for the brief, including those the user has supplied. Do not equate opening a catalog homepage with inspecting examples. Inspect actual reference pages and, for visual conclusions, their screenshots or rendered interfaces. Follow links to live products when useful to understand responsive layouts and interactions.

When the user requests the source plan first, present the intended sources and their roles before browsing them. Separate live-site research, visual identity, component behavior and UX evidence. If they explicitly request coverage of the full catalog, track inspected, inaccessible and irrelevant sources honestly; visiting a homepage does not establish that its examples were studied.

Distinguish visual inspiration, observed product patterns, UX research and accessibility requirements. A gallery example or UX heuristic alone does not establish that a design works for this project's users. Do not claim user testing has occurred from desk research.

Turn research into project-specific ideas using [observation, purpose and transformation](references/research-quality.md#turn-observations-into-ideas). Look beyond whole-page styles and heroes: a footer, directory, detail view or small interaction can suggest a different role in this product. Propose useful opportunities without waiting for the user to invent every adaptation. Derive ideas from the brief and observed principles rather than copying the reference's section sequence, wording or feature set; select what belongs within scope.

Return a concise research synthesis with specific reference links, what was observed, why it is useful and how it changes in this project. Include the strongest proposed ideas and relevant tradeoffs, not just source names or styling traits. If sources are inaccessible or require unavailable account access, disclose the gap and use accessible alternatives; do not imply they were inspected.

For new visual directions or a substantial redesign, read [research quality and direction checks](references/research-quality.md) before implementation. Show the research synthesis before building proposals; a list of concept names or a set of generic product references is not a substitute for visual research. When the user requests many alternatives, research enough distinct visual foundations to support that breadth instead of multiplying a small set of layouts.

For color, propose functional roles and actual values rather than loose swatches. Check contrast on the combinations used. For typography, [compare candidates in context](references/research-quality.md#choose-typography-for-the-direction) rather than repeatedly defaulting to a familiar family. Check language coverage, including Greek when relevant, and font licensing before adopting a font.

## Present designs with a bottom navigator

Present design results as a runnable interactive preview that fills the browser viewport edge to edge, with a floating bottom navigator, following [presentation requirements](references/presentation.md). Render the actual proposed page or screen directly on the full-page canvas, without a constrained presentation container. A text report or a board of miniature screenshots alone does not satisfy this presentation preference.

Keep research findings concise and available alongside the preview, with source links and the rationale for each proposal. Open or supply a working preview entry point and verify that the navigation and demonstrated interactions function before delivery. Build within the available workspace and tools; external publication is not implied.

For standalone previews, the optional [preview shell](references/preview-shell.md) supplies navigation, comparison and local review storage. Reuse its presentation mechanics when helpful; design the actual project pages independently. It is not a product theme or a substitute for the proposed interface.

Carry explicit presentation preferences forward through revisions. Full-page presentation is the default from the first preview, not a refinement to defer until after visual design. If the user rejects the directions as generic or insufficiently researched, revisit the references and the decisions they support before generating more variants. If the user asks only for research, present the inspected references without changing the prototypes.

For substantial directions, check the rendered hierarchy and important journeys against the primary user goal using [goal-focused review](references/goal-review.md). Scale the check to the work. When an audit is requested, deliver the findings as a visually verified PDF, distinguishing observations, expert interpretation, automated checks and participant evidence. The intake wizard is not the audit deliverable.

## Use existing design skills

On each design request, automatically select and apply relevant available skills using the [default routing](references/design-skills.md#default-routing). The user describes the outcome; they do not need to name skills, libraries or research tools. Reuse known capabilities and already-read instructions when still current. Read selected skill instructions before applying them and respect their invocation rules, the user's direction and the authorized scope.

For substantial design work, use the [skill application guidance](references/design-skills.md#apply-skills-to-decisions) to assign concrete roles. Execute relevant searches, tools or review workflows where available, inspect their results and show which decisions they informed. Listing skill names or reading entrypoints alone is not evidence that their workflow was applied. Keep one coherent visual direction when recommendations conflict.

Specialist packages are optional to install; routing and relevant application are the default behavior when they are available. Discover installed skills and distinguish them from working CLI/MCP access. If an integration is missing, carry out the research and design workflow with available capabilities and disclose material substitutions; do not ask the user to select technical substitutes or claim unavailable work was done. Do not install dependencies, buy access or change tool configuration without user authorization. If no browsing, rendering or file-generation capability is available, explain the concrete limitation and provide the useful portion that can be completed without inventing research or a working preview.

For a first-time user or an unclear handoff, follow [first use and continuity](references/first-use.md). Keep the brief, next deliverable and consequential choices understandable without exposing internal orchestration.

Use the research to inform the requested design work. Do not make a new approval gate mandatory for ordinary reversible work.
